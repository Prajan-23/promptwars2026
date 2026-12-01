// Deterministic 5-agent workflow definitions and simulated Indian rescue planning data.
// Clearly labelled SIMULATED / DEMO DATA — LangGraph-ready state schema, no autonomous dispatch.

export const WORKFLOW_PIPELINE_NODES = [
  { id: 'UPLOAD', label: 'Image Upload', type: 'input' },
  { id: 'AGT-IMG', label: '1. Image Intelligence', type: 'agent' },
  { id: 'AGT-DMG', label: '2. Damage Assessment', type: 'agent' },
  { id: 'AGT-GEO', label: '3. Geospatial Intel', type: 'agent' },
  { id: 'AGT-RSK', label: '4. Risk Prioritisation', type: 'agent' },
  { id: 'AGT-RSP', label: '5. Response Planning', type: 'agent' },
  { id: 'HUMAN', label: 'Human Review Gate', type: 'checkpoint' },
  { id: 'REPORT', label: 'Report Generation', type: 'output' }
];

export const INITIAL_AGENT_DETAILS = [
  {
    id: 'AGT-IMG',
    stepNumber: 1,
    name: 'Image Intelligence Agent',
    shortName: 'Image Intel',
    role: 'Analyse uploaded imagery, detect supported objects, and flag image quality issues',
    stage: 'Perception & CV Ingestion',
    status: 'Completed (Simulated)',
    inputSummary: '3 synthetic Tamil Nadu/Kerala frames + uploaded media queue (GPS-free)',
    outputSummary:
      'Structured detection payload: 142 buildings, 64 vehicles, 89 people in TN-CHN-01; cloud occlusion flagged in TN-TRV-08.',
    limitations: 'Optical frames over Pulicat lagoon (TN-TRV-08) show 72% cloud occlusion.',
    errorState: null,
    retries: 0,
    recommendation: 'Queue SAR / low-altitude UAV pass for cloud-obscured northern lagoon zone.'
  },
  {
    id: 'AGT-DMG',
    stepNumber: 2,
    name: 'Damage Assessment Agent',
    shortName: 'Damage Grading',
    role: 'Organise damage indicators, categorise severity, and highlight uncertainty',
    stage: 'Structural & Flood Impact Analysis',
    status: 'Completed (Simulated)',
    inputSummary: 'Structured object detections + road pooling indicators',
    outputSummary:
      'Classified 2 Severe/Critical zones (Velachery & Adyar Estuary), 2 Moderate, 1 No visible damage, 1 Requires field verification.',
    limitations: 'Interior structural integrity and bridge pier scour cannot be verified from aerial RGB alone.',
    errorState: null,
    retries: 0,
    recommendation: 'Require ground verification before treating Critical estuary bridge flag as confirmed.'
  },
  {
    id: 'AGT-GEO',
    stepNumber: 3,
    name: 'Geospatial Intelligence Agent',
    shortName: 'Geospatial Intel',
    role: 'Associate GPS-free detections with verified Indian GIS layers & facilities',
    stage: 'GPS-Free Spatial Alignment',
    status: 'Completed (Simulated)',
    inputSummary: 'Chennai–Tiruvallur–Chengalpattu–Kanchipuram GeoJSON + road/hospital layers',
    outputSummary:
      'Aligned 1,190 ha across 4 Tamil Nadu districts without GPS; identified GST Road (6.2 km) as clear staging access.',
    limitations: 'Pulicat sector (TN-TRV-08) remains marked "Approximate Area Only" until SAR alignment.',
    errorState: null,
    retries: 0,
    recommendation: 'Route staging convoys via Guindy Hub (TN-CHN-07) along accessible GST corridor.'
  },
  {
    id: 'AGT-RSK',
    stepNumber: 4,
    name: 'Risk Prioritisation Agent',
    shortName: 'Risk Ranking',
    role: 'Rank assessment priorities and explain exposure factors without unsupported claims',
    stage: 'Multi-Factor Priority Scoring',
    status: 'Completed (Simulated)',
    inputSummary: 'Affected population estimates, water depth estimates, road blockage counts',
    outputSummary:
      'Ranked #1 Velachery Lake Basin (24,800 est. pop, 1.9 m est. water), #2 Adyar Estuary (18,200 est. pop, 2.2 m est. water).',
    limitations: 'Population figures are coarse census-grid estimates, not real-time headcounts.',
    errorState: null,
    retries: 0,
    recommendation: 'Focus preliminary boat & 108 ambulance staging on Velachery and Mudichur sectors.'
  },
  {
    id: 'AGT-RSP',
    stepNumber: 5,
    name: 'Emergency Response Planning Agent',
    shortName: 'Response Planner',
    role: 'Prepare decision-support resource plans gated by mandatory human approval',
    stage: 'Decision-Support Drafting',
    status: 'Awaiting Human Review',
    inputSummary: 'Prioritised Tamil Nadu sectors + simulated SDRF/108/boat/medical/food pools',
    outputSummary:
      'Drafted allocation across 4 priority sectors using 6 boats, 8 rescue squads, 10 ambulances, and 95 medical kits (simulated).',
    limitations: 'Advisory draft only. Does not execute real dispatch or override field commanders.',
    errorState: null,
    retries: 0,
    recommendation: 'Present draft plan on Page 7 for mandatory human coordinator sign-off.'
  }
];

