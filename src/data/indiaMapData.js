// Data-driven GIS records for Page 3: India Disaster Monitoring Map.
// All coordinates and polygons below are clearly marked fictional/sample test coordinates for development.
// No GPS tracking or live external emergency feed is implied.

import corridorBoundariesRaw from '../../datasets/boundaries/indiaCorridorSample.geojson?raw';

const corridorBoundariesGeoJson = JSON.parse(corridorBoundariesRaw);

export const MAP_PRESETS = {
  indiaOverview: {
    id: 'indiaOverview',
    label: 'India Overview',
    center: [21.5, 79.2],
    zoom: 5
  },
  chennaiCorridor: {
    id: 'chennaiCorridor',
    label: 'Tamil Nadu — Chennai Corridor',
    center: [13.04, 80.21],
    zoom: 11
  },
  himalayanBelt: {
    id: 'himalayanBelt',
    label: 'Himalayan Hazard Belt',
    center: [31.2, 77.6],
    zoom: 7
  },
  easternCoast: {
    id: 'easternCoast',
    label: 'Odisha & Assam Basin',
    center: [23.2, 88.5],
    zoom: 6
  }
};

export const MAP_DATASET_ATTRIBUTION = {
  basemap: 'OpenStreetMap Contributors (Standard Tile Layer)',
  boundaries:
    'Simplified Demo Corridor & District Polygons (Sample Development GeoJSON — Non-Authoritative)',
  eoContext:
    'Simulated Reference Layers Inspired by ISRO/NRSC/Bhuvan & Public SAR Concepts (Not Live Connected)',
  coordinateNotice:
    'All sample lat/lng values are fictional development test coordinates. GPS-free alignment applied.'
};

export const CORRIDOR_BOUNDARIES_GEOJSON = corridorBoundariesGeoJson;

