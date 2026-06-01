import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { featureCollectionSchema } from '../src/data/schema';
import type { ProjectFeature, ProjectStatus, ProjectType } from '../src/data/schema';

type RawProject = {
  name: string;
  status: string;
  type?: string[];
  location: string;
  description: string;
  metrics?: Record<string, unknown>;
  valuation?: Record<string, unknown>;
  sources?: Array<string | { label: string; url?: string }>;
};

type RawDeveloper = {
  developer: string;
  principals?: string[];
  coverage?: string;
  projects: RawProject[];
};

type RawDataset = {
  schema_version: string;
  scope: string;
  coverage_note: string;
  developers: RawDeveloper[];
};

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const reportPath = join(root, 'deep-research-report.md');
const generatedDir = join(root, 'src', 'data', 'generated');
const publicDataDir = join(root, 'public', 'data');
const checkOnly = process.argv.includes('--check');

const developerColorSeed = [
  '#d7191c',
  '#2c7bb6',
  '#fdae61',
  '#1a9641',
  '#7b3294',
  '#008080',
  '#e31a1c',
  '#ff7f00',
  '#386cb0',
  '#bf5b17',
  '#4d4d4d',
];

const coordinateAnchors: Array<{ test: RegExp; coords: [number, number]; zone: string; city: string; precision: string }> = [
  { test: /libertador 101|vicente l[óo]pez/i, coords: [-58.4768, -34.5357], zone: 'Vicente Lopez', city: 'Vicente Lopez', precision: 'street_level' },
  { test: /puerto madero|dique|juana manso|azucena villaflor|aim[ée] paine|madero harbour/i, coords: [-58.3635, -34.6125], zone: 'Puerto Madero', city: 'CABA', precision: 'neighborhood' },
  { test: /catalinas|retiro|carlos della paolera|maip[úu]|arenales|suipacha/i, coords: [-58.3717, -34.5934], zone: 'Retiro / Catalinas', city: 'CABA', precision: 'neighborhood' },
  { test: /microcentro|alem|san mart[íi]n|florida|san nicol[áa]s|moreno 550/i, coords: [-58.3749, -34.6065], zone: 'Microcentro / San Nicolas', city: 'CABA', precision: 'neighborhood' },
  { test: /palermo chico|figueroa alcorta|barrio parque/i, coords: [-58.4179, -34.5764], zone: 'Palermo Chico', city: 'CABA', precision: 'neighborhood' },
  { test: /palermo|oro 2835|beruti|alto palermo|c[óo]rdoba 4309|coronel d[íi]az/i, coords: [-58.4206, -34.5875], zone: 'Palermo', city: 'CABA', precision: 'neighborhood' },
  { test: /n[úu][ñn]ez|pico 2329|libertador 7208|congreso 2714/i, coords: [-58.4662, -34.5485], zone: 'Nunez', city: 'CABA', precision: 'neighborhood' },
  { test: /bajo belgrano|juramento|casta[ñn]eda/i, coords: [-58.4482, -34.5589], zone: 'Bajo Belgrano', city: 'CABA', precision: 'neighborhood' },
  { test: /saavedra|polo dot/i, coords: [-58.4892, -34.5452], zone: 'Saavedra', city: 'CABA', precision: 'neighborhood' },
  { test: /recoleta|larrea 838/i, coords: [-58.3974, -34.5907], zone: 'Recoleta', city: 'CABA', precision: 'neighborhood' },
  { test: /montserrat|belgrano 955/i, coords: [-58.3816, -34.6124], zone: 'Montserrat', city: 'CABA', precision: 'neighborhood' },
  { test: /san telmo|caseros 565|casco hist[óo]rico|chacabuco/i, coords: [-58.3712, -34.6217], zone: 'San Telmo / Casco Historico', city: 'CABA', precision: 'neighborhood' },
  { test: /caballito|vila caballito/i, coords: [-58.4438, -34.6162], zone: 'Caballito', city: 'CABA', precision: 'neighborhood' },
  { test: /villa urquiza/i, coords: [-58.4874, -34.5703], zone: 'Villa Urquiza', city: 'CABA', precision: 'neighborhood' },
  { test: /costanera sur|ciudad deportiva|costa urbana|ramblas/i, coords: [-58.3495, -34.6315], zone: 'Costanera Sur', city: 'CABA', precision: 'approximate' },
  { test: /puerto nuevo/i, coords: [-58.3677, -34.5847], zone: 'Puerto Nuevo', city: 'CABA', precision: 'approximate' },
  { test: /avellaneda/i, coords: [-58.3679, -34.6611], zone: 'Avellaneda', city: 'Avellaneda', precision: 'approximate' },
  { test: /nordelta/i, coords: [-58.6536, -34.4046], zone: 'Nordelta', city: 'Tigre', precision: 'approximate' },
  { test: /tigre|r[íi]o luj[áa]n|camino de los remeros|venice/i, coords: [-58.5833, -34.4206], zone: 'Tigre', city: 'Tigre', precision: 'approximate' },
  { test: /escobar|puertos/i, coords: [-58.8072, -34.3405], zone: 'Escobar', city: 'Escobar', precision: 'approximate' },
  { test: /san isidro|don bosco|las lomas/i, coords: [-58.5225, -34.4779], zone: 'San Isidro', city: 'San Isidro', precision: 'approximate' },
  { test: /san fernando|horqueta/i, coords: [-58.5558, -34.4612], zone: 'San Fernando', city: 'San Fernando', precision: 'approximate' },
  { test: /caba/i, coords: [-58.4371, -34.6076], zone: 'CABA no especificado', city: 'CABA', precision: 'unknown' },
];

