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
  const [selectedDeveloper, setSelectedDeveloper] = useState('todos');
  const [selectedStatus, setSelectedStatus] = useState('todos');
  const [selectedType, setSelectedType] = useState('todos');
  const [selectedZone, setSelectedZone] = useState('todos');
  const [minValue, setMinValue] = useState(0);
  const [mode, setMode] = useState<Mode>('points');
  const [selected, setSelected] = useState<ProjectFeature | null>(null);
  const mapNode = useRef<HTMLDivElement>(null);
  const map = useRef<Map | null>(null);

  useEffect(() => {
    Promise.all([
      fetch(`${basePath}data/projects.geojson`).then((response) => response.json()),
      fetch(`${basePath}data/summary.json`).then((response) => response.json()),
    ]).then(([projects, stats]) => {
      setGeojson(projects);
      setSummary(stats);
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
  const selectedProperties = selected?.properties;

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Atlas de poder inmobiliario urbano</p>
          <h1>Quién concentra suelo, torres y renta urbana en Buenos Aires.</h1>
          <p>
            Un prototipo de data journalism para explorar desarrollos de CABA y AMBA por grupo, zona, activo,
            estado de avance y escala económica estimada.
          </p>
        </div>
        <div className="hero-stats" aria-label="Resumen del dataset">
          <strong>{summary ? integer.format(summary.totals.projects) : '...'}</strong><span>proyectos relevados</span>
          <strong>{summary ? integer.format(summary.totals.developers) : '...'}</strong><span>desarrollistas</span>
          <strong>{summary ? formatMoney(summary.totals.estimated_value_usd) : '...'}</strong><span>valuación parcial</span>
        </div>
      </section>

      <section className="atlas-shell">
        <aside className="filters" aria-label="Filtros">
          <div>
            <p className="panel-label">Explorador</p>
            <h2>Mapa de desarrollos</h2>
          </div>

          <label>
            Desarrollista
            <select value={selectedDeveloper} onChange={(event) => setSelectedDeveloper(event.target.value)}>
              <option value="todos">Todos</option>
              {facets.developers.map((developer) => <option key={developer.id} value={developer.id}>{developer.name}</option>)}
            </select>
          </label>

          <label>
            Estado
            <select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
              <option value="todos">Todos</option>
              {facets.statuses.map((status) => <option key={status} value={status}>{statusLabel(status)}</option>)}
            </select>
          </label>

          <label>
            Tipo
            <select value={selectedType} onChange={(event) => setSelectedType(event.target.value)}>
              <option value="todos">Todos</option>
              {facets.types.map((type) => <option key={type} value={type}>{statusLabel(type)}</option>)}
            </select>
          </label>

          <label>
            Zona
            <select value={selectedZone} onChange={(event) => setSelectedZone(event.target.value)}>
              <option value="todos">Todas</option>
              {facets.zones.map((zone) => <option key={zone} value={zone}>{zone}</option>)}
            </select>
          </label>

          <label>
            Valuación mínima: {formatMoney(minValue)}
            <input type="range" min="0" max="800000000" step="25000000" value={minValue} onChange={(event) => setMinValue(Number(event.target.value))} />
          </label>

          <div className="segmented" role="group" aria-label="Modo de mapa">
            <button className={mode === 'points' ? 'active' : ''} onClick={() => setMode('points')}>Puntos</button>
            <button className={mode === 'density' ? 'active' : ''} onClick={() => setMode('density')}>Densidad</button>
          </div>

          <p className="visible-count">{integer.format(visibleFeatures.length)} proyectos visibles</p>

          <div className="legend">
            {facets.developers.map((developer) => (
              <span key={developer.id}><i style={{ background: developer.color }} />{developer.name}</span>
            ))}
          </div>
        </aside>

        <div className="map-wrap">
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

      <section className="narrative">
        <article>
          <p className="kicker">Lectura crítica</p>
          <h2>La ciudad aparece como cartera.</h2>
          <p>
            El mapa no muestra solo obras: muestra concentración de capacidad financiera, acceso al suelo premium y
            control de corredores donde la renta urbana se vuelve más intensa.
          </p>
        </article>
        <article>
          <p className="kicker">Concentración territorial</p>
          <h2>Puerto Madero, Palermo, corredor norte y Tigre ordenan el tablero.</h2>
          <p>
            La densidad de puntos revela una geografía selectiva. Los grandes desarrollos aparecen en enclaves de alta
            valorización, frentes de agua, centros corporativos y macroproyectos suburbanos.
          </p>
        </article>
      </section>

      <section className="charts">
        <article>
          <h2>Ranking por valuación parcial</h2>
          <Chart data={topDevelopers as unknown as Array<Record<string, unknown>>} x="estimated_value_usd" y="name" color="#d7191c" formatX={(value) => formatMoney(value)} />
        </article>
        <article>
          <h2>Zonas con más proyectos</h2>
          <Chart data={topZones as unknown as Array<Record<string, unknown>>} x="project_count" y="zone" color="#2c7bb6" />
        </article>
      </section>

      <section className="download-band">
        <div>
          <p className="kicker">Base reutilizable</p>
          <h2>Datos abiertos para seguir investigando.</h2>
          <p>GeoJSON principal, resumen agregado y fuente extraída están disponibles para descarga y auditoría.</p>
        </div>
        <div className="download-actions">
          <a href={`${basePath}data/projects.geojson`}>GeoJSON</a>
          <a href={`${basePath}data/summary.json`}>Resumen JSON</a>
          <a href={`${basePath}metodologia/`}>Metodología</a>
        </div>
      </section>
    </main>
  );
}