// Primary + Secondary India Disaster Incidents in unified schema
export const INDIA_DISASTER_RECORDS = [
  {
    id: 'INC-TN-001',
    name: 'Velachery Lake Basin Urban Flooding (Demo)',
    disasterType: 'Urban Flooding',
    state: 'Tamil Nadu',
    district: 'Chennai',
    source: 'Simulated UAV RGB + Optical Pass',
    geographicReference: 'Image-to-map landmark alignment (Velachery–Pallikaranai grid)',
    coordinateQuality: 'Fictional Test Coordinate (Corridor Grid)',
    timestamp: '2026-12-01 09:42 IST',
    severity: 'Severe',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 12.9815,
    lng: 80.218,
    areaHectares: 185,
    summary: 'Simulated residential waterlogging (~1.9 m est.); 5 road segments flagged.'
  },
  {
    id: 'INC-TN-002',
    name: 'Adyar River Estuary Overflow (Demo)',
    disasterType: 'Coastal Disasters',
    state: 'Tamil Nadu',
    district: 'Chennai',
    source: 'Simulated SAR + Optical Pass',
    geographicReference: 'Georeferenced orthophoto alignment (no GPS)',
    coordinateQuality: 'Fictional Test Coordinate (Corridor Grid)',
    timestamp: '2026-12-01 09:45 IST',
    severity: 'Severe',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 13.0124,
    lng: 80.2565,
    areaHectares: 140,
    summary: 'Simulated riverbank overflow (~2.2 m est.) near estuary bridge approaches.'
  },
  {
    id: 'INC-TN-003',
    name: 'Mudichur – Tambaram Ring Flooding (Demo)',
    disasterType: 'Heavy-Rainfall Incidents',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    source: 'Simulated Drone Recon',
    geographicReference: 'District administrative boundary match (no GPS)',
    coordinateQuality: 'Fictional Test Coordinate (District Match)',
    timestamp: '2026-12-01 09:38 IST',
    severity: 'Moderate',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 12.9102,
    lng: 80.0725,
    areaHectares: 165,
    summary: 'Simulated feeder road inundation (~1.3 m est.); boat access recommended.'
  },
  {
    id: 'INC-TN-004',
    name: 'Ennore Port Access Disruption (Demo)',
    disasterType: 'Infrastructure Damage',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    source: 'Simulated UAV Corridor Sweep',
    geographicReference: 'Known road-junction GCP alignment (no GPS)',
    coordinateQuality: 'Fictional Test Coordinate (Road Network)',
    timestamp: '2026-12-01 09:34 IST',
    severity: 'Moderate',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 13.2145,
    lng: 80.3204,
    areaHectares: 130,
    summary: 'Simulated freight corridor drainage overflow; 3 road segments flagged.'
  },
  {
    id: 'INC-TN-005',
    name: 'Chembarambakkam Downstream Fringe (Demo)',
    disasterType: 'Floods',
    state: 'Tamil Nadu',
    district: 'Kanchipuram',
    source: 'Simulated Multi-Spectral Pass',
    geographicReference: 'Basin GIS polygon match (no GPS)',
    coordinateQuality: 'Estimated Region (Basin Polygon)',
    timestamp: '2026-12-01 09:29 IST',
    severity: 'Minor',
    isDemo: true,
    inspectionPriority: 'Medium',
    lat: 13.0086,
    lng: 80.0564,
    areaHectares: 210,
    summary: 'Simulated surplus channel edge pooling; bund structure intact.'
  },
  {
    id: 'INC-TN-006',
    name: 'Pulicat Southern Lagoon Cloud-Occluded Sector (Demo)',
    disasterType: 'Coastal Disasters',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    source: 'Simulated Optical Pass (Cloud Occluded)',
    geographicReference: 'Approximate regional footprint (SAR queued)',
    coordinateQuality: 'Approximate Area Only (Low Confidence)',
    timestamp: '2026-12-01 09:15 IST',
    severity: 'Unknown',
    isDemo: true,
    inspectionPriority: 'Medium',
    lat: 13.3412,
    lng: 80.315,
    areaHectares: 245,
    summary: 'Cloud cover blocked optical inspection; marked Unknown until SAR/UAV pass.'
  },
  // Secondary Indian Disaster Profiles (Sample Regional Centroids)
  {
    id: 'INC-KL-001',
    name: 'Wayanad – Idukki Slope Hazard Profile (Demo)',
    disasterType: 'Landslides',
    state: 'Kerala',
    district: 'Wayanad (Demo Profile)',
    source: 'Simulated SAR + Terrain Slope Layer',
    geographicReference: 'Western Ghats district boundary match (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 08:50 IST',
    severity: 'Severe',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 11.6854,
    lng: 76.132,
    areaHectares: 310,
    summary: 'Demo profile for monsoon slope saturation and rural approach blockage.'
  },
  {
    id: 'INC-UK-001',
    name: 'Chamoli – Rudraprayag Cloudburst Watch (Demo)',
    disasterType: 'Cloudbursts',
    state: 'Uttarakhand',
    district: 'Chamoli (Demo Profile)',
    source: 'Simulated Optical + Slope DEM',
    geographicReference: 'Valley river-corridor GIS alignment (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 08:30 IST',
    severity: 'Severe',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 30.402,
    lng: 79.321,
    areaHectares: 275,
    summary: 'Demo profile for flash runoff and mountain highway debris inspection.'
  },
  {
    id: 'INC-HP-001',
    name: 'Mandi – Kullu Highway Landslide Zone (Demo)',
    disasterType: 'Landslides',
    state: 'Himachal Pradesh',
    district: 'Mandi (Demo Profile)',
    source: 'Simulated UAV Photogrammetry',
    geographicReference: 'Mountain highway chainage reference (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 08:20 IST',
    severity: 'Moderate',
    isDemo: true,
    inspectionPriority: 'Medium',
    lat: 31.708,
    lng: 76.932,
    areaHectares: 120,
    summary: 'Demo profile for embankment slip and alternate road corridor evaluation.'
  },
  {
    id: 'INC-OD-001',
    name: 'Puri – Kendrapara Cyclone Surge Watch (Demo)',
    disasterType: 'Cyclones',
    state: 'Odisha',
    district: 'Puri (Demo Profile)',
    source: 'Simulated Coastal SAR + Wind Model',
    geographicReference: 'Coastal shelter belt GIS polygon (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 08:10 IST',
    severity: 'Severe',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 19.8135,
    lng: 85.8312,
    areaHectares: 540,
    summary: 'Demo profile for cyclone wind corridor & coastal shelter staging.'
  },
  {
    id: 'INC-AS-001',
    name: 'Majuli – Dhemaji River Floodplain (Demo)',
    disasterType: 'Floods',
    state: 'Assam',
    district: 'Majuli (Demo Profile)',
    source: 'Simulated Multi-Temporal SAR',
    geographicReference: 'Brahmaputra island floodplain mask (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 08:00 IST',
    severity: 'Severe',
    isDemo: true,
    inspectionPriority: 'High',
    lat: 26.95,
    lng: 94.166,
    areaHectares: 620,
    summary: 'Demo profile for riverine embankment breach and boat-route planning.'
  },
  {
    id: 'INC-GJ-001',
    name: 'Kutch – Jamnagar Coastal Cyclone Watch (Demo)',
    disasterType: 'Cyclones',
    state: 'Gujarat',
    district: 'Kutch (Demo Profile)',
    source: 'Simulated Coastal EO Layer',
    geographicReference: 'Port & coastal taluk boundary match (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 07:45 IST',
    severity: 'Moderate',
    isDemo: true,
    inspectionPriority: 'Medium',
    lat: 23.242,
    lng: 69.6669,
    areaHectares: 390,
    summary: 'Demo profile for coastal infrastructure wind-surge readiness.'
  },
  {
    id: 'INC-MH-001',
    name: 'Raigad – Konkan Urban & Slope Alert (Demo)',
    disasterType: 'Urban Flooding',
    state: 'Maharashtra',
    district: 'Raigad (Demo Profile)',
    source: 'Simulated UAV + Optical Pass',
    geographicReference: 'Konkan rail/road corridor alignment (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 07:35 IST',
    severity: 'Moderate',
    isDemo: true,
    inspectionPriority: 'Medium',
    lat: 18.5158,
    lng: 73.1822,
    areaHectares: 195,
    summary: 'Demo profile for intense monsoon runoff and hillside stability check.'
  },
  {
    id: 'INC-JK-001',
    name: 'Baramulla – Anantnag Seismic Screen (Demo)',
    disasterType: 'Earthquakes',
    state: 'Jammu & Kashmir',
    district: 'Anantnag (Demo Profile)',
    source: 'Simulated Change-Detection EO',
    geographicReference: 'District seismic grid match (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 07:20 IST',
    severity: 'Moderate',
    isDemo: true,
    inspectionPriority: 'Medium',
    lat: 33.7311,
    lng: 75.1487,
    areaHectares: 280,
    summary: 'Demo profile for structural anomaly screening & mountain pass access.'
  },
  {
    id: 'INC-RJ-001',
    name: 'Barmer – Jaisalmer Arid Drought Watch (Demo)',
    disasterType: 'Drought',
    state: 'Rajasthan',
    district: 'Barmer (Demo Profile)',
    source: 'Simulated Hyperspectral / NDVI Index',
    geographicReference: 'Arid block administrative polygon (no GPS)',
    coordinateQuality: 'Approximate Regional Centroid (Demo)',
    timestamp: '2026-12-01 07:05 IST',
    severity: 'Minor',
    isDemo: true,
    inspectionPriority: 'Low',
    lat: 25.7521,
    lng: 71.3967,
    areaHectares: 850,
    summary: 'Demo profile for vegetation moisture stress & rural water-supply logistics.'
  }
];