function slugify(input: string) {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function extractRawDataset(): RawDataset {
  const markdown = readFileSync(reportPath, 'utf8');
  const match = markdown.match(/```json\s*([\s\S]*?)```/);
  if (!match) throw new Error('No JSON code block found in deep-research-report.md');
  return JSON.parse(match[1]) as RawDataset;
}

function normalizeStatus(status: string): ProjectStatus {
  const text = status.toLowerCase();
  if (text.includes('mixto_por_etapas')) return 'mixto_por_etapas';
  if (text.includes('constru')) return 'en_construccion';
  if (text.includes('comercializacion')) return 'en_comercializacion';
  if (text.includes('pipeline') || text.includes('proyecto') || text.includes('potencial')) return 'pipeline';
  if (text.includes('operando')) return 'operando';
  if (text.includes('finalizado') || text.includes('entregado')) return 'finalizado';
  if (text.includes('no_confirmado')) return 'estado_no_confirmado';
  return 'estado_no_confirmado';
}

function normalizeType(type: string): ProjectType {
  const text = type.toLowerCase();
  if (text.includes('shopping')) return 'shopping_center';
  if (text.includes('oficina')) return 'oficinas';
  if (text.includes('hotel')) return 'hotel';
  if (text.includes('urbanizacion')) return 'urbanizacion';
  if (text.includes('residencial') || text.includes('vivienda') || text.includes('turistico')) return 'residencial';
  if (text.includes('mixto')) return 'mixto';
  if (text.includes('comercial') || text.includes('retail')) return 'comercial';
  if (text.includes('gastronomia')) return 'gastronomia';
  if (text.includes('cultural')) return 'cultural';
  if (text.includes('terreno')) return 'terreno_desarrollo';
  if (text.includes('cowork')) return 'coworking';
  if (text.includes('servicio')) return 'servicios';
  return 'mixto';
}

function coordinatesFor(location: string) {
  const anchor = coordinateAnchors.find((item) => item.test.test(location));
  return anchor ?? { coords: [-58.4371, -34.6076] as [number, number], zone: 'Ubicacion no clasificada', city: 'CABA', precision: 'unknown' };
}

function asNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function firstMetric(metrics: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = asNumber(metrics[key]);
    if (value !== null) return value;
  }
  return null;
}

function valuationValue(valuation: Record<string, unknown>) {
  const direct = asNumber(valuation.estimated_value_usd) ?? asNumber(valuation.value_usd);
  if (direct !== null) return direct;
  const range = valuation.estimated_value_usd_range ?? valuation.value_usd_range;
  if (Array.isArray(range) && range.every((item) => typeof item === 'number')) {
    return Math.round((range[0] + range[1]) / 2);
  }
  return null;
}

