// Single shared DEMO DATA source for ASTRAVOX — India Edition (Phase 1).
// All figures, detections, sample coordinates, and agent outputs below are fictional demonstration data.
// Independent student project: does NOT claim official ISRO, NRSC, Bhuvan, or NDMA affiliation.

export const BRAND_INFO = {
  name: 'ASTRAVOX',
  edition: 'India Edition',
  fullName: 'ASTRAVOX — India Edition',
  title: 'Agentic AI-Powered Disaster Assessment and Emergency Response System',
  tagline: 'Predict the Risk. Protect the Future.',
  brandStatement: 'Intelligence Above. Impact Below.',
  disclaimer:
    'Independent student technology project inspired by India’s Earth observation capabilities. No official ISRO, NRSC, or government affiliation is claimed.',
  demoNotice: 'DEMO DATA — SIMULATED INDIAN DISASTER SCENARIO — NOT LIVE EMERGENCY INFORMATION.'
};

export const DISASTER_TYPES = [
  'Floods',
  'Urban Flooding',
  'Cyclones',
  'Coastal Disasters',
  'Landslides',
  'Earthquakes',
  'Drought',
  'Forest Fires',
  'Cloudbursts',
  'Infrastructure Damage',
  'Heavy-Rainfall Incidents'
];

export const PRIMARY_CORRIDOR_INFO = {
  name: 'Tamil Nadu — Chennai Flood Intelligence Corridor',
  state: 'Tamil Nadu',
  districts: ['Chennai', 'Tiruvallur', 'Chengalpattu', 'Kanchipuram'],
  scenarioNote:
    'Fictional urban flood demonstration scenario used for geospatial & AI workflow testing. Does not imply an active real-world emergency.'
};

export const DEMO_INCIDENTS = [
  {
    id: 'INC-TN-001',
    title: 'Urban Flooding & Basin Overflow — South Chennai Corridor',
    type: 'Urban Flooding',
    state: 'Tamil Nadu',
    district: 'Chennai',
    severity: 'Severe',
    active: true,
    reportedAt: '2026-12-01 06:40 IST',
    sector: 'Velachery – Adyar Basin (Demo)',
    source: 'Simulated EO Optical + UAV Feed',
    affectedAreaHa: 420
  },
  {
    id: 'INC-TN-002',
    title: 'Arterial Roadway Submergence & Port Access Disruption',
    type: 'Infrastructure Damage',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    severity: 'Severe',
    active: true,
    reportedAt: '2026-12-01 07:15 IST',
    sector: 'Ennore – North Harbour Corridor (Demo)',
    source: 'Simulated UAV Corridor Sweep',
    affectedAreaHa: 310
  },
  {
    id: 'INC-TN-003',
    title: 'Low-Lying Residential Waterlogging & Feeder Road Flooding',
    type: 'Heavy-Rainfall Incidents',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    severity: 'Moderate',
    active: true,
    reportedAt: '2026-12-01 08:05 IST',
    sector: 'Tambaram – Mudichur Belt (Demo)',
    source: 'Simulated SAR Flood Extent Layer',
    affectedAreaHa: 265
  },
  {
    id: 'INC-TN-004',
    title: 'Tank Bund Runoff & Rural Link Road Inundation',
    type: 'Floods',
    state: 'Tamil Nadu',
    district: 'Kanchipuram',
    severity: 'Moderate',
    active: true,
    reportedAt: '2026-12-01 08:52 IST',
    sector: 'Sriperumbudur – Chembarambakkam Fringe (Demo)',
    source: 'Simulated Multi-Temporal Imagery',
    affectedAreaHa: 195
  }
];

