import { useEffect, useMemo, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import type { Map } from 'maplibre-gl';
import * as Plot from '@observablehq/plot';
import 'maplibre-gl/dist/maplibre-gl.css';

type ProjectFeature = GeoJSON.Feature<GeoJSON.Point, {
  id: string;
  name: string;
  developer_id: string;
  developer_name: string;
  principals: string[];
  status: string;
  original_status: string;
  types: string[];
  zone: string;
  city: string;
  address: string;
  location_precision: string;
  description: string;
  total_area_sqm: number | null;
  estimated_value_usd: number | null;
  usd_m2_proxy: number | number[] | null;
  valuation_method: string;
  valuation_confidence: string;
  valuation_basis: string | null;
  sources: Array<{ label: string; url: string | null }>;
  tags: string[];
  color?: string;
}>;

type FeatureCollection = GeoJSON.FeatureCollection<GeoJSON.Point, ProjectFeature['properties']>;

type Summary = {
  totals: {
    developers: number;
    projects: number;
    projects_with_value: number;
    estimated_value_usd: number;
  };
  developers: Array<{ id: string; name: string; color: string; project_count: number; estimated_value_usd: number }>;
  zones: Array<{ zone: string; project_count: number; estimated_value_usd: number }>;
  statuses: Array<{ status: string; project_count: number }>;
  types: Array<{ type: string; project_count: number }>;
};

type Mode = 'points' | 'density';
type LoadState = 'loading' | 'ready' | 'error';

const money = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const integer = new Intl.NumberFormat('es-AR');

function formatMoney(value: number | null | undefined) {
  if (!value) return 'Sin valuación';
  if (value >= 1_000_000_000) return `USD ${(value / 1_000_000_000).toFixed(2)} B`;
  if (value >= 1_000_000) return `USD ${Math.round(value / 1_000_000)} M`;
  return money.format(value);
}

function statusLabel(status: string) {
  return status.replaceAll('_', ' ');
}

function uniq(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, 'es'));
}

function pathJoin(basePath: string, path: string) {
  const cleanBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return `${cleanBase}${path.replace(/^\//, '')}`;
}

function Chart({ data, x, y, color, formatX }: { data: Array<Record<string, unknown>>; x: string; y: string; color?: string; formatX?: (value: number) => string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = '';
    const chart = Plot.plot({
      width: ref.current.clientWidth || 520,
      height: 260,
      marginLeft: 130,
      marginRight: 16,
      marginTop: 12,
      marginBottom: 34,
      style: { fontFamily: 'Inter, Arial, sans-serif', background: 'transparent', color: '#171717' },
      x: { grid: true, tickFormat: formatX },
      y: { label: null },
      marks: [
        Plot.barX(data, { x, y, fill: color ?? '#171717', sort: { y: '-x' } }),
        Plot.ruleX([0]),
      ],
    });
    ref.current.append(chart);
    return () => chart.remove();
  }, [data, x, y, color, formatX]);

  return <div className="plot" ref={ref} />;
}