export const INITIAL_WORKFLOW_HISTORY = [
  {
    id: 'WF-01',
    timeIst: '09:32 IST',
    node: 'Image Intelligence Agent',
    message: 'Processed synthetic Tamil Nadu corridor frames (GPS-free) with cloud flag on TN-TRV-08.',
    tone: 'Info'
  },
  {
    id: 'WF-02',
    timeIst: '09:36 IST',
    node: 'Damage Assessment Agent',
    message: 'Assigned preliminary 6-tier severity categories and logged uncertainty notes.',
    tone: 'Info'
  },
  {
    id: 'WF-03',
    timeIst: '09:40 IST',
    node: 'Geospatial Intelligence Agent',
    message: 'Aligned zones to Chennai–Tiruvallur–Chengalpattu–Kanchipuram GIS road & hospital layers.',
    tone: 'Info'
  },
  {
    id: 'WF-04',
    timeIst: '09:43 IST',
    node: 'Risk Prioritisation Agent',
    message: 'Ranked Velachery Basin (#1) and Adyar Estuary (#2) for human inspection.',
    tone: 'Moderate'
  },
  {
    id: 'WF-05',
    timeIst: '09:46 IST',
    node: 'Emergency Response Planning Agent',
    message: 'Draft response plan ready; paused at mandatory Human Review Gate.',
    tone: 'Amber'
  }
];

export const SIMULATED_SUPPLY_POOL = {
  rescueTeams: { label: 'Rescue Teams (SDRF/NDRF Sim)', available: 14, unit: 'Squads' },
  ambulances: { label: '108 Medical Ambulances (Sim)', available: 22, unit: 'Vehicles' },
  rescueBoats: { label: 'Inflatable Rescue Boats (Sim)', available: 11, unit: 'Vessels' },
  medicalKits: { label: 'Trauma & Medical Kits (Sim)', available: 185, unit: 'Packs' },
  foodSupplies: { label: 'Emergency Food & Ration Packs (Sim)', available: 4200, unit: 'Packs' },
  drinkingWater: { label: 'Potable Water Supply (Sim)', available: 18000, unit: 'Litres' }
};

export const SIMULATED_FACILITIES = {
  hospitals: [
    {
      id: 'HSP-01',
      name: 'Guindy Trauma & Relief Referral Hospital (Demo)',
      district: 'Chennai',
      distanceKm: 3.1,
      bedsAvailable: 68,
      accessStatus: 'Clear via GST Road (Simulated)'
    },
    {
      id: 'HSP-02',
      name: 'Adyar Coastal Medical Staging Unit (Demo)',
      district: 'Chennai',
      distanceKm: 2.4,
      bedsAvailable: 42,
      accessStatus: 'Partial Waterlogging (Simulated)'
    },
    {
      id: 'HSP-03',
      name: 'Tambaram District General Hospital (Demo)',
      district: 'Chengalpattu',
      distanceKm: 4.8,
      bedsAvailable: 54,
      accessStatus: 'Clear via Bypass (Simulated)'
    }
  ],
  shelters: [
    {
      id: 'SHL-01',
      name: 'Guindy Indoor Relief Shelter (Demo)',
      district: 'Chennai',
      distanceKm: 2.8,
      capacityRemaining: 840,
      status: 'Open & Dry (Simulated)'
    },
    {
      id: 'SHL-02',
      name: 'Chromepet Community Flood Shelter (Demo)',
      district: 'Chengalpattu',
      distanceKm: 4.5,
      capacityRemaining: 620,
      status: 'Open (Simulated)'
    }
  ],
  roads: [
    {
      id: 'RD-CHN-01',
      corridor: 'Velachery Main Road (3.4 km)',
      status: 'Impassable (Simulated)',
      guidance: 'Avoid wheeled ambulances; use inflatable boats via staging perimeter.'
    },
    {
      id: 'RD-CHN-02',
      corridor: 'GST Road — Guindy to Airport (6.2 km)',
      status: 'Accessible (Simulated)',
      guidance: 'Primary dry staging spine connecting Guindy Hub & hospitals.'
    },
    {
      id: 'RD-TRV-01',
      corridor: 'Ennore Port Freight Link (4.1 km)',
      status: 'Caution / Partial (Simulated)',
      guidance: 'High-clearance utility vehicles only until drainage clears.'
    }
  ]
};