// Primary demonstration zones across Chennai, Tiruvallur, Chengalpattu, and Kanchipuram.
// Coordinates below are fictional/sample coordinates for UI development only and are GPS-free.
export const DEMO_AFFECTED_LOCATIONS = [
  {
    id: 'LOC-01',
    name: 'Velachery Lake Basin (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    disasterType: 'Urban Flooding',
    zoneCode: 'TN-CHN-01',
    priority: 'High',
    damageCategory: 'Severe Damage',
    lat: 12.9815,
    lng: 80.218,
    coordinateQuality: 'Sample Demo Reference (Verified Corridor Grid)',
    georeferenceMethod: 'Image-to-map alignment (no GPS)',
    areaHectares: 185,
    mapX: 46,
    mapY: 64,
    estimatedPopulation: 24800,
    detectedBuildings: 142,
    detectedVehicles: 64,
    detectedPeople: 89,
    roadsFlagged: 5,
    waterDepthEstimate: '1.9 m (Est.)',
    lastScan: '09:42 IST',
    source: 'Simulated UAV + Optical Pass',
    notes: 'Preliminary simulated detection: submerged residential streets and stalled vehicles.'
  },
  {
    id: 'LOC-02',
    name: 'Adyar River Estuary (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    disasterType: 'Coastal Disasters',
    zoneCode: 'TN-CHN-02',
    priority: 'High',
    damageCategory: 'Severe Damage',
    lat: 13.0124,
    lng: 80.2565,
    coordinateQuality: 'Sample Demo Reference (Verified Corridor Grid)',
    georeferenceMethod: 'Georeferenced satellite orthophoto (no GPS)',
    areaHectares: 140,
    mapX: 60,
    mapY: 54,
    estimatedPopulation: 18200,
    detectedBuildings: 118,
    detectedVehicles: 41,
    detectedPeople: 74,
    roadsFlagged: 4,
    waterDepthEstimate: '2.2 m (Est.)',
    lastScan: '09:45 IST',
    source: 'Simulated SAR + Optical Pass',
    notes: 'Preliminary simulated detection: riverbank overflow near approach roads.'
  },
  {
    id: 'LOC-03',
    name: 'Mudichur – Tambaram Outer Ring (Demo)',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    disasterType: 'Urban Flooding',
    zoneCode: 'TN-CGP-03',
    priority: 'High',
    damageCategory: 'Moderate Damage',
    lat: 12.9102,
    lng: 80.0725,
    coordinateQuality: 'Sample Demo Reference (District Boundary Match)',
    georeferenceMethod: 'Administrative GIS boundary alignment (no GPS)',
    areaHectares: 165,
    mapX: 28,
    mapY: 79,
    estimatedPopulation: 15600,
    detectedBuildings: 96,
    detectedVehicles: 37,
    detectedPeople: 53,
    roadsFlagged: 4,
    waterDepthEstimate: '1.3 m (Est.)',
    lastScan: '09:38 IST',
    source: 'Simulated Drone Recon',
    notes: 'Preliminary simulated detection: waterlogged feeder roads requiring boat access.'
  },
  {
    id: 'LOC-04',
    name: 'Ennore Port Access Corridor (Demo)',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    disasterType: 'Infrastructure Damage',
    zoneCode: 'TN-TRV-04',
    priority: 'High',
    damageCategory: 'Moderate Damage',
    lat: 13.2145,
    lng: 80.3204,
    coordinateQuality: 'Sample Demo Reference (Road Network Alignment)',
    georeferenceMethod: 'Known landmark GCP alignment (no GPS)',
    areaHectares: 130,
    mapX: 70,
    mapY: 22,
    estimatedPopulation: 9400,
    detectedBuildings: 67,
    detectedVehicles: 52,
    detectedPeople: 38,
    roadsFlagged: 3,
    waterDepthEstimate: '1.1 m (Est.)',
    lastScan: '09:34 IST',
    source: 'Simulated UAV Corridor Sweep',
    notes: 'Preliminary simulated detection: freight corridor drainage overflow.'
  },
  {
    id: 'LOC-05',
    name: 'Chembarambakkam Downstream Fringe (Demo)',
    state: 'Tamil Nadu',
    district: 'Kanchipuram',
    disasterType: 'Floods',
    zoneCode: 'TN-KPM-05',
    priority: 'Medium',
    damageCategory: 'Minor Damage',
    lat: 13.0086,
    lng: 80.0564,
    coordinateQuality: 'Estimated Region (Basin Polygon Match)',
    georeferenceMethod: 'Basin GIS layer + image metadata (no GPS)',
    areaHectares: 210,
    mapX: 19,
    mapY: 56,
    estimatedPopulation: 11200,
    detectedBuildings: 58,
    detectedVehicles: 22,
    detectedPeople: 46,
    roadsFlagged: 2,
    waterDepthEstimate: '0.7 m (Est.)',
    lastScan: '09:29 IST',
    source: 'Simulated Multi-Spectral Pass',
    notes: 'Preliminary simulated detection: surplus channel edge pooling; primary bund intact.'
  },
  {
    id: 'LOC-06',
    name: 'Perungudi – OMR Tech Corridor (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    disasterType: 'Heavy-Rainfall Incidents',
    zoneCode: 'TN-CHN-06',
    priority: 'Medium',
    damageCategory: 'Minor Damage',
    lat: 12.9654,
    lng: 80.2461,
    coordinateQuality: 'Sample Demo Reference (Verified Corridor Grid)',
    georeferenceMethod: 'Image-to-map alignment (no GPS)',
    areaHectares: 95,
    mapX: 54,
    mapY: 71,
    estimatedPopulation: 7100,
    detectedBuildings: 74,
    detectedVehicles: 31,
    detectedPeople: 24,
    roadsFlagged: 2,
    waterDepthEstimate: '0.5 m (Est.)',
    lastScan: '09:26 IST',
    source: 'Simulated EO Optical Pass',
    notes: 'Preliminary simulated detection: partial service lane pooling near stormwater drains.'
  },
  {
    id: 'LOC-07',
    name: 'Guindy Elevated Relief Staging Hub (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    disasterType: 'Infrastructure Damage',
    zoneCode: 'TN-CHN-07',
    priority: 'Low',
    damageCategory: 'No Visible Damage',
    lat: 13.0067,
    lng: 80.2206,
    coordinateQuality: 'Sample Demo Reference (Verified Corridor Grid)',
    georeferenceMethod: 'Administrative GIS boundary alignment (no GPS)',
    areaHectares: 60,
    mapX: 43,
    mapY: 50,
    estimatedPopulation: 3200,
    detectedBuildings: 49,
    detectedVehicles: 29,
    detectedPeople: 18,
    roadsFlagged: 0,
    waterDepthEstimate: '0.1 m (Est.)',
    lastScan: '09:47 IST',
    source: 'Simulated UAV Staging Check',
    notes: 'Preliminary simulated detection: elevated dry ground suitable for NDRF/SDRF staging.'
  },
  {
    id: 'LOC-08',
    name: 'Pulicat Southern Lagoon Edge (Demo)',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    disasterType: 'Coastal Disasters',
    zoneCode: 'TN-TRV-08',
    priority: 'Medium',
    damageCategory: 'Unknown',
    lat: 13.3412,
    lng: 80.315,
    coordinateQuality: 'Approximate Area (Cloud Occlusion)',
    georeferenceMethod: 'Approximate regional footprint (SAR follow-up needed)',
    areaHectares: 245,
    mapX: 76,
    mapY: 13,
    estimatedPopulation: 2400,
    detectedBuildings: 21,
    detectedVehicles: 6,
    detectedPeople: 9,
    roadsFlagged: 1,
    waterDepthEstimate: 'Unverified (Cloud Cover)',
    lastScan: '09:15 IST',
    source: 'Simulated Optical Pass (Cloud-Obscured)',
    notes: 'Simulated cloud occlusion prevented full optical classification; SAR & UAV follow-up queued.'
  }
];

