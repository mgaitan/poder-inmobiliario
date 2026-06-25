#!/usr/bin/env -S uv run
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "httpx",
#   "tqdm",
# ]
# ///
"""
Descarga todos los matriculados del Colegio Inmobiliario Argentina.
Itera sobre combinaciones de 2 caracteres como query y pagina con offset.
Deduplica por número de matrícula y guarda en JSON.

Fuente: https://www.colegioinmobiliario.org.ar/servicios/guia-de-matriculados/buscar

Instalación de uv (gestor de paquetes/entornos Python):
    curl -LsSf https://astral.sh/uv/install.sh | sh
    # o: pip install uv

Ejecución:
    uv run scripts/fetch_matriculados.py
    # o directamente si tiene permisos de ejecución:
    chmod +x scripts/fetch_matriculados.py
    ./scripts/fetch_matriculados.py
"""

import asyncio
import itertools
import json
import string
import sys
from pathlib import Path

import httpx
from tqdm import tqdm

BASE_URL = "https://www.colegioinmobiliario.org.ar/servicios/guia-de-matriculados/buscar"
LIMIT = 112
OUTPUT = Path(__file__).parent.parent / "data" / "matriculados.json"

CHARS = string.ascii_lowercase + string.digits
QUERIES = ["".join(p) for p in itertools.product(CHARS, repeat=2)]


async def fetch_page(client: httpx.AsyncClient, q: str, offset: int) -> dict:
    resp = await client.get(
        BASE_URL,
        params={"q": q, "limit": LIMIT, "offset": offset},
        timeout=30,
    )
    resp.raise_for_status()
    return resp.json()


async def fetch_all_for_query(
    client: httpx.AsyncClient, q: str, seen: set, records: dict
) -> int:
    offset = 0
    new_count = 0
    while True:
        try:
            data = await fetch_page(client, q, offset)
        except Exception as e:
            tqdm.write(f"  Error q={q!r} offset={offset}: {e}")
            break

        items = data.get("data") or []
        total = data.get("total", 0)

        for item in items:
            mid = item.get("matricula")
            if mid and mid not in seen:
                seen.add(mid)
                records[mid] = item
                new_count += 1

        offset += LIMIT
        if offset >= total or not items:
            break
        await asyncio.sleep(0.1)

    return new_count


async def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    seen: set[int] = set()
    records: dict[int, dict] = {}

    limits = httpx.Limits(max_connections=8, max_keepalive_connections=8)
    async with httpx.AsyncClient(limits=limits, follow_redirects=True) as client:
        sem = asyncio.Semaphore(8)

        async def bounded_fetch(q: str):
            async with sem:
                new = await fetch_all_for_query(client, q, seen, records)
                if new:
                    tqdm.write(f"q={q!r}: +{new} nuevos (total={len(records)})")
                await asyncio.sleep(0.05)

        tasks = [bounded_fetch(q) for q in QUERIES]
        for coro in tqdm(asyncio.as_completed(tasks), total=len(tasks), desc="queries"):
            await coro

    result = sorted(records.values(), key=lambda r: r["matricula"])
    OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2))
    print(f"\nTotal matriculados únicos: {len(result)}")
    print(f"Guardado en: {OUTPUT}")


if __name__ == "__main__":
    asyncio.run(main())
