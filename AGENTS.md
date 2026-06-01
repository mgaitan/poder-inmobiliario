# Guía para agentes

## Objetivo

Mantener un atlas crítico y reproducible sobre concentración inmobiliaria en Buenos Aires. Priorizar claridad editorial, trazabilidad de datos y cambios pequeños que puedan verificarse.

## Flujo recomendado

1. Editar primero la fuente o el script, no los archivos generados a mano.
2. Ejecutar `npm run data` después de tocar `deep-research-report.md`, `src/data/schema.ts` o `scripts/build-data.ts`.
3. Ejecutar `npm run build` antes de cerrar cambios de interfaz o datos.
4. Documentar cualquier supuesto nuevo de geocodificación o valuación en `README.md` o en la página de metodología.

## Datos

- `deep-research-report.md` es la fuente primaria.
- `public/data/projects.geojson` y `src/data/generated/projects.geojson` son salidas generadas.
- Si se mejora una coordenada, reflejar el criterio en `scripts/build-data.ts` y ajustar `location_precision`.
- No borrar campos de valuación incierta: usar `null`, `valuation_method` y `valuation_confidence`.

## Estilo de interfaz

La referencia visual es data journalism + investigación urbana: sobria, legible, con contraste editorial y colores fuertes solo para codificar desarrollistas o énfasis. Evitar componentes decorativos que no aporten lectura.

## Issues

Usar labels por familia:

- `data-curation`
- `visualization`
- `methodology`
- `deployment`
- `follow-up`