export const FLOOD_REGIONS = [
  {
    id: 'FLD-01',
    name: 'Velachery – Pallikaranai Flood Extent (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    areaHectares: 185,
    coords: [
      [12.995, 80.205],
      [12.995, 80.232],
      [12.966, 80.234],
      [12.965, 80.204]
    ]
  },
  {
    id: 'FLD-02',
    name: 'Adyar Estuary Inundation Footprint (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    areaHectares: 140,
    coords: [
      [13.021, 80.242],
      [13.022, 80.272],
      [13.002, 80.271],
      [13.001, 80.240]
    ]
  },
  {
    id: 'FLD-03',
    name: 'Mudichur – Varadarajapuram Basin (Demo)',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    areaHectares: 165,
    coords: [
      [12.922, 80.058],
      [12.924, 80.088],
      [12.898, 80.088],
      [12.898, 80.057]
    ]
  }
];

export const CYCLONE_ZONES = [
  {
    id: 'CYC-OD-01',
    name: 'Bay of Bengal — Odisha Coastal Watch Belt (Demo)',
    state: 'Odisha',
    radiusMeters: 95000,
    center: [19.8135, 85.8312],
    note: 'Simulated cyclone coastal watch buffer (fictional demo boundary).'
  },
  {
    id: 'CYC-GJ-01',
    name: 'Arabian Sea — Kutch Coastal Wind Watch (Demo)',
    state: 'Gujarat',
    radiusMeters: 80000,
    center: [23.02, 69.55],
    note: 'Simulated coastal wind watch buffer (fictional demo boundary).'
  }
];

