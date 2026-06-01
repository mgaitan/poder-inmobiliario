import { z } from 'zod';

export const statusValues = [
  'finalizado',
  'operando',
  'en_construccion',
  'en_comercializacion',
  'pipeline',
  'mixto_por_etapas',
  'estado_no_confirmado',
] as const;

export const projectTypeValues = [
  'residencial',
  'oficinas',
  'comercial',
  'shopping_center',
  'hotel',
  'mixto',
  'urbanizacion',
  'gastronomia',
  'cultural',
  'terreno_desarrollo',
  'coworking',
  'servicios',
] as const;

export const locationPrecisionValues = [
  'exact',
  'street_level',
  'neighborhood',
  'approximate',
  'unknown',
] as const;

export const valuationConfidenceValues = [
  'alta',
  'media',
  'media_baja',
  'baja',
  'no_aplica',
] as const;

export const projectPropertiesSchema = z.object({
  id: z.string(),
  name: z.string(),
  developer_id: z.string(),
  developer_name: z.string(),
  principals: z.array(z.string()),
  status: z.enum(statusValues),
  original_status: z.string(),
  types: z.array(z.enum(projectTypeValues)),
  original_types: z.array(z.string()),
  zone: z.string(),
  city: z.string(),
  address: z.string(),
  location_precision: z.enum(locationPrecisionValues),
  description: z.string(),
  metrics: z.record(z.unknown()),
  total_area_sqm: z.number().nullable(),
  estimated_value_usd: z.number().nullable(),
  usd_m2_proxy: z.union([z.number(), z.array(z.number())]).nullable(),
  valuation_method: z.string(),
  valuation_confidence: z.enum(valuationConfidenceValues),
  valuation_basis: z.string().nullable(),
  sources: z.array(
    z.object({
      label: z.string(),
      url: z.string().nullable(),
    }),
  ),
  tags: z.array(z.string()),
});

export const projectFeatureSchema = z.object({
  type: z.literal('Feature'),
  id: z.string(),
  geometry: z.object({
    type: z.literal('Point'),
    coordinates: z.tuple([z.number(), z.number()]),
  }),
  properties: projectPropertiesSchema,
});

export const featureCollectionSchema = z.object({
  type: z.literal('FeatureCollection'),
  metadata: z.object({
    title: z.string(),
    version: z.string(),
    coverage: z.string(),
    currency: z.literal('USD'),
    notes: z.string(),
    generated_at: z.string(),
  }),
  features: z.array(projectFeatureSchema),
});

export type ProjectStatus = (typeof statusValues)[number];
export type ProjectType = (typeof projectTypeValues)[number];
export type LocationPrecision = (typeof locationPrecisionValues)[number];
export type ProjectProperties = z.infer<typeof projectPropertiesSchema>;
export type ProjectFeature = z.infer<typeof projectFeatureSchema>;
export type ProjectFeatureCollection = z.infer<typeof featureCollectionSchema>;