export const INITIAL_RESCUE_ALLOCATIONS = [
  {
    id: 'PLN-01',
    rank: 1,
    zoneCode: 'TN-CHN-01',
    areaName: 'Velachery Lake Basin (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    priority: 'High',
    estPopulation: 24800,
    recommendedTeams: 3,
    recommendedBoats: 3,
    recommendedAmbulances: 4,
    recommendedMedicalKits: 40,
    recommendedFoodPacks: 1400,
    nearestHospital: 'Guindy Trauma & Relief Referral Hospital (3.1 km)',
    nearestShelter: 'Guindy Indoor Relief Shelter (2.8 km)',
    recommendedRoute: 'Stage at Guindy Hub -> Approach Velachery northern dry edge via GST Road (no wheeled entry into flooded core).',
    explanation:
      'Highest estimated resident exposure (24,800) with ~1.9 m estimated water depth and 5 impassable arterial road segments.',
    limitation: 'Simulated resource recommendation only; verify water current and overhead power hazards on-site.'
  },
  {
    id: 'PLN-02',
    rank: 2,
    zoneCode: 'TN-CHN-02',
    areaName: 'Adyar River Estuary (Demo)',
    state: 'Tamil Nadu',
    district: 'Chennai',
    priority: 'High',
    estPopulation: 18200,
    recommendedTeams: 2,
    recommendedBoats: 2,
    recommendedAmbulances: 3,
    recommendedMedicalKits: 25,
    recommendedFoodPacks: 950,
    nearestHospital: 'Adyar Coastal Medical Staging Unit (2.4 km)',
    nearestShelter: 'Guindy Indoor Relief Shelter (4.2 km)',
    recommendedRoute: 'Approach via elevated Sardar Patel Rd staging perimeter; deploy swift-water boats near estuary bank.',
    explanation:
      'Second-highest exposure (18,200) with preliminary Critical bridge-approach flag requiring ground verification.',
    limitation: 'Bridge structural safety unconfirmed from imagery; restrict heavy vehicles.'
  },
  {
    id: 'PLN-03',
    rank: 3,
    zoneCode: 'TN-CGP-03',
    areaName: 'Mudichur – Tambaram Outer Ring (Demo)',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    priority: 'High',
    estPopulation: 15600,
    recommendedTeams: 2,
    recommendedBoats: 1,
    recommendedAmbulances: 2,
    recommendedMedicalKits: 20,
    recommendedFoodPacks: 800,
    nearestHospital: 'Tambaram District General Hospital (4.8 km)',
    nearestShelter: 'Chromepet Community Flood Shelter (4.5 km)',
    recommendedRoute: 'Stage ambulances on Tambaram Bypass; shuttle evacuees via high-clearance truck & boat link.',
    explanation:
      'Waterlogged feeder roads (~1.3 m est.) isolating residential pockets along outer ring corridor.',
    limitation: 'Road depth varies across culverts; local SDRF scout check required.'
  },
  {
    id: 'PLN-04',
    rank: 4,
    zoneCode: 'TN-TRV-04',
    areaName: 'Ennore Port Access Corridor (Demo)',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    priority: 'High',
    estPopulation: 9400,
    recommendedTeams: 1,
    recommendedBoats: 0,
    recommendedAmbulances: 1,
    recommendedMedicalKits: 10,
    recommendedFoodPacks: 400,
    nearestHospital: 'Guindy Trauma & Relief Referral Hospital (via NH bypass)',
    nearestShelter: 'Community Cyclone/Flood Shelter (Tiruvallur Grid)',
    recommendedRoute: 'Clear drainage chokepoints along freight link with heavy-pump squad before convoy passage.',
    explanation:
      'Critical freight & ambulance link showing partial waterlogging and stalled commercial vehicles.',
    limitation: 'Does not account for real-time port authority traffic advisories.'
  }
];