export const LANDSLIDE_ZONES = [
  {
    id: 'LND-KL-01',
    name: 'Wayanad Western Ghats Slope Cluster (Demo)',
    state: 'Kerala',
    center: [11.6854, 76.132],
    radiusMeters: 28000
  },
  {
    id: 'LND-UK-01',
    name: 'Chamoli Valley Slope Watch (Demo)',
    state: 'Uttarakhand',
    center: [30.402, 79.321],
    radiusMeters: 32000
  },
  {
    id: 'LND-HP-01',
    name: 'Mandi – Kullu Ridge Instability Watch (Demo)',
    state: 'Himachal Pradesh',
    center: [31.708, 76.932],
    radiusMeters: 24000
  }
];

export const INFRASTRUCTURE_ROADS = [
  {
    id: 'RD-CHN-01',
    name: 'Velachery Main Road — Flagged Submerged Segment (Demo)',
    state: 'Tamil Nadu',
    status: 'Impassable (Simulated)',
    lengthKm: 3.4,
    coords: [
      [12.992, 80.217],
      [12.979, 80.220],
      [12.968, 80.223]
    ]
  },
  {
    id: 'RD-CHN-02',
    name: 'GST Road — Guindy to Airport Access Corridor (Demo)',
    state: 'Tamil Nadu',
    status: 'Accessible (Simulated)',
    lengthKm: 6.2,
    coords: [
      [13.010, 80.211],
      [12.996, 80.194],
      [12.982, 80.175]
    ]
  },
  {
    id: 'RD-TRV-01',
    name: 'Ennore Port Freight Link — Waterlogged Stretch (Demo)',
    state: 'Tamil Nadu',
    status: 'Caution / Partial (Simulated)',
    lengthKm: 4.1,
    coords: [
      [13.204, 80.312],
      [13.218, 80.323],
      [13.231, 80.328]
    ]
  }
];

export const HOSPITALS_DATA = [
  {
    id: 'HSP-01',
    name: 'Guindy Trauma & Relief Referral Hospital (Demo Marker)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    capacityBeds: 220,
    lat: 13.0085,
    lng: 80.2145
  },
  {
    id: 'HSP-02',
    name: 'Adyar Coastal Medical Staging Unit (Demo Marker)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    capacityBeds: 140,
    lat: 13.0042,
    lng: 80.2495
  },
  {
    id: 'HSP-03',
    name: 'Tambaram District General Hospital (Demo Marker)',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    capacityBeds: 180,
    lat: 12.9249,
    lng: 80.1165
  }
];

export const SHELTERS_DATA = [
  {
    id: 'SHL-01',
    name: 'Guindy Indoor Relief Shelter (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    capacityPeople: 1200,
    lat: 13.0052,
    lng: 80.2238
  },
  {
    id: 'SHL-02',
    name: 'Chromepet Community Cyclone/Flood Shelter (Demo)',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    capacityPeople: 950,
    lat: 12.9516,
    lng: 80.1462
  },
  {
    id: 'SHL-03',
    name: 'Puri Multi-Purpose Cyclone Shelter (Demo Profile)',
    state: 'Odisha',
    district: 'Puri',
    capacityPeople: 1500,
    lat: 19.832,
    lng: 85.855
  }
];

export const RESCUE_RESOURCES_GEO = [
  {
    id: 'RES-GEO-01',
    name: 'SDRF Swift-Water Boat Squad Alpha (Simulated)',
    resourceType: 'Rescue Boats & Squad',
    state: 'Tamil Nadu',
    district: 'Chennai',
    units: '4 Boats · 18 Personnel',
    lat: 12.9965,
    lng: 80.2095
  },
  {
    id: 'RES-GEO-02',
    name: '108 Medical Ambulance Staging Convoy (Simulated)',
    resourceType: 'Ambulances',
    state: 'Tamil Nadu',
    district: 'Chennai',
    units: '6 Ambulances',
    lat: 13.0145,
    lng: 80.2315
  },
  {
    id: 'RES-GEO-03',
    name: 'NDRF Heavy-Pump & Clearance Unit (Simulated)',
    resourceType: 'Rescue Team',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    units: '2 Squads',
    lat: 13.1885,
    lng: 80.3045
  }
];