// Secondary Indian disaster demonstration regions across diverse geographies & hazard profiles.
export const DEMO_SECONDARY_ZONES = [
  {
    id: 'IND-KL-01',
    state: 'Kerala',
    district: 'Wayanad – Idukki Belt (Demo)',
    hazardFocus: 'Floods & Landslides',
    sensorSuitability: 'SAR + High-Res UAV',
    status: 'Monitored (Demo)',
    coordinateQuality: 'Regional Boundary Estimate',
    summary: 'Slope-saturation & valley-runoff demonstration profile for Western Ghats terrain.'
  },
  {
    id: 'IND-UK-01',
    state: 'Uttarakhand',
    district: 'Chamoli – Rudraprayag (Demo)',
    hazardFocus: 'Landslides & Cloudbursts',
    sensorSuitability: 'Optical + Slope DEM',
    status: 'Monitored (Demo)',
    coordinateQuality: 'Regional Boundary Estimate',
    summary: 'High-altitude valley road blockage and glacial-stream surge assessment scenario.'
  },
  {
    id: 'IND-HP-01',
    state: 'Himachal Pradesh',
    district: 'Mandi – Kullu Corridor (Demo)',
    hazardFocus: 'Landslides & Mountain Hazards',
    sensorSuitability: 'UAV Photogrammetry',
    status: 'Monitored (Demo)',
    coordinateQuality: 'Regional Boundary Estimate',
    summary: 'Highway embankment slip & bridge approach inspection demonstration.'
  },
  {
    id: 'IND-OD-01',
    state: 'Odisha',
    district: 'Puri – Kendrapara Coast (Demo)',
    hazardFocus: 'Cyclones & Coastal Flooding',
    sensorSuitability: 'SAR + Meteorological Feed',
    status: 'Standby Watch (Demo)',
    coordinateQuality: 'Coastal District Grid',
    summary: 'Cyclone shelter readiness and saline inundation corridor assessment.'
  },
  {
    id: 'IND-AS-01',
    state: 'Assam',
    district: 'Dhemaji – Majuli Basin (Demo)',
    hazardFocus: 'River Flooding',
    sensorSuitability: 'Multi-Temporal SAR',
    status: 'Monitored (Demo)',
    coordinateQuality: 'Riverine Floodplain Estimate',
    summary: 'Brahmaputra seasonal embankment breach & island connectivity monitoring.'
  },
  {
    id: 'IND-GJ-01',
    state: 'Gujarat',
    district: 'Kutch – Jamnagar Coast (Demo)',
    hazardFocus: 'Coastal & Cyclone Risks',
    sensorSuitability: 'SAR + Port Infrastructure Layer',
    status: 'Standby Watch (Demo)',
    coordinateQuality: 'Coastal District Grid',
    summary: 'Industrial coastal belt wind-surge and port access monitoring profile.'
  },
  {
    id: 'IND-MH-01',
    state: 'Maharashtra',
    district: 'Raigad – Konkan Belt (Demo)',
    hazardFocus: 'Urban Flooding & Landslides',
    sensorSuitability: 'Optical + UAV Thermal/RGB',
    status: 'Monitored (Demo)',
    coordinateQuality: 'District Boundary Match',
    summary: 'Monsoon hill-slope instability and urban rail/road drainage disruption.'
  },
  {
    id: 'IND-JK-01',
    state: 'Jammu & Kashmir',
    district: 'Baramulla – Anantnag (Demo)',
    hazardFocus: 'Mountain Hazards & Earthquakes',
    sensorSuitability: 'Change-Detection EO + DEM',
    status: 'Standby Watch (Demo)',
    coordinateQuality: 'Regional Boundary Estimate',
    summary: 'Seismic structural anomaly screening and mountain pass accessibility.'
  },
  {
    id: 'IND-RJ-01',
    state: 'Rajasthan',
    district: 'Barmer – Jaisalmer Arid Zone (Demo)',
    hazardFocus: 'Drought & Heat Hazards',
    sensorSuitability: 'Hyperspectral / NDVI Index',
    status: 'Baseline Watch (Demo)',
    coordinateQuality: 'Regional Boundary Estimate',
    summary: 'Vegetation stress, surface water depletion, and rural water-tanker planning.'
  }
];