export default function AtlasApp({ basePath }: { basePath: string }) {
  const [geojson, setGeojson] = useState<FeatureCollection | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [selectedDeveloper, setSelectedDeveloper] = useState('todos');
  const [selectedStatus, setSelectedStatus] = useState('todos');
  const [selectedType, setSelectedType] = useState('todos');
  const [selectedZone, setSelectedZone] = useState('todos');
  const [minValue, setMinValue] = useState(0);
  const [mode, setMode] = useState<Mode>('points');
  const [selected, setSelected] = useState<ProjectFeature | null>(null);
  const mapNode = useRef<HTMLDivElement>(null);
  const map = useRef<Map | null>(null);
  const assetBase = useMemo(() => (basePath.endsWith('/') ? basePath : `${basePath}/`), [basePath]);

  useEffect(() => {
    setLoadState('loading');
    Promise.all([
      fetch(pathJoin(basePath, 'data/projects.geojson')).then((response) => {
        if (!response.ok) throw new Error(`No se pudo cargar projects.geojson (${response.status})`);
        return response.json();
      }),
      fetch(pathJoin(basePath, 'data/summary.json')).then((response) => {
        if (!response.ok) throw new Error(`No se pudo cargar summary.json (${response.status})`);
        return response.json();
      }),
    ]).then(([projects, stats]) => {
      setGeojson(projects);
      setSummary(stats);
      setLoadState('ready');
    }).catch((error) => {
      console.error(error);
      setLoadState('error');
    });
  }, [basePath]);

  const filtered = useMemo<FeatureCollection | null>(() => {
    if (!geojson) return null;
    return {
      ...geojson,
      features: geojson.features.filter((feature) => {
        const project = feature.properties;
        const value = project.estimated_value_usd ?? 0;
        return (
          (selectedDeveloper === 'todos' || project.developer_id === selectedDeveloper) &&
          (selectedStatus === 'todos' || project.status === selectedStatus) &&
          (selectedType === 'todos' || project.types.includes(selectedType)) &&
          (selectedZone === 'todos' || project.zone === selectedZone) &&
          value >= minValue
        );
      }),
    };
  }, [geojson, minValue, selectedDeveloper, selectedStatus, selectedType, selectedZone]);

  const facets = useMemo(() => {
    const features = geojson?.features ?? [];
    return {
      developers: summary?.developers ?? [],
      statuses: uniq(features.map((feature) => feature.properties.status)),
      types: uniq(features.flatMap((feature) => feature.properties.types)),
      zones: uniq(features.map((feature) => feature.properties.zone)),
    };
  }, [geojson, summary]);

  useEffect(() => {
    if (!mapNode.current || !geojson || map.current) return;
    map.current = new maplibregl.Map({
      container: mapNode.current,
      center: [-58.45, -34.58],
      zoom: 10,
      minZoom: 8,
      maxZoom: 17,
      style: {
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors',
          },
        },
        layers: [{ id: 'osm', type: 'raster', source: 'osm', paint: { 'raster-saturation': -0.85, 'raster-contrast': -0.1, 'raster-brightness-min': 0.08 } }],
      },
    });
    map.current.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');

    map.current.on('load', () => {
      const current = map.current;
      if (!current) return;
      current.addSource('projects', {
        type: 'geojson',
        data: geojson,
        cluster: true,
        clusterRadius: 42,
        clusterMaxZoom: 13,
      });
      current.addLayer({
        id: 'clusters',
        type: 'circle',
        source: 'projects',
        filter: ['has', 'point_count'],
        paint: {
          'circle-color': '#171717',
          'circle-radius': ['step', ['get', 'point_count'], 18, 10, 24, 25, 32],
          'circle-opacity': 0.86,
        },
      });
      current.addLayer({
        id: 'cluster-count',
        type: 'symbol',
        source: 'projects',
        filter: ['has', 'point_count'],
        layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-size': 12 },
        paint: { 'text-color': '#fff' },
      });
      current.addLayer({
        id: 'heat',
        type: 'heatmap',
        source: 'projects',
        maxzoom: 15,
        layout: { visibility: 'none' },
        paint: {
          'heatmap-weight': ['interpolate', ['linear'], ['coalesce', ['get', 'estimated_value_usd'], 50000000], 0, 0.25, 750000000, 1],
          'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 9, 0.8, 14, 2],
          'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(255,255,255,0)', 0.2, '#ffd166', 0.5, '#ef476f', 0.8, '#7b2cbf'],
          'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 9, 18, 14, 42],
          'heatmap-opacity': 0.75,
        },
      });
      current.addLayer({
        id: 'unclustered',
        type: 'circle',
        source: 'projects',
        filter: ['!', ['has', 'point_count']],
        paint: {
          'circle-color': ['coalesce', ['get', 'color'], '#171717'],
          'circle-radius': ['interpolate', ['linear'], ['coalesce', ['get', 'estimated_value_usd'], 25000000], 0, 5, 250000000, 10, 800000000, 16],
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': 1.4,
          'circle-opacity': 0.94,
        },
      });

      current.on('click', 'unclustered', (event) => {
        const feature = event.features?.[0] as unknown as ProjectFeature | undefined;
        if (!feature) return;
        const fullFeature = geojson.features.find((item) => item.properties.id === feature.properties.id);
        setSelected(fullFeature ?? feature);
      });

      current.on('click', 'clusters', async (event) => {
        const features = current.queryRenderedFeatures(event.point, { layers: ['clusters'] });
        const clusterId = features[0]?.properties?.cluster_id;
        const source = current.getSource('projects') as maplibregl.GeoJSONSource;
        const zoom = await source.getClusterExpansionZoom(clusterId);
        current.easeTo({ center: (features[0].geometry as GeoJSON.Point).coordinates as [number, number], zoom });
      });

      ['clusters', 'unclustered'].forEach((layer) => {
        current.on('mouseenter', layer, () => { current.getCanvas().style.cursor = 'pointer'; });
        current.on('mouseleave', layer, () => { current.getCanvas().style.cursor = ''; });
      });
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [geojson]);

  useEffect(() => {
    const source = map.current?.getSource('projects') as maplibregl.GeoJSONSource | undefined;
    if (source && filtered) source.setData(filtered);
  }, [filtered]);

  useEffect(() => {
    if (!map.current?.getLayer('heat')) return;
    map.current.setLayoutProperty('heat', 'visibility', mode === 'density' ? 'visible' : 'none');
    map.current.setLayoutProperty('unclustered', 'visibility', mode === 'points' ? 'visible' : 'none');
    map.current.setLayoutProperty('clusters', 'visibility', mode === 'points' ? 'visible' : 'none');
    map.current.setLayoutProperty('cluster-count', 'visibility', mode === 'points' ? 'visible' : 'none');
  }, [mode]);

  const visibleFeatures = filtered?.features ?? [];
  const topDevelopers = summary?.developers.slice().sort((a, b) => b.estimated_value_usd - a.estimated_value_usd).slice(0, 8) ?? [];
  const topZones = summary?.zones.slice().sort((a, b) => b.project_count - a.project_count).slice(0, 10) ?? [];
  const projectLeaders = summary?.developers.slice().sort((a, b) => b.project_count - a.project_count).slice(0, 5) ?? [];
  const valuedShare = summary ? Math.round((summary.totals.projects_with_value / summary.totals.projects) * 100) : 0;
  const selectedProperties = selected?.properties;

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Atlas de poder inmobiliario urbano / v0.1</p>
          <h1>Quién junta suelo, torres y renta en Buenos Aires.</h1>
          <p>
            Un ensayo interactivo para recorrer desarrollos de CABA y AMBA por grupo empresario, zona,
            tipo de activo, estado de avance y escala económica estimada.
          </p>
        </div>
        <div className="hero-stats" aria-label="Resumen del dataset">
          <strong>{summary ? integer.format(summary.totals.projects) : '...'}</strong><span>proyectos relevados</span>
          <strong>{summary ? integer.format(summary.totals.developers) : '...'}</strong><span>desarrollistas</span>
          <strong>{summary ? formatMoney(summary.totals.estimated_value_usd) : '...'}</strong><span>valuación parcial</span>
        </div>
      </section>

      <section className="lede">
        <p>
          El relevamiento parte de carteras oficiales, prensa sectorial y portales de mercado. No intenta cerrar
          una tasación definitiva: ordena indicios para mirar dónde se acumulan activos urbanos, qué actores se repiten
          y qué zonas funcionan como reservas de valorización.
        </p>
        <p>
          En esta primera versión la geografía mezcla direcciones, barrios y centroides aproximados. Esa imperfección
          también informa: muchos proyectos son públicamente visibles como marca, pero no siempre como dato urbano
          verificable.
        </p>
      </section>

      <section className="atlas-shell">
        <aside className="filters" aria-label="Filtros">
          <div>
            <p className="panel-label">Explorador</p>
            <h2>Mapa de desarrollos</h2>
          </div>

          <label>
            Desarrollista
            <select id="developer-filter" name="developer" value={selectedDeveloper} onChange={(event) => setSelectedDeveloper(event.target.value)}>
              <option value="todos">Todos</option>
              {facets.developers.map((developer) => <option key={developer.id} value={developer.id}>{developer.name}</option>)}
            </select>
          </label>

          <label>
            Estado
            <select id="status-filter" name="status" value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
              <option value="todos">Todos</option>
              {facets.statuses.map((status) => <option key={status} value={status}>{statusLabel(status)}</option>)}
            </select>
          </label>

          <label>
            Tipo
            <select id="type-filter" name="type" value={selectedType} onChange={(event) => setSelectedType(event.target.value)}>
              <option value="todos">Todos</option>
              {facets.types.map((type) => <option key={type} value={type}>{statusLabel(type)}</option>)}
            </select>
          </label>

          <label>
            Zona
            <select id="zone-filter" name="zone" value={selectedZone} onChange={(event) => setSelectedZone(event.target.value)}>
              <option value="todos">Todas</option>
              {facets.zones.map((zone) => <option key={zone} value={zone}>{zone}</option>)}
            </select>
          </label>

          <label>
            Valuación mínima: {formatMoney(minValue)}
            <input id="valuation-filter" name="valuation" type="range" min="0" max="800000000" step="25000000" value={minValue} onChange={(event) => setMinValue(Number(event.target.value))} />
          </label>

          <div className="segmented" role="group" aria-label="Modo de mapa">
            <button className={mode === 'points' ? 'active' : ''} onClick={() => setMode('points')}>Puntos</button>
            <button className={mode === 'density' ? 'active' : ''} onClick={() => setMode('density')}>Densidad</button>
          </div>

          <p className="visible-count">{integer.format(visibleFeatures.length)} proyectos visibles</p>
          {loadState === 'error' && (
            <p className="load-error">No se pudieron cargar los datos. Revisar la ruta pública de los JSON.</p>
          )}

          <div className="legend">
            {facets.developers.map((developer) => (
              <span key={developer.id}><i style={{ background: developer.color }} />{developer.name}</span>
            ))}
          </div>
        </aside>

        <div className="map-wrap">
          {loadState === 'loading' && <div className="map-placeholder">Cargando dataset y mapa...</div>}
          <div ref={mapNode} className="map" />
          {selectedProperties && (
            <article className="project-card">
              <button aria-label="Cerrar ficha" onClick={() => setSelected(null)}>×</button>
              <p className="panel-label">{selectedProperties.developer_name}</p>
              <h3>{selectedProperties.name}</h3>
              <p>{selectedProperties.description}</p>
              <dl>
                <div><dt>Zona</dt><dd>{selectedProperties.zone}</dd></div>
                <div><dt>Estado</dt><dd>{statusLabel(selectedProperties.status)}</dd></div>
                <div><dt>Tipo</dt><dd>{selectedProperties.types.map(statusLabel).join(', ')}</dd></div>
                <div><dt>Valuación</dt><dd>{formatMoney(selectedProperties.estimated_value_usd)}</dd></div>
                <div><dt>Precisión</dt><dd>{statusLabel(selectedProperties.location_precision)}</dd></div>
              </dl>
              <p className="basis">{selectedProperties.valuation_basis ?? selectedProperties.valuation_method}</p>
            </article>
          )}
        </div>
      </section>

      <section className="story">
        <div className="story-sticky">
          <p className="kicker">Lectura del mapa</p>
          <h2>La cartera inmobiliaria no se distribuye: se agrupa.</h2>
          <ol>
            {projectLeaders.map((developer) => (
              <li key={developer.id}>
                <span style={{ background: developer.color }} />
                <strong>{developer.name}</strong>
                <em>{developer.project_count} proyectos</em>
              </li>
            ))}
          </ol>
        </div>
        <div className="story-copy">
          <article>
            <p className="kicker">1 / Corredores</p>
            <h3>Puerto Madero, Palermo, Retiro-Catalinas, Núñez y Tigre concentran señales.</h3>
            <p>
              El patrón territorial no es una nube pareja sobre la metrópolis. El dataset se pega a frentes de agua,
              áreas corporativas, barrios premium y urbanizaciones del corredor norte: lugares donde el suelo opera
              como activo financiero antes que como soporte cotidiano de ciudad.
            </p>
          </article>
          <article>
            <p className="kicker">2 / Actores</p>
            <h3>Los nombres cambian de proyecto, pero los grupos vuelven a aparecer.</h3>
            <p>
              La navegación por desarrollista permite ver carteras más que edificios aislados. IRSA, Consultatio,
              RAGHSA, Vizora, GNV/Madero Harbour y otros grupos conectan oficinas, torres residenciales, shoppings,
              hoteles y macrodesarrollos.
            </p>
          </article>
          <article>
            <p className="kicker">3 / Valuación</p>
            <h3>La cifra económica existe, pero llega con huecos.</h3>
            <p>
              Solo {valuedShare}% de los proyectos tiene una valuación explícita o estimada en esta corrida. Por eso
              los rankings muestran escala parcial: sirven para detectar órdenes de magnitud, no para cerrar balances.
            </p>
          </article>
          <article>
            <p className="kicker">4 / Método</p>
            <h3>El dato incompleto también es parte de la investigación.</h3>
            <p>
              Cuando no hay geometría confiable, el punto queda a nivel barrio o zona. Cuando no hay comparable sólido,
              la valuación queda vacía. La app conserva esas marcas para no transformar incertidumbre en precisión falsa.
            </p>
          </article>
        </div>
      </section>

      <section className="charts">
        <article>
          <p className="kicker">Escala económica</p>
          <h2>Ranking por valuación parcial</h2>
          <p className="chart-note">Solo suma proyectos con valor capturado o estimado. Los activos sin base robusta quedan fuera.</p>
          <Chart data={topDevelopers as unknown as Array<Record<string, unknown>>} x="estimated_value_usd" y="name" color="#d7191c" formatX={(value) => formatMoney(value)} />
        </article>
        <article>
          <p className="kicker">Territorio</p>
          <h2>Zonas con más proyectos</h2>
          <p className="chart-note">Conteo de emprendimientos normalizados por zona o macrozona.</p>
          <Chart data={topZones as unknown as Array<Record<string, unknown>>} x="project_count" y="zone" color="#2c7bb6" />
        </article>
      </section>

      <section className="download-band">
        <div>
          <p className="kicker">Trazabilidad</p>
          <h2>Descargar, auditar, corregir.</h2>
          <p>
            Los archivos sirven para revisar fuentes, mejorar coordenadas, rehacer gráficos o abrir issues de curación.
            El repositorio queda linkeado como bitácora pública del método, no como adorno.
          </p>
        </div>
        <div className="download-actions">
          <a href={pathJoin(assetBase, 'data/projects.geojson')}>GeoJSON</a>
          <a href={pathJoin(assetBase, 'data/summary.json')}>Resumen JSON</a>
          <a href={pathJoin(assetBase, 'metodologia/')}>Metodología</a>
          <a href="https://github.com/mgaitan/poder-inmobiliario">Repo</a>
        </div>
      </section>
    </main>
  );
}