function sourceFrom(value: string | { label: string; url?: string }) {
  if (typeof value !== 'string') return { label: value.label, url: value.url ?? null };
  const clean = value.replace(/^https?:\/\//, '');
  const looksLikeDomain = /^[\w.-]+\.[a-z]{2,}/i.test(clean);
  return {
    label: value,
    url: looksLikeDomain ? `https://${clean.split(/\s+/)[0]}` : null,
  };
}

function jitter(coords: [number, number], index: number) {
  const radius = 0.0028 + (index % 7) * 0.00035;
  const angle = index * 2.399963;
  return [Number((coords[0] + Math.cos(angle) * radius).toFixed(6)), Number((coords[1] + Math.sin(angle) * radius).toFixed(6))] as [number, number];
}

function build() {
  const raw = extractRawDataset();
  const features: ProjectFeature[] = [];
  const zoneCounts = new Map<string, number>();

  raw.developers.forEach((developer, developerIndex) => {
    const developerId = slugify(developer.developer);
    developer.projects.forEach((project) => {
      const originalTypes = project.type ?? ['mixto'];
      const types = Array.from(new Set(originalTypes.map(normalizeType)));
      const location = coordinatesFor(project.location);
      const zoneIndex = zoneCounts.get(location.zone) ?? 0;
      zoneCounts.set(location.zone, zoneIndex + 1);
      const metrics = project.metrics ?? {};
      const valuation = project.valuation ?? {};
      const valueUsd = valuationValue(valuation);
      const usdM2Proxy = valuation.usd_m2_proxy ?? valuation.usd_m2_proxy_range ?? null;
      const id = `${developerId}-${slugify(project.name)}`;
      const tags = Array.from(new Set([developerId, location.zone, location.city, ...types].map(slugify).filter(Boolean)));

      features.push({
        type: 'Feature',
        id,
        geometry: {
          type: 'Point',
          coordinates: jitter(location.coords, zoneIndex),
        },
        properties: {
          id,
          name: project.name,
          developer_id: developerId,
          developer_name: developer.developer,
          principals: developer.principals ?? [],
          status: normalizeStatus(project.status),
          original_status: project.status,
          types,
          original_types: originalTypes,
          zone: location.zone,
          city: location.city,
          address: project.location,
          location_precision: location.precision as ProjectFeature['properties']['location_precision'],
          description: project.description,
          metrics,
          total_area_sqm: firstMetric(metrics, ['total_area_sqm', 'salable_area_sqm', 'floor_area_sqm', 'covered_area_sqm', 'surface_sqm', 'surface_area_sqm', 'buildable_area_sqm', 'potential_project_sqm']),
          estimated_value_usd: valueUsd,
          usd_m2_proxy: usdM2Proxy as ProjectFeature['properties']['usd_m2_proxy'],
          valuation_method: String(valuation.method ?? 'none'),
          valuation_confidence: String(valuation.confidence ?? (valueUsd ? 'media_baja' : 'no_aplica')) as ProjectFeature['properties']['valuation_confidence'],
          valuation_basis: typeof valuation.basis === 'string' ? valuation.basis : typeof valuation.note === 'string' ? valuation.note : null,
          sources: (project.sources ?? []).map(sourceFrom),
          tags,
          color: developerColorSeed[developerIndex % developerColorSeed.length],
        } as ProjectFeature['properties'] & { color: string },
      });
    });
  });

  const collection = {
    type: 'FeatureCollection',
    metadata: {
      title: 'Desarrollos inmobiliarios en CABA y AMBA',
      version: raw.schema_version,
      coverage: raw.scope,
      currency: 'USD',
      notes: raw.coverage_note,
      generated_at: new Date().toISOString(),
    },
    features,
  };

  featureCollectionSchema.parse(collection);

  const developers = raw.developers.map((developer, index) => {
    const id = slugify(developer.developer);
    const own = features.filter((feature) => feature.properties.developer_id === id);
    return {
      id,
      name: developer.developer,
      principals: developer.principals ?? [],
      coverage: developer.coverage ?? null,
      color: developerColorSeed[index % developerColorSeed.length],
      project_count: own.length,
      estimated_value_usd: own.reduce((sum, feature) => sum + (feature.properties.estimated_value_usd ?? 0), 0),
    };
  });

  const summary = {
    generated_at: collection.metadata.generated_at,
    totals: {
      developers: developers.length,
      projects: features.length,
      projects_with_value: features.filter((feature) => feature.properties.estimated_value_usd !== null).length,
      estimated_value_usd: features.reduce((sum, feature) => sum + (feature.properties.estimated_value_usd ?? 0), 0),
    },
    developers,
    zones: Array.from(
      features.reduce((map, feature) => {
        const current = map.get(feature.properties.zone) ?? { zone: feature.properties.zone, project_count: 0, estimated_value_usd: 0 };
        current.project_count += 1;
        current.estimated_value_usd += feature.properties.estimated_value_usd ?? 0;
        map.set(feature.properties.zone, current);
        return map;
      }, new Map<string, { zone: string; project_count: number; estimated_value_usd: number }>()),
    ).map(([, value]) => value),
    statuses: Array.from(
      features.reduce((map, feature) => map.set(feature.properties.status, (map.get(feature.properties.status) ?? 0) + 1), new Map<string, number>()),
    ).map(([status, project_count]) => ({ status, project_count })),
    types: Array.from(
      features.reduce((map, feature) => {
        feature.properties.types.forEach((type) => map.set(type, (map.get(type) ?? 0) + 1));
        return map;
      }, new Map<string, number>()),
    ).map(([type, project_count]) => ({ type, project_count })),
  };

  return { raw, collection, summary };
}

const outputs = build();
if (!checkOnly) {
  [generatedDir, publicDataDir].forEach((dir) => {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  });

  const files = [
    [join(generatedDir, 'projects.geojson'), outputs.collection],
    [join(publicDataDir, 'projects.geojson'), outputs.collection],
    [join(generatedDir, 'summary.json'), outputs.summary],
    [join(publicDataDir, 'summary.json'), outputs.summary],
    [join(generatedDir, 'source.json'), outputs.raw],
    [join(publicDataDir, 'source.json'), outputs.raw],
  ] as const;

  files.forEach(([path, data]) => writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`));
}

console.log(`OK: ${outputs.collection.features.length} proyectos, ${outputs.summary.totals.developers} desarrollistas.`);