export const INDIAN_EO_ECOSYSTEM = [
  {
    id: 'EO-ISRO-BHUVAN',
    provider: 'ISRO / NRSC — Bhuvan Geoportal',
    role: 'Indian Earth Observation & Thematic GIS Layers',
    imageryTypes: 'Optical (LISS-III, LISS-IV, Cartosat), Thematic Land Use',
    accessRule: 'Publicly accessible portals/datasets only when verified; no restricted access claimed.',
    demoStatus: 'Architectural Reference (Not Live Connected)'
  },
  {
    id: 'EO-DMSP',
    provider: 'ISRO Disaster Management Support Programme (DMSP)',
    role: 'Flood, Cyclone, Landslide & Forest Fire Decision Context',
    imageryTypes: 'Near-real-time flood inundation & hazard advisories (reference framework)',
    accessRule: 'Independent student inspiration; official agency outputs are never fabricated.',
    demoStatus: 'Workflow Inspiration (Simulated Data)'
  },
  {
    id: 'EO-SAR',
    provider: 'Synthetic Aperture Radar (SAR) Datasets',
    role: 'All-Weather & Cloud-Penetrating Flood Extent Mapping',
    imageryTypes: 'C-band / L-band backscatter floodwater delineation (e.g., EOS-04 / public SAR)',
    accessRule: 'Attribution, acquisition timestamp, and resolution shown whenever source data is loaded.',
    demoStatus: 'Prepared for Integration'
  },
  {
    id: 'EO-HYPERSPECTRAL',
    provider: 'Hyperspectral & Meteorological Sources',
    role: 'Drought Stress, Burn Scars & Heavy-Rainfall Context',
    imageryTypes: 'Multi-band spectral indices + public IMD-style rainfall context',
    accessRule: 'Never claims live weather/satellite telemetry unless explicitly connected.',
    demoStatus: 'Prepared for Integration'
  }
];

