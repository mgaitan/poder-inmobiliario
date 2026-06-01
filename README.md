# Poder Inmobiliario

Atlas interactivo de desarrollos inmobiliarios en CABA y AMBA. La v0.1 combina un mapa exploratorio, filtros, fichas de proyectos, narrativa visual, gráficos agregados y descargas de datos.

## Stack

- [Astro](https://docs.astro.build/) para sitio estático y deploy simple.
- [TypeScript](https://www.typescriptlang.org/docs/) para modelos y scripts reproducibles.
- [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/) para el mapa interactivo.
- [Observable Plot](https://observablehq.com/plot/) para gráficos agregados.
- [Zod](https://zod.dev/) para validar el GeoJSON generado.
- [GitHub Pages](https://docs.github.com/en/pages) con GitHub Actions.

## Estructura

- `deep-research-report.md`: fuente primaria del dataset prototipo.
- `scripts/build-data.ts`: extrae el JSON del informe, normaliza campos, asigna coordenadas aproximadas y valida la salida.
- `src/data/schema.ts`: modelo TypeScript/Zod del dataset normalizado.
- `src/data/generated/`: datos derivados para desarrollo.
- `public/data/`: descargas públicas usadas por la app.
- `src/components/AtlasApp.tsx`: mapa, filtros, fichas y gráficos.
- `src/pages/metodologia.astro`: metodología y links de descarga.

## Comandos

```bash
npm install
npm run dev
npm run data
npm run validate:data
npm run build
```

El sitio local queda en la URL que informe Astro. Para GitHub Pages se publica con base `/poder-inmobiliario`.

## Datos publicados

- `/data/projects.geojson`: GeoJSON principal con propiedades ricas por proyecto.
- `/data/summary.json`: agregados por desarrollista, zona, estado y tipo.
- `/data/source.json`: JSON fuente extraído del informe.

## Calidad de datos

La geocodificación de v0.1 es aproximada y conserva `location_precision`. Las valuaciones combinan montos anunciados, estimaciones por proxy y casos sin soporte suficiente. El dataset está pensado como base exploratoria y periodística, no como tasación financiera.

## Deploy

El workflow `.github/workflows/deploy.yml` construye y despliega a GitHub Pages cuando se publica un release o cuando se ejecuta manualmente. La URL esperada es:

https://mgaitan.github.io/poder-inmobiliario/
