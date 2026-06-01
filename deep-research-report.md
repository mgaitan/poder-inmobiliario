# Dataset JSON de desarrollos inmobiliarios en Buenos Aires y alrededores

## Alcance

Tomé como base las carteras y páginas oficiales de Consultatio, TGLT, RAGHSA, IRSA, GNV/Madero Harbour, Vizora, Creaurbana, Grupo Briones y Estudio Kohon, complementadas con prensa sectorial y portales de mercado cuando la ficha oficial no alcanzaba para identificar ubicación, estado o una referencia económica. El foco territorial es CABA y corredores inmediatos del AMBA que esos mismos grupos tratan como “Buenos Aires y alrededores”, sobre todo Puerto Madero, corredor norte, Tigre, Vicente López, San Isidro/San Fernando, Escobar y Avellaneda. citeturn3view0turn41view0turn9view0turn18view0turn21search0turn37search0turn50view0turn53search2

## Criterio de valuación

La valuación del JSON distingue entre `project_whole_estimate`, `announced_investment_or_reference`, `price_proxy_only` y `none`. Cuando hubo m² oficiales y un proxy razonable, calculé valor implícito; cuando no, dejé una referencia por m² o una inversión anunciada. Para vivienda usé, cuando hizo falta, proxies de publicación recientes: Puerto Madero `u$s 6.140/m²`, Palermo `u$s 3.430/m²`, Núñez `u$s 3.310/m²`, comparables específicos en Venice Tigre `u$s 2.262-2.453/m²`, Árboris Las Lomas `u$s 4.312-4.945/m²` y Vicente López waterfront `u$s 5.263/m²`. En oficinas, hoteles y shoppings fui mucho más conservador y preferí dejar `none` si no tenía un soporte sólido. citeturn54search8turn46search11turn25search11turn54search3

## JSON