export const GPS_FREE_METHODS = [
  {
    title: 'Georeferenced Satellite & Drone Imagery',
    detail: 'Reads embedded GeoTIFF/world-file projection tags when available without requiring mobile GPS.'
  },
  {
    title: 'Image-to-Map Landmark Alignment',
    detail: 'Aligns road intersections, lakes, river bends, and bridges against Indian GIS base layers.'
  },
  {
    title: 'Indian Administrative Boundary Matching',
    detail: 'Maps detections to verified State, District, and Taluk/Ward GeoJSON polygons.'
  },
  {
    title: 'Honest Confidence & Approximate Area Fallback',
    detail: 'When exact coordinates cannot be proven, displays an estimated area labeled "Approximate".'
  }
];

export const DEMO_RESOURCES = [
  {
    id: 'RES-TEAMS',
    label: 'Rescue Teams (SDRF/NDRF Sim)',
    available: 14,
    deployed: 6,
    total: 20,
    unit: 'Squads'
  },
  {
    id: 'RES-AMBULANCES',
    label: '108 / Emergency Ambulances',
    available: 22,
    deployed: 10,
    total: 32,
    unit: 'Vehicles'
  },
  {
    id: 'RES-BOATS',
    label: 'Inflatable Rescue Boats',
    available: 11,
    deployed: 7,
    total: 18,
    unit: 'Vessels'
  },
  {
    id: 'RES-MEDICAL',
    label: 'Trauma & Medical Kits',
    available: 185,
    deployed: 65,
    total: 250,
    unit: 'Packs'
  }
];

export const DEMO_AI_AGENTS = [
  {
    id: 'AGT-IMG',
    name: 'Image Intelligence Agent',
    role: 'Satellite & UAV Object Detection',
    status: 'Simulated Active',
    progress: 92,
    currentTask: 'Scanning Tamil Nadu corridor frames (TN-CHN-01 & TN-CHN-02)'
  },
  {
    id: 'AGT-DMG',
    name: 'Damage Assessment Agent',
    role: 'Building & Road Condition Scoring',
    status: 'Simulated Active',
    progress: 86,
    currentTask: 'Classifying preliminary structural impact & uncertainty flags'
  },
  {
    id: 'AGT-GEO',
    name: 'Geospatial Intelligence Agent',
    role: 'GPS-Free Reference & Facility Proximity',
    status: 'Simulated Active',
    progress: 78,
    currentTask: 'Aligning flood polygons with Chennai–Tiruvallur GIS road layers'
  },
  {
    id: 'AGT-RSK',
    name: 'Risk Prioritisation Agent',
    role: 'Urgency Ranking & Population Exposure',
    status: 'Simulated Active',
    progress: 81,
    currentTask: 'Ranking high-priority flood zones using metric & exposure factors'
  },
  {
    id: 'AGT-RSP',
    name: 'Emergency Response Planning Agent',
    role: 'Decision-Support Resource Allocation',
    status: 'Simulated Standby',
    progress: 64,
    currentTask: 'Awaiting mandatory human coordinator approval'
  }
];

export const DEMO_ALERTS = [
  {
    id: 'ALT-01',
    severity: 'Severe',
    title: 'DEMO: Rising Water Levels in Velachery Basin (Chennai)',
    detail: 'Simulated UAV sweep flagged 5 arterial road segments (approx. 3.4 km) as potentially impassable.',
    timestamp: '09:44 IST'
  },
  {
    id: 'ALT-02',
    severity: 'Severe',
    title: 'DEMO: Adyar Estuary Priority Zone Flagged',
    detail: 'Simulated exposure model estimates 18,200 residents across 140 ha surrounding grid.',
    timestamp: '09:41 IST'
  },
  {
    id: 'ALT-03',
    severity: 'Amber',
    title: 'DEMO: Cloud Occlusion Over Pulicat Lagoon Edge (Tiruvallur)',
    detail: 'Optical satellite pass partially obscured over TN-TRV-08; SAR & low-altitude drone queued.',
    timestamp: '09:28 IST'
  },
  {
    id: 'ALT-04',
    severity: 'Info',
    title: 'DEMO: Guindy Staging Hub Clear for Access',
    detail: 'Simulated route check shows dry access corridors (2.8 km) to nearest hospital staging point.',
    timestamp: '09:20 IST'
  }
];

export const DEMO_RECENT_ACTIVITY = [
  {
    id: 'ACT-01',
    module: 'Image Intelligence (Demo)',
    message: 'Processed 12 simulated UAV frames for Velachery Lake Basin (TN-CHN-01).',
    time: '09:46 IST'
  },
  {
    id: 'ACT-02',
    module: 'Damage Assessment (Demo)',
    message: 'Marked 2 Chennai sectors as Severe Damage (preliminary simulated classification).',
    time: '09:42 IST'
  },
  {
    id: 'ACT-03',
    module: 'Geospatial Reasoning (Demo)',
    message: 'Aligned 21 flagged road segments across 4 Tamil Nadu districts without GPS.',
    time: '09:36 IST'
  },
  {
    id: 'ACT-04',
    module: 'Response Planning (Demo)',
    message: 'Prepared draft boat & 108 ambulance allocation pending human commander approval.',
    time: '09:30 IST'
  }
];

export const DEMO_DETECTION_RECORDS = [
  {
    id: 'DET-101',
    zoneCode: 'TN-CHN-01',
    location: 'Velachery Lake Basin, Chennai',
    sensor: 'UAV RGB (Simulated)',
    objectsSummary: '142 Buildings · 64 Vehicles · 89 People',
    areaHa: 185,
    coordinateQuality: 'Verified Corridor Grid (Demo)',
    timestampIst: '09:42 IST',
    status: 'Preliminary AI (Demo)'
  },
  {
    id: 'DET-102',
    zoneCode: 'TN-CHN-02',
    location: 'Adyar River Estuary, Chennai',
    sensor: 'SAR + Optical (Simulated)',
    objectsSummary: '118 Buildings · 41 Vehicles · 74 People',
    areaHa: 140,
    coordinateQuality: 'Georeferenced Orthophoto (Demo)',
    timestampIst: '09:45 IST',
    status: 'Preliminary AI (Demo)'
  },
  {
    id: 'DET-103',
    zoneCode: 'TN-CGP-03',
    location: 'Mudichur Outer Ring, Chengalpattu',
    sensor: 'UAV Recon (Simulated)',
    objectsSummary: '96 Buildings · 37 Vehicles · 53 People',
    areaHa: 165,
    coordinateQuality: 'District Boundary Match (Demo)',
    timestampIst: '09:38 IST',
    status: 'Requires Field Verification'
  },
  {
    id: 'DET-104',
    zoneCode: 'TN-TRV-08',
    location: 'Pulicat Southern Lagoon, Tiruvallur',
    sensor: 'Optical EO (Cloud Occluded)',
    objectsSummary: '21 Buildings · 6 Vehicles · 9 People',
    areaHa: 245,
    coordinateQuality: 'Approximate Area Only',
    timestampIst: '09:15 IST',
    status: 'Unknown / Cloud Occluded'
  }
];