```json
{
  "schema_version": "2026-05-27",
  "language": "es-AR",
  "scope": "CABA + AMBA vinculado operativamente a Buenos Aires",
  "coverage_note": "Best effort. Alta cobertura en portafolio vigente oficial; cobertura media en legados históricos y etapas poco indexadas.",
  "developers": [
    {
      "developer": "Consultatio",
      "principals": ["Eduardo Costantini"],
      "coverage": "media_alta",
      "projects": [
        {
          "name": "Catalinas Plaza",
          "status": "finalizado_operando",
          "type": ["oficinas"],
          "location": "Catalinas, Retiro/CABA",
          "description": "Activo corporativo dentro de la cartera oficial vigente.",
          "metrics": {},
          "valuation": {
            "method": "none",
            "note": "Sin comparable/fair value robusto capturado."
          },
          "sources": ["consultatio.com.ar (cartera oficial)"]
        },
        {
          "name": "Alem Plaza",
          "status": "finalizado_operando",
          "type": ["oficinas"],
          "location": "corredor Alem / microcentro, CABA",
          "description": "Edificio corporativo vigente en cartera oficial.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["consultatio.com.ar"]
        },
        {
          "name": "Catalinas Norte",
          "status": "finalizado_operando",
          "type": ["oficinas"],
          "location": "Catalinas Norte, CABA",
          "description": "Activo corporativo listado por Consultatio.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["consultatio.com.ar"]
        },
        {
          "name": "Nordelta",
          "status": "mixto_por_etapas",
          "type": ["urbanizacion", "residencial", "comercial", "servicios"],
          "location": "Tigre, GBA Norte",
          "description": "Masterplan urbano de gran escala dentro de la cartera oficial.",
          "metrics": {},
          "valuation": {
            "method": "none",
            "note": "Megadesarrollo; conviene valuar por subproductos o barrios."
          },
          "sources": ["consultatio.com.ar"]
        },
        {
          "name": "Puertos",
          "status": "mixto_por_etapas",
          "type": ["urbanizacion", "residencial", "comercial", "servicios"],
          "location": "Escobar, GBA Norte",
          "description": "Masterplan urbano dentro de la cartera actual.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["consultatio.com.ar"]
        },
        {
          "name": "Oceana Puerto Madero",
          "status": "finalizado_o_comercializacion_residual",
          "type": ["residencial"],
          "location": "Puerto Madero, CABA",
          "description": "Proyecto residencial premium de la línea Oceana.",
          "metrics": {},
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 6140,
            "proxy_name": "Puerto Madero residencial"
          },
          "sources": ["consultatio.com.ar", "iprofesional.com", "zonaprop.com.ar"]
        },
        {
          "name": "Huergo 475",
          "status": "en_construccion_o_comercializacion",
          "type": ["mixto", "residencial", "trabajo_flexible"],
          "location": "Av. Ingeniero Huergo 475, CABA",
          "description": "Proyecto frente a Puerto Madero y Paseo del Bajo.",
          "metrics": {},
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 6140,
            "proxy_name": "Puerto Madero residencial"
          },
          "sources": ["huergo475.ar", "iprofesional.com", "zonaprop.com.ar"]
        },
        {
          "name": "Oceana Nordelta",
          "status": "mixto_por_etapas",
          "type": ["residencial"],
          "location": "Nordelta, Tigre",
          "description": "Línea Oceana dentro de Nordelta.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["consultatio.com.ar"]
        },
        {
          "name": "Soldado de la Independencia 615",
          "status": "pipeline",
          "type": ["terreno_desarrollo", "residencial_premium"],
          "location": "Soldado de la Independencia 615, Palermo/CABA",
          "description": "Lote adquirido por Consultatio en 2025 para nuevo desarrollo.",
          "metrics": {},
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd": 21000000,
            "basis": "precio de compra del terreno"
          },
          "sources": ["lanacion.com.ar"]
        },
        {
          "name": "Grand Bourg",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Palermo Chico/CABA",
          "description": "Torre residencial histórica de Consultatio.",
          "metrics": {
            "floors": 14,
            "units": 21
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3430,
            "proxy_name": "Palermo residencial",
            "confidence": "baja"
          },
          "sources": ["ambito.com", "lanacion.com.ar", "reporteinmobiliario.com"]
        },
        {
          "name": "Quartier Ocampo",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Palermo/CABA",
          "description": "Proyecto histórico desarrollado junto con Argencons.",
          "metrics": {
            "total_area_sqm": 23300
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 3430,
            "estimated_value_usd": 79919000,
            "confidence": "baja"
          },
          "sources": ["ambito.com", "argencons.com"]
        },
        {
          "name": "Torre Oro",
          "status": "finalizado",
          "type": ["oficinas"],
          "location": "Oro 2835, Palermo/CABA",
          "description": "Torre de oficinas histórica posterior a Grand Bourg.",
          "metrics": {
            "floors": 22
          },
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd": 18000000,
            "basis": "inversión reportada al lanzamiento"
          },
          "sources": ["lanacion.com.ar", "reporteinmobiliario.com"]
        }
      ]
    },
    {
      "developer": "Ribera Desarrollos / Grupo De Narváez",
      "principals": ["Francisco de Narváez", "Carlos de Narváez"],
      "coverage": "alta",
      "projects": [
        {
          "name": "Al Río",
          "status": "mixto_por_etapas",
          "type": ["mixto", "residencial", "oficinas", "comercial", "hotel", "entretenimiento"],
          "location": "Av. del Libertador 101, Vicente López",
          "description": "Megaproyecto de 16 hectáreas frente al río con masterplan de 600.000 m² y ejecución parcial/reformulación pública.",
          "metrics": {
            "land_area_hectares": 16,
            "masterplan_area_sqm": 600000
          },
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd": 800000000,
            "basis": "inversión total anunciada para el masterplan"
          },
          "sources": ["alrio.com.ar", "lanacion.com.ar", "reporteinmobiliario.com"]
        }
      ]
    },
    {
      "developer": "TGLT-GCDI",
      "principals": ["Nicolás Caputo", "Eduardo Elsztain"],
      "coverage": "alta",
      "projects": [
        {
          "name": "Astor Núñez",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Pico 2329, Núñez/CABA",
          "description": "Torre residencial de 30 pisos con 4.220 m² de áreas comunes y 274 cocheras.",
          "metrics": {
            "floors": 30,
            "land_area_sqm": 4700,
            "common_areas_sqm": 4220,
            "units_area_range_sqm": "49-84",
            "parking_spaces": 274
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3310
          },
          "sources": ["tglt.com"]
        },
        {
          "name": "Astor Palermo",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Antonio Beruti 3351, Palermo/CABA",
          "description": "Torre residencial de 26 pisos y 195 cocheras.",
          "metrics": {
            "floors": 26,
            "land_area_sqm": 3207,
            "units_area_range_sqm": "42-227",
            "parking_spaces": 195
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3430
          },
          "sources": ["tglt.com"]
        },
        {
          "name": "Astor San Telmo",
          "status": "en_construccion_o_comercializacion_no_confirmada",
          "type": ["residencial", "comercial_en_pb"],
          "location": "Av. Caseros 565, San Telmo/CABA",
          "description": "Proyecto con locales sobre Caseros/Bolívar/Perú; el extracto indexado no mostró leyenda clara de obra finalizada.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["tglt.com"]
        },
        {
          "name": "Forum Alcorta",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Juramento y Castañeda, Bajo Belgrano/CABA",
          "description": "Conjunto de dos torres y un edificio bajo sobre manzana de 13.000 m².",
          "metrics": {
            "buildings": 3,
            "land_area_sqm": 13000,
            "units_area_range_sqm": "117-600",
            "parking_spaces": 387
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3430,
            "confidence": "baja"
          },
          "sources": ["tglt.com"]
        },
        {
          "name": "Forum Puerto Madero",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Dique IV, Puerto Madero/CABA",
          "description": "Edificio residencial finalizado en 2008, con jardín central, pileta cubierta y squash.",
          "metrics": {
            "units_area_range_sqm": "90-150",
            "parking_spaces": 300
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 6140
          },
          "sources": ["tglt.com", "iprofesional.com"]
        },
        {
          "name": "Venice Tigre",
          "status": "mixto_por_etapas",
          "type": ["urbanizacion_residencial", "townhouses", "nautica"],
          "location": "Tigre, sobre Río Luján",
          "description": "Urbanización de 32 hectáreas y 500 m de frente al río. Las fuentes públicas muestran varias etapas listas y otras en cierre.",
          "metrics": {
            "land_area_hectares": 32,
            "river_front_m": 500
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy_range": [2262, 2453]
          },
          "sources": ["tglt.com", "venice.com.ar", "mudafy.com.ar"]
        }
      ]
    },
    {
      "developer": "RAGHSA",
      "principals": ["Moisés Khafif"],
      "coverage": "alta",
      "projects": [
        {
          "name": "Centro Empresarial Libertador",
          "status": "operando",
          "type": ["oficinas_aaa"],
          "location": "Av. del Libertador 7208, Núñez/CABA",
          "description": "Mayor desarrollo de la firma; LEED Gold.",
          "metrics": {
            "floors": 26,
            "total_area_sqm": 100000,
            "rentable_area_sqm": 60222,
            "parking_spaces": 850
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["raghsa.com.ar"]
        },
        {
          "name": "Centro Empresarial Núñez",
          "status": "operando_o_apertura_reciente",
          "type": ["oficinas_aaa"],
          "location": "Núñez/CABA",
          "description": "Edificio de 17 pisos con foco LEED/WELL.",
          "metrics": {
            "floors": 17,
            "total_area_sqm": 50000,
            "parking_spaces": 282
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["raghsa.com.ar"]
        },
        {
          "name": "955 Belgrano Office",
          "status": "operando",
          "type": ["oficinas_aaa"],
          "location": "Av. Belgrano 955, CABA",
          "description": "Torre AAA inaugurada en 2014.",
          "metrics": {
            "floors": 30,
            "total_area_sqm": 53200,
            "rentable_area_sqm": 30506,
            "parking_spaces": 354
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["raghsa.com.ar"]
        },
        {
          "name": "Madero Office",
          "status": "operando",
          "type": ["oficinas_aaa"],
          "location": "Cecilia Grierson 355, Puerto Madero/CABA",
          "description": "Edificio AAA, primer LEED del país.",
          "metrics": {
            "floors": 26,
            "total_area_sqm": 64800,
            "rentable_area_sqm": 33802,
            "parking_spaces": 571
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["raghsa.com.ar"]
        },
        {
          "name": "Madero Riverside",
          "status": "finalizado_vendido",
          "type": ["oficinas_aaa"],
          "location": "Cecilia Grierson 255, Puerto Madero/CABA",
          "description": "Edificio AAA, 100% vendido según ficha oficial.",
          "metrics": {
            "floors": 8,
            "total_area_sqm": 28300,
            "rentable_area_sqm": 16024
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["raghsa.com.ar"]
        },
        {
          "name": "344 San Martín",
          "status": "operando",
          "type": ["oficinas", "comercial"],
          "location": "San Martín 344 / Florida, microcentro/CABA",
          "description": "Conjunto con torre de oficinas, block de oficinas y tienda comercial.",
          "metrics": {
            "floors": 29,
            "total_area_sqm": 48000,
            "rentable_area_sqm": 21667
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["raghsa.com.ar"]
        },
        {
          "name": "Edificio Plaza San Martín",
          "status": "operando",
          "type": ["oficinas_aaa"],
          "location": "Maipú 1210 / Arenales 707, Retiro/CABA",
          "description": "Activo corporativo renovado integralmente en 2018.",
          "metrics": {
            "floors": 11,
            "total_area_sqm": 32800,
            "rentable_area_sqm": 16490
          },
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd": 8000000,
            "basis": "inversión de renovación"
          },
          "sources": ["raghsa.com.ar"]
        },
        {
          "name": "Le Parc Alcorta",
          "status": "finalizado_vendido",
          "type": ["residencial"],
          "location": "Av. Figueroa Alcorta 3535, Palermo Chico/CABA",
          "description": "Dos torres residenciales premium.",
          "metrics": {
            "towers": 2,
            "units": 126,
            "total_area_sqm": 79600
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 3430,
            "estimated_value_usd": 273028000,
            "confidence": "baja"
          },
          "sources": ["raghsa.com.ar", "iprofesional.com"]
        },
        {
          "name": "Le Parc Madero",
          "status": "finalizado_vendido",
          "type": ["residencial"],
          "location": "Azucena Villaflor 550, Puerto Madero/CABA",
          "description": "Tres torres de 43 pisos en Dique III.",
          "metrics": {
            "towers": 3,
            "floors_per_tower": 43,
            "units": 462,
            "total_area_sqm": 100000
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 6140,
            "estimated_value_usd": 614000000,
            "confidence": "media_baja"
          },
          "sources": ["raghsa.com.ar", "iprofesional.com"]
        },
        {
          "name": "Le Parc Residential Tower",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Demaría 4550, Palermo/CABA",
          "description": "Torre residencial icónica de 50 pisos.",
          "metrics": {
            "floors": 50,
            "units": 90,
            "total_area_sqm": 66700
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 3430,
            "estimated_value_usd": 228781000,
            "confidence": "baja"
          },
          "sources": ["raghsa.com.ar", "iprofesional.com"]
        }
      ]
    },
    {
      "developer": "IRSA",
      "principals": ["Eduardo Elsztain"],
      "coverage": "alta",
      "projects": [
        {
          "name": "200 Della Paolera",
          "status": "operando",
          "type": ["oficinas_a_plus"],
          "location": "Carlos Della Paolera 261, Catalinas/CABA",
          "description": "Edificio A+ inaugurado en 2022.",
          "metrics": {
            "abl_sqm": 35000
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "DOT Building",
          "status": "operando",
          "type": ["oficinas"],
          "location": "Saavedra/CABA",
          "description": "Office building junto a DOT.",
          "metrics": {
            "gla_sqm": 11242
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Philips Workplace",
          "status": "operando",
          "type": ["coworking", "oficinas"],
          "location": "Polo DOT, Saavedra/CABA",
          "description": "Edificio/campus con 8.000 m² de ABL y potencial remanente.",
          "metrics": {
            "abl_sqm": 8000,
            "remaining_buildable_sqm": 20000
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Edificio Zetta",
          "status": "operando",
          "type": ["oficinas"],
          "location": "Polo DOT, Saavedra/CABA",
          "description": "Edificio de once pisos inaugurado en 2019.",
          "metrics": {
            "floors": 11
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Intercontinental Plaza",
          "status": "operando",
          "type": ["oficinas"],
          "location": "Montserrat/CABA",
          "description": "Edificio de oficinas con participación IRSA.",
          "metrics": {
            "gla_sqm": 22535,
            "irsa_ownership_pct": 29
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Intercontinental Hotel",
          "status": "operando",
          "type": ["hotel"],
          "location": "Montserrat/CABA",
          "description": "Hotel de 313 habitaciones.",
          "metrics": {
            "rooms": 313,
            "irsa_ownership_pct": 51
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Hotel Libertador",
          "status": "operando",
          "type": ["hotel"],
          "location": "Centro/Retiro/CABA",
          "description": "Hotel corporativo de 200 habitaciones.",
          "metrics": {
            "rooms": 200
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "DOT Baires Shopping",
          "status": "operando",
          "type": ["shopping_center"],
          "location": "Saavedra/CABA",
          "description": "Shopping inaugurado en 2009.",
          "metrics": {
            "covered_area_sqm": 173000,
            "leasable_area_sqm": 48805,
            "premises": 150
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Abasto Shopping",
          "status": "operando",
          "type": ["shopping_center"],
          "location": "Abasto/CABA",
          "description": "Shopping en edificio histórico.",
          "metrics": {
            "floor_area_sqm": 120000,
            "rentable_area_sqm": 40470
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Alto Palermo",
          "status": "operando",
          "type": ["shopping_center"],
          "location": "Coronel Díaz y Santa Fe, Palermo/CABA",
          "description": "Shopping icónico del portafolio.",
          "metrics": {
            "surface_area_sqm": 69029,
            "premises": 142
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Alcorta Shopping",
          "status": "operando",
          "type": ["shopping_center"],
          "location": "Palermo Chico/CABA",
          "description": "Centro comercial premium.",
          "metrics": {
            "floor_area_sqm": 87553,
            "leasable_area_sqm": 15876
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Patio Bullrich",
          "status": "operando",
          "type": ["shopping_center"],
          "location": "Recoleta/CABA",
          "description": "Shopping patrimonial remodelado.",
          "metrics": {
            "floor_area_sqm": 29982,
            "rentable_area_sqm": 11783
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Distrito Arcos",
          "status": "operando",
          "type": ["outlet_retail"],
          "location": "Palermo/CABA",
          "description": "Outlet premium del portafolio.",
          "metrics": {
            "abl_sqm": 11170
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Alto Avellaneda",
          "status": "operando",
          "type": ["shopping_center"],
          "location": "Avellaneda, GBA Sur",
          "description": "Shopping dominante del sur metropolitano.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Edificio Del Plata",
          "status": "desarrollo_o_reconversion",
          "type": ["mixto"],
          "location": "San Nicolás/CABA",
          "description": "Reconversión del ex Mercado del Plata.",
          "metrics": {
            "total_area_sqm": 64631.23
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Manzana 35",
          "status": "en_desarrollo",
          "type": ["residencial"],
          "location": "Vila Caballito/CABA",
          "description": "Complejo residencial con grandes áreas verdes.",
          "metrics": {
            "total_surface_sqm": 9800,
            "landscaped_area_sqm": 6500
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Nexo DOT",
          "status": "en_desarrollo",
          "type": ["residencial"],
          "location": "Saavedra/CABA",
          "description": "Proyecto residencial dentro del Polo DOT.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Beruti",
          "status": "pipeline",
          "type": ["desarrollo_residencial_o_mixto"],
          "location": "frente a Alto Palermo/CABA",
          "description": "Terreno/proyecto con 8.900 m² edificables.",
          "metrics": {
            "buildable_area_sqm": 8900
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Polo DOT (Exa, Giga y expansión Philips)",
          "status": "pipeline_por_etapas",
          "type": ["oficinas"],
          "location": "Saavedra/CABA",
          "description": "Suma nuevos edificios de oficinas y expansión del campus.",
          "metrics": {
            "planned_office_area_sqm": 33485
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        },
        {
          "name": "Costa Urbana / Ramblas del Plata",
          "status": "pipeline_en_ejecucion_inicial",
          "type": ["mega_desarrollo_urbano", "mixto"],
          "location": "Costanera Sur / ex Ciudad Deportiva, CABA",
          "description": "Macroproyecto urbano del borde sur; la propia web del grupo muestra denominación pública variable según página/etapa.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["irsa.com.ar"]
        }
      ]
    },
    {
      "developer": "Newside / GNV Group",
      "principals": ["Jorge Ginevra", "Alejandro Ginevra"],
      "coverage": "alta",
      "projects": [
        {
          "name": "Madero Harbour",
          "status": "mixto_por_etapas",
          "type": ["mixto", "residencial", "oficinas", "retail", "servicios"],
          "location": "Dique 1, Puerto Madero/CABA",
          "description": "Distrito de usos mixtos sobre 8 hectáreas. Las fuentes del ecosistema GNV/Madero Harbour difieren en m² construidos publicados (80.000 vs 110.000).",
          "metrics": {
            "land_area_hectares": 8,
            "total_surface_sqm": 500000,
            "built_surface_sqm_public_range": "80000-110000"
          },
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd_range": [700000000, 750000000],
            "basis": "US$300M invertidos + US$400-450M adicionales publicados"
          },
          "sources": ["gnvgroup.com", "maderoharbour.com", "areasglobales.com.ar", "lideargentina.com"]
        },
        {
          "name": "World Trade Center Buenos Aires I-IV",
          "status": "finalizado_operando",
          "type": ["oficinas"],
          "location": "Madero Harbour, Puerto Madero/CABA",
          "description": "Cuatro torres de oficinas con licencia WTC.",
          "metrics": {
            "wtc_i_salable_sqm": 10989,
            "wtc_ii_salable_sqm": 11425,
            "wtc_iii_salable_sqm": 2655,
            "wtc_iv_salable_sqm": 2655
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["gnvgroup.com"]
        },
        {
          "name": "Harbour Residences",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Madero Harbour, Puerto Madero/CABA",
          "description": "Edificio residencial con studios, 1 y 2 dormitorios y penthouses.",
          "metrics": {
            "salable_area_sqm": 8828,
            "units": 102
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 6140,
            "estimated_value_usd": 54203920
          },
          "sources": ["gnvgroup.com", "iprofesional.com"]
        },
        {
          "name": "Harbour House",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Madero Harbour, Puerto Madero/CABA",
          "description": "Edificio con unidades de 1 a 4 dormitorios y penthouses.",
          "metrics": {
            "salable_area_sqm": 10341,
            "units": 70
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 6140,
            "estimated_value_usd": 63493740
          },
          "sources": ["gnvgroup.com", "iprofesional.com"]
        },
        {
          "name": "Harbour Tower",
          "status": "en_construccion",
          "type": ["residencial"],
          "location": "Madero Harbour, Puerto Madero/CABA",
          "description": "Torre de 52 pisos y 194 m diseñada por Carlos Ott.",
          "metrics": {
            "floors": 52,
            "height_m": 194,
            "salable_area_sqm": 28047,
            "units": 217
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 6140,
            "estimated_value_usd": 172208580
          },
          "sources": ["gnvgroup.com", "iprofesional.com"]
        },
        {
          "name": "Osten Tower",
          "status": "en_construccion",
          "type": ["residencial"],
          "location": "Madero Harbour, Puerto Madero/CABA",
          "description": "Primera branded residence Osten dentro del distrito.",
          "metrics": {
            "floors": 26,
            "salable_area_sqm": 14770,
            "units": 168
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 6140,
            "estimated_value_usd": 90687800
          },
          "sources": ["gnvgroup.com", "iprofesional.com"]
        },
        {
          "name": "Osten Tower II",
          "status": "en_construccion",
          "type": ["residencial"],
          "location": "Puerto Madero/CABA",
          "description": "Segunda torre Osten: 33 pisos y 205 unidades de 40 a 330 m².",
          "metrics": {
            "floors": 33,
            "units": 205,
            "units_area_range_sqm": "40-330"
          },
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd": 95000000,
            "basis": "inversión publicada al inicio formal de obra"
          },
          "sources": ["infoconstruccion.com.ar", "gnvgroup.com"]
        }
      ]
    },
    {
      "developer": "Vizora",
      "principals": ["Jorge Brito", "Milagros Brito"],
      "coverage": "alta",
      "projects": [
        {
          "name": "Remeros Beach",
          "status": "mixto_por_etapas",
          "type": ["urbanizacion_residencial", "laguna", "comercial", "wellness"],
          "location": "Camino de los Remeros 1697/1585, Tigre",
          "description": "Proyecto de 17 hectáreas con laguna Crystal Lagoons de 3,5 hectáreas.",
          "metrics": {
            "land_area_hectares": 17,
            "lagoon_area_hectares": 3.5
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["vizora.com.ar", "remerosbeach.com"]
        },
        {
          "name": "UNICA by Pininfarina",
          "status": "en_construccion",
          "type": ["residencial_premium", "retail_gastronomico"],
          "location": "Puerto Madero/CABA",
          "description": "Proyecto premium con diseño Pininfarina.",
          "metrics": {},
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 6140
          },
          "sources": ["vizora.com.ar", "unicamadero.com", "iprofesional.com"]
        },
        {
          "name": "The Link Towers",
          "status": "comercializacion_vigente_estado_final_no_confirmado",
          "type": ["residencial"],
          "location": "Juana Manso 1801, Puerto Madero/CABA",
          "description": "Dos torres Adán y Eva; desarrollo conjunto con Fernández Prieto.",
          "metrics": {
            "towers": 2,
            "floors_per_tower": 33,
            "units": 264
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 6140
          },
          "sources": ["vizora.com.ar", "thelinktowers.com"]
        },
        {
          "name": "Zéncity",
          "status": "mixto_por_etapas",
          "type": ["mixto", "residencial", "oficinas", "comercial"],
          "location": "Rosario Vera Peñaloza 599, Dique 1, Puerto Madero/CABA",
          "description": "Megaemprendimiento multietapa desarrollado junto con Fernández Prieto.",
          "metrics": {
            "buildings_public_description": "4-5 según fuente"
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["vizora.com.ar", "bmaestudio.com.ar", "reporteinmobiliario.com"]
        },
        {
          "name": "Árboris Las Lomas",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Don Bosco 1499/1405, San Isidro",
          "description": "Complejo residencial de referencia del formato Árboris.",
          "metrics": {
            "total_area_sqm": 55230
          },
          "valuation": {
            "method": "project_whole_estimate_range",
            "usd_m2_proxy_range": [4312, 4945],
            "estimated_value_usd_range": [238151760, 273112350]
          },
          "sources": ["vizora.com.ar", "arborislaslomas.com.ar", "zonaprop.com.ar"]
        },
        {
          "name": "Árboris La Horqueta",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "La Horqueta / San Fernando",
          "description": "Segundo gran complejo residencial de la línea Árboris.",
          "metrics": {
            "total_area_sqm": 32810
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["vizora.com.ar", "viviarboris.com.ar", "criba.com.ar"]
        },
        {
          "name": "Banco Macro - Sede Central",
          "status": "finalizado_operando",
          "type": ["oficinas_corporativas"],
          "location": "Catalinas Norte/CABA",
          "description": "Vizora informa haber desarrollado, dirigido y gerenciado la sede central del Banco Macro, proyecto de César Pelli.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["vizora.com.ar"]
        },
        {
          "name": "Madero Walk",
          "status": "operando_o_inauguracion_reciente",
          "type": ["eventos", "gastronomia", "comercial"],
          "location": "Dique 1, Puerto Madero/CABA",
          "description": "Espacio flotante para eventos; la prensa reciente lo presenta como primer salón flotante de América Latina.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["vizora.com.ar", "lamoretta.com.ar"]
        },
        {
          "name": "Mercados del Delta",
          "status": "operando",
          "type": ["comercial", "gastronomia", "cultural"],
          "location": "Río Luján 1648, Tigre",
          "description": "Paseo comercial-gastronómico-cultural del Puerto de Frutos.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["vizora.com.ar", "criba.com.ar"]
        }
      ]
    },
    {
      "developer": "Fernández Prieto y Asociados",
      "principals": ["Alberto Fernández Prieto"],
      "coverage": "media",
      "projects": [
        {
          "name": "The Link Towers",
          "status": "comercializacion_vigente_estado_final_no_confirmado",
          "type": ["residencial"],
          "location": "Juana Manso 1801, Puerto Madero/CABA",
          "description": "Proyecto conjunto con Vizora.",
          "metrics": {
            "towers": 2,
            "floors_per_tower": 33
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 6140
          },
          "sources": ["fernandezprieto.com.ar", "thelinktowers.com"]
        },
        {
          "name": "Zéncity",
          "status": "mixto_por_etapas",
          "type": ["mixto"],
          "location": "Dique 1, Puerto Madero/CABA",
          "description": "Proyecto conjunto con Vizora.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["fernandezprieto.com.ar", "bmaestudio.com.ar"]
        },
        {
          "name": "Terrazas del Dique",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Dique 3, Puerto Madero/CABA",
          "description": "Residencial histórico en Puerto Madero.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["fernandezprieto.com.ar", "cronista.com"]
        },
        {
          "name": "Terrazas de Puerto Madero",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Dique 2, Puerto Madero/CABA",
          "description": "Conjunto residencial histórico de 377 departamentos.",
          "metrics": {
            "units": 377
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["cronista.com", "lanacion.com.ar"]
        },
        {
          "name": "BA Houses",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Puerto Madero/CABA",
          "description": "Proyecto histórico dentro de la huella de Fernández Prieto en Puerto Madero.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["fernandezprieto.com.ar", "cronista.com"]
        },
        {
          "name": "Terrazas del Yacht",
          "status": "finalizado",
          "type": ["residencial", "locales"],
          "location": "Puerto Madero/CABA",
          "description": "Edificio multifamiliar con locales y amenities.",
          "metrics": {
            "total_area_sqm": 10500
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["fernandezprieto.com.ar"]
        },
        {
          "name": "Torres del Yacht",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Dique 4, Puerto Madero/CABA",
          "description": "Desarrollo conjunto con Creaurban y Emepa.",
          "metrics": {
            "towers": 2,
            "height_m": 140
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["cronista.com", "lanacion.com.ar"]
        },
        {
          "name": "Puerto Nuevo - Sector Areneras",
          "status": "pipeline",
          "type": ["plan_urbano", "mixto"],
          "location": "Puerto Nuevo, CABA",
          "description": "Plan integral para refuncionalización y desarrollo urbanístico.",
          "metrics": {
            "surface_sqm": 452093
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["fernandezprieto.com.ar"]
        }
      ]
    },
    {
      "developer": "Creaurbana / histórica Creaurban",
      "principals": ["Franco Macri y familia", "Ángelo Calcaterra", "Marcelo Mindlin"],
      "coverage": "media_alta",
      "projects": [
        {
          "name": "Dealcorta",
          "status": "en_construccion",
          "type": ["residencial_premium"],
          "location": "corredor Alcorta / CABA",
          "description": "Desarrollo actual de alto estándar con terrazas privadas y vistas abiertas.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["creaurbana.com.ar"]
        },
        {
          "name": "DePampa",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Bajo Belgrano/CABA",
          "description": "Residencias exclusivas de 2 a 4 ambientes.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["creaurbana.com.ar"]
        },
        {
          "name": "Coronado",
          "status": "finalizado",
          "type": ["residencial_premium"],
          "location": "Barrio Parque/CABA",
          "description": "Edificio escalonado de lujo en Barrio Parque.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["creaurbana.com.ar"]
        },
        {
          "name": "Mulieris Towers",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Dique 2, Puerto Madero/CABA",
          "description": "Dos torres de 161 metros en Puerto Madero.",
          "metrics": {
            "towers": 2,
            "height_m": 161,
            "floors": 45,
            "total_area_sqm": 64800
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 6140,
            "estimated_value_usd": 397872000,
            "confidence": "media_baja"
          },
          "sources": ["iprofesional.com", "wikipedia.org", "lanacion.com.ar"]
        },
        {
          "name": "Art María",
          "status": "finalizado",
          "type": ["residencial"],
          "location": "Dique 1, Puerto Madero/CABA",
          "description": "Dos torres de 22 pisos y 190 departamentos conectadas por puente superior.",
          "metrics": {
            "towers": 2,
            "floors": 22,
            "units": 190
          },
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd": 45000000,
            "basis": "inversión reportada para área residencial"
          },
          "sources": ["lanacion.com.ar", "soldati.com"]
        },
        {
          "name": "Lote ex ITBA / nuevo proyecto",
          "status": "pipeline",
          "type": ["mixto", "residencial", "oficinas", "eventual_hotel"],
          "location": "a pasos de Puerto Madero/CABA",
          "description": "Compra del ex ITBA en 2025 para eventual desarrollo de 50.000 m².",
          "metrics": {
            "potential_project_sqm": 50000
          },
          "valuation": {
            "method": "announced_investment_or_reference",
            "value_usd": 30000000,
            "basis": "precio de compra del activo/lote"
          },
          "sources": ["lanacion.com.ar"]
        }
      ]
    },
    {
      "developer": "Grupo Alvear",
      "principals": ["David Sutton"],
      "coverage": "alta",
      "projects": [
        {
          "name": "Alvear Palace Hotel",
          "status": "operando",
          "type": ["hotel"],
          "location": "Recoleta/CABA",
          "description": "Hotel insignia del grupo en Recoleta.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["alvearpalace.com"]
        },
        {
          "name": "Alvear Art Hotel",
          "status": "operando",
          "type": ["hotel"],
          "location": "Suipacha 1036, Retiro/CABA",
          "description": "Hotel moderno de 17 plantas y 139 habitaciones.",
          "metrics": {
            "floors": 17,
            "rooms": 139
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["alvearart.com", "booking.com"]
        },
        {
          "name": "Alvear Icon Hotel & Residences",
          "status": "operando",
          "type": ["mixto", "hotel", "residencial"],
          "location": "Aimé Paine, Puerto Madero/CABA",
          "description": "Edificio mixto del grupo en Puerto Madero.",
          "metrics": {
            "floors": 32,
            "hotel_rooms": 159
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 6140,
            "note": "proxy útil sólo para la parte residencial"
          },
          "sources": ["alvearicon.com", "alvearhotels.com"]
        },
        {
          "name": "Alvear Tower",
          "status": "finalizado_operando",
          "type": ["residencial_premium"],
          "location": "Azucena Villaflor 559/500, Puerto Madero/CABA",
          "description": "Torre residencial más alta de la Argentina.",
          "metrics": {
            "height_m": 235,
            "floors": 54,
            "residential_condo_area_sqm": 34000,
            "budget_usd": 130000000
          },
          "valuation": {
            "method": "project_whole_estimate",
            "usd_m2_proxy": 6140,
            "estimated_value_usd": 208760000
          },
          "sources": ["alveartower.com", "soldati.com", "wikipedia.org", "criba.com.ar"]
        }
      ]
    },
    {
      "developer": "Grupo Briones",
      "principals": ["Beltrán Briones", "Iván Briones"],
      "coverage": "alta_para_portfolio_publico_actual",
      "projects": [
        {
          "name": "Brigos Recoleta",
          "status": "en_construccion",
          "type": ["residencial", "apto_profesional"],
          "location": "Larrea 838, Recoleta/CABA",
          "description": "Edificio de 13 pisos con unidades de 1 a 3 ambientes.",
          "metrics": {
            "floors": 13
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["grupobriones.com.ar"]
        },
        {
          "name": "Brigos Núñez",
          "status": "en_construccion",
          "type": ["residencial"],
          "location": "Núñez/CABA",
          "description": "Proyecto de 14 pisos con unidades de 1 y 2 ambientes.",
          "metrics": {
            "floors": 14
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3310
          },
          "sources": ["grupobriones.com.ar", "iprofesional.com"]
        },
        {
          "name": "Brigos Palermo",
          "status": "en_construccion",
          "type": ["residencial", "apto_profesional"],
          "location": "Av. Córdoba 4309, Palermo/CABA",
          "description": "El extracto indexado tiene inconsistencia entre 13 pisos y 7 niveles; conviene validar brochure comercial.",
          "metrics": {
            "floors_public_range": "7-13"
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3430,
            "confidence": "media_baja"
          },
          "sources": ["grupobriones.com.ar", "iprofesional.com"]
        },
        {
          "name": "Casa Huidobro",
          "status": "en_construccion",
          "type": ["residencial", "apto_profesional"],
          "location": "Saavedra/CABA",
          "description": "Edificio de 7 pisos con terrazas, jardín, parrilla y pileta.",
          "metrics": {
            "floors": 7
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["grupobriones.com.ar"]
        }
      ]
    },
    {
      "developer": "Estudio Kohon",
      "principals": ["José Kohon"],
      "coverage": "media",
      "projects": [
        {
          "name": "Casa Besares",
          "status": "en_comercializacion_estado_final_no_confirmado",
          "type": ["residencial"],
          "location": "CABA, corredor norte probable",
          "description": "Proyecto residencial con hormigón visto y barandas de vidrio.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Terrazas de Núñez",
          "status": "en_comercializacion_estado_final_no_confirmado",
          "type": ["residencial"],
          "location": "Núñez/CABA",
          "description": "Proyecto residencial cerca de accesos a General Paz/Panamericana.",
          "metrics": {},
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3310
          },
          "sources": ["estudiokohon.com", "iprofesional.com"]
        },
        {
          "name": "Edificio de la Flor II",
          "status": "en_comercializacion_obra_avanzada",
          "type": ["residencial", "local", "apto_profesional"],
          "location": "Río de Janeiro 866, Caballito/CABA",
          "description": "Edificio con cocheras y local comercial; 90% vendido según la ficha indexada.",
          "metrics": {
            "sold_pct_reported": 90
          },
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Altos de Núñez",
          "status": "en_comercializacion_obra_avanzada",
          "type": ["residencial"],
          "location": "Av. Cabildo al 4600, Núñez/CABA",
          "description": "Edificio de doble frente con 70% vendido según la ficha indexada.",
          "metrics": {
            "sold_pct_reported": 70
          },
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3310
          },
          "sources": ["estudiokohon.com", "iprofesional.com"]
        },
        {
          "name": "Casa Moldes",
          "status": "en_comercializacion_estado_no_confirmado",
          "type": ["residencial"],
          "location": "CABA",
          "description": "Proyecto de estudios a 4 ambientes.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Casa Correa",
          "status": "en_comercializacion_estado_no_confirmado",
          "type": ["residencial"],
          "location": "Núñez/CABA",
          "description": "Proyecto con unidades de 1, 2 y 3 ambientes.",
          "metrics": {},
          "valuation": {
            "method": "price_proxy_only",
            "usd_m2_proxy": 3310
          },
          "sources": ["estudiokohon.com", "iprofesional.com"]
        },
        {
          "name": "Río4",
          "status": "en_comercializacion",
          "type": ["residencial", "apto_profesional"],
          "location": "Caballito/CABA",
          "description": "Proyecto de 1 a 4 ambientes en el centro geográfico de la ciudad.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Congreso 2714",
          "status": "en_comercializacion_estado_no_confirmado",
          "type": ["residencial"],
          "location": "CABA",
          "description": "Proyecto residencial con terminaciones premium según ficha indexada.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Paseo de la Cisterna",
          "status": "operando_o_comercializacion",
          "type": ["mixto", "residencial_o_turistico", "cultural"],
          "location": "Moreno 550, San Nicolás/CABA",
          "description": "Activo en el centro histórico con museo de sitio y cisterna arqueológica integrada.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Paseo Chacabuco",
          "status": "en_comercializacion",
          "type": ["mixto", "residencial_o_turistico"],
          "location": "casco histórico, CABA",
          "description": "Proyecto en el corazón histórico de la ciudad.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Rivera Mystic",
          "status": "en_comercializacion",
          "type": ["residencial"],
          "location": "Villa Urquiza/CABA",
          "description": "Edificio de doble frente con terminaciones y servicios de categoría.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        },
        {
          "name": "Paseo Bolívar",
          "status": "en_comercializacion_estado_no_confirmado",
          "type": ["mixto_o_residencial"],
          "location": "CABA",
          "description": "Proyecto listado en el archivo público del estudio, con indexación incompleta.",
          "metrics": {},
          "valuation": {
            "method": "none"
          },
          "sources": ["estudiokohon.com"]
        }
      ]
    }
  ],
  "additional_relevant_developers_suggested": [
    {
      "name": "Argencons",
      "why_add": "Sigue siendo uno de los desarrollistas más relevantes de CABA y AMBA; su propio sitio reporta más de 1.000.000 m² entregados y es socio histórico en Quartier Ocampo.",
      "status_in_this_dataset": "sugerido_no_relevado_en_detalle"
    }
  ]
}
```

## Limitaciones

Hay tres zonas donde conviene hacer una segunda pasada antes de usar esto como base de un modelo financiero duro. La primera es el estado exacto de algunas etapas: por ejemplo, Astor San Telmo no exhibe en el extracto indexado la leyenda “Listo para Vivir”, y Brigos Palermo muestra una inconsistencia pública entre “13 pisos” y “7 niveles”. La segunda es la nomenclatura pública de ciertos macroproyectos, como el frente sur de IRSA bajo “Costa Urbana / Ramblas del Plata”. La tercera es la valuación de activos no residenciales: oficinas AAA, shoppings y hoteles necesitan o bien fair values auditados o comparables específicos, que no aparecieron de forma suficientemente sólida en esta corrida. citeturn45view1turn51search0turn15search15turn15search14