export const DEMO_TIMELINE = [
  {
    id: 'TL-01',
    time: '06:40 IST',
    stage: 'Scenario Initialised (Demo)',
    description: 'Fictional urban flood drill started for Chennai–Tiruvallur–Chengalpattu–Kanchipuram.',
    status: 'completed'
  },
  {
    id: 'TL-02',
    time: '07:20 IST',
    stage: 'EO & UAV Ingestion (Demo)',
    description: 'Sample optical, SAR-style, and drone imagery batches queued without GPS.',
    status: 'completed'
  },
  {
    id: 'TL-03',
    time: '08:15 IST',
    stage: 'Object Detection (Demo)',
    description: 'Simulated CV records logged for buildings, vehicles, people, and roads.',
    status: 'completed'
  },
  {
    id: 'TL-04',
    time: '09:05 IST',
    stage: 'GPS-Free Georeferencing (Demo)',
    description: 'Zones aligned to Indian administrative GIS layers with confidence tags.',
    status: 'active'
  },
  {
    id: 'TL-05',
    time: '09:45 IST',
    stage: 'Human-in-the-Loop Review (Demo)',
    description: 'Awaiting Phase 2+ interactive India GIS map and commander approval workflow.',
    status: 'pending'
  }
];

export const SYSTEM_MODULES = [
  {
    id: 'dashboard',
    pageNumber: 'Page 2',
    name: 'Command Center Dashboard',
    path: '/dashboard',
    phase: 'Phase 1 (Active)',
    available: true,
    description: 'India-wide & Chennai corridor telemetry, severity charts, alerts, and IST timeline.'
  },
  {
    id: 'map',
    pageNumber: 'Page 3',
    name: 'India Disaster Monitoring Map',
    path: '/map',
    phase: 'Phase 2 (Active)',
    available: true,
    description: 'Interactive React Leaflet + OpenStreetMap GIS with Indian state/district boundaries & layers.'
  },
  {
    id: 'imagery',
    pageNumber: 'Page 4',
    name: 'Satellite & Drone Analysis',
    path: '/imagery',
    phase: 'Phase 4 (Active)',
    available: true,
    description: 'GPS-free satellite/UAV image & video upload, bounding boxes, and YOLO/OpenCV pipeline UI.'
  },
  {
    id: 'damage',
    pageNumber: 'Page 5',
    name: 'Damage Assessment',
    path: '/damage',
    phase: 'Phase 4 (Active)',
    available: true,
    description: 'Building/road/infrastructure grading distinguishing AI, Demo, and Human-verified records.'
  },
  {
    id: 'agents',
    pageNumber: 'Page 6',
    name: 'AI Agent Control Room',
    path: '/agents',
    phase: 'Phase 5 (Active)',
    available: true,
    description: '5-agent decision workflow prepared for LangGraph orchestration with uncertainty tracking.'
  },
  {
    id: 'rescue',
    pageNumber: 'Page 7',
    name: 'Emergency Rescue Planning',
    path: '/rescue',
    phase: 'Phase 5 (Active)',
    available: true,
    description: 'Decision-support staging, hospitals/shelters, routes, and mandatory human approval.'
  },
  {
    id: 'reports',
    pageNumber: 'Page 8',
    name: 'Reports & Data Export',
    path: '/reports',
    phase: 'Phase 6 (Active)',
    available: true,
    description: 'Searchable IST incident & detection records with real CSV and GeoJSON exports.'
  }
];
