// Shared demonstration datasets and schemas for Page 4 (Imagery Analysis) & Page 5 (Damage Assessment).
// Clearly distinguishes Demonstration samples from live YOLO/OpenCV model outputs and Human-verified records.

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/tiff'
];

export const ALLOWED_VIDEO_TYPES = [
  'video/mp4',
  'video/webm',
  'video/quicktime'
];

// Built-in synthetic demonstration imagery presets (no fabricated real satellite photos)
export const DEMO_IMAGERY_SAMPLES = [
  {
    id: 'IMG-DEMO-01',
    title: 'Velachery Basin — Urban Flood UAV Pass (Simulated)',
    captureMode: 'Drone UAV RGB',
    state: 'Tamil Nadu',
    district: 'Chennai',
    zoneCode: 'TN-CHN-01',
    providerAttribution: 'ASTRAVOX Synthetic UAV Demo Frame (Not Real Satellite Imagery)',
    acquisitionIst: '2026-12-01 09:32 IST',
    resolutionLabel: '0.15 m/px (Simulated UAV)',
    dimensions: { width: 960, height: 540 },
    gpsTagPresent: false,
    georeferenceNote: 'Image-to-map landmark alignment (Velachery Lake bund & main road)',
    isDemoOutput: true,
    sceneType: 'flood-urban',
    detections: [
      { id: 'D-1', label: 'building', confidence: 0.91, bbox: [0.09, 0.16, 0.22, 0.24], note: 'Demo bbox' },
      { id: 'D-2', label: 'building', confidence: 0.88, bbox: [0.64, 0.14, 0.24, 0.25], note: 'Demo bbox' },
      { id: 'D-3', label: 'vehicle', confidence: 0.84, bbox: [0.41, 0.56, 0.12, 0.11], note: 'Demo bbox' },
      { id: 'D-4', label: 'flooded_road', confidence: 0.89, bbox: [0.22, 0.48, 0.58, 0.18], note: 'Demo bbox' },
      { id: 'D-5', label: 'person', confidence: 0.76, bbox: [0.33, 0.38, 0.05, 0.11], note: 'Demo bbox' }
    ]
  },
  {
    id: 'IMG-DEMO-02',
    title: 'Adyar Estuary — SAR Backscatter Flood Extent (Simulated)',
    captureMode: 'SAR Flood Pass',
    state: 'Tamil Nadu',
    district: 'Chennai',
    zoneCode: 'TN-CHN-02',
    providerAttribution: 'ASTRAVOX Synthetic SAR Demo Layer (Inspired by EO Flood Mapping)',
    acquisitionIst: '2026-12-01 09:40 IST',
    resolutionLabel: '10 m/px (Simulated C-Band SAR)',
    dimensions: { width: 960, height: 540 },
    gpsTagPresent: false,
    georeferenceNote: 'Georeferenced estuary mask aligned to Chennai coastal boundary',
    isDemoOutput: true,
    sceneType: 'sar-estuary',
    detections: [
      { id: 'D-6', label: 'water_extent', confidence: 0.93, bbox: [0.15, 0.34, 0.7, 0.38], note: 'Demo bbox' },
      { id: 'D-7', label: 'bridge_approach', confidence: 0.81, bbox: [0.44, 0.28, 0.16, 0.18], note: 'Demo bbox' },
      { id: 'D-8', label: 'building', confidence: 0.79, bbox: [0.1, 0.12, 0.18, 0.16], note: 'Demo bbox' }
    ]
  },
  {
    id: 'IMG-DEMO-03',
    title: 'Wayanad Slope — Landslide Corridor Watch (Simulated)',
    captureMode: 'Satellite Optical',
    state: 'Kerala',
    district: 'Wayanad (Demo Profile)',
    zoneCode: 'KL-WYN-01',
    providerAttribution: 'ASTRAVOX Synthetic Optical Demo Frame (Not Real Satellite Imagery)',
    acquisitionIst: '2026-12-01 08:45 IST',
    resolutionLabel: '2.5 m/px (Simulated EO Optical)',
    dimensions: { width: 960, height: 540 },
    gpsTagPresent: false,
    georeferenceNote: 'District terrain boundary alignment (no GPS metadata)',
    isDemoOutput: true,
    sceneType: 'landslide-slope',
    detections: [
      { id: 'D-9', label: 'landslide_scar', confidence: 0.87, bbox: [0.28, 0.18, 0.36, 0.48], note: 'Demo bbox' },
      { id: 'D-10', label: 'blocked_road', confidence: 0.82, bbox: [0.22, 0.66, 0.54, 0.14], note: 'Demo bbox' },
      { id: 'D-11', label: 'building', confidence: 0.74, bbox: [0.7, 0.52, 0.14, 0.16], note: 'Demo bbox' }
    ]
  }
];

export const DAMAGE_SEVERITY_LEVELS = [
  'No visible damage',
  'Low',
  'Moderate',
  'Severe',
  'Critical',
  'Requires field verification'
];

export const ASSESSMENT_SOURCE_TYPES = [
  'Demonstration assessment',
  'AI-generated assessment',
  'Human-verified assessment',
  'Unknown / unclassified observations'
];

export const INITIAL_DAMAGE_ASSESSMENTS = [
  {
    id: 'DMG-001',
    zoneCode: 'TN-CHN-01',
    locationName: 'Velachery Lake Basin Residential Block',
    state: 'Tamil Nadu',
    district: 'Chennai',
    impactCategory: 'Building & Flood Impact',
    disasterType: 'Urban Flooding',
    severity: 'Severe',
    assessmentSource: 'Demonstration assessment',
    confidenceNote: 'Sample Demo Score: 0.88 (Requires field confirmation)',
    areaHectares: 185,
    affectedStructures: 142,
    affectedRoadKm: 3.4,
    detectedIst: '2026-12-01 09:42 IST',
    evidenceSampleId: 'IMG-DEMO-01',
    geographicReference: 'Image-to-map landmark alignment (no GPS)',
    uncertaintyNote: 'Standing water depth (~1.9 m) estimated visually; interior building damage unknown.',
    history: [
      { timeIst: '09:32 IST', event: 'Synthetic UAV demo frame ingested (no GPS)' },
      { timeIst: '09:42 IST', event: 'Preliminary flood & building impact logged (Demo)' }
    ]
  },
  {
    id: 'DMG-002',
    zoneCode: 'TN-CHN-02',
    locationName: 'Adyar River Estuary & Bridge Approach',
    state: 'Tamil Nadu',
    district: 'Chennai',
    impactCategory: 'Road & Infrastructure Damage',
    disasterType: 'Coastal Disasters',
    severity: 'Critical',
    assessmentSource: 'AI-generated assessment',
    confidenceNote: 'Simulated Pipeline Flag (0.85) — Unconfirmed by Ground Team',
    areaHectares: 140,
    affectedStructures: 118,
    affectedRoadKm: 2.6,
    detectedIst: '2026-12-01 09:45 IST',
    evidenceSampleId: 'IMG-DEMO-02',
    geographicReference: 'Georeferenced estuary orthophoto (no GPS)',
    uncertaintyNote: 'Bridge abutment scour cannot be confirmed from top-down imagery alone.',
    history: [
      { timeIst: '09:40 IST', event: 'Simulated SAR flood mask generated' },
      { timeIst: '09:45 IST', event: 'AI-generated preliminary Critical flag queued for human review' }
    ]
  },
  {
    id: 'DMG-003',
    zoneCode: 'TN-CGP-03',
    locationName: 'Mudichur – Tambaram Outer Feeder Roads',
    state: 'Tamil Nadu',
    district: 'Chengalpattu',
    impactCategory: 'Road Damage',
    disasterType: 'Heavy-Rainfall Incidents',
    severity: 'Moderate',
    assessmentSource: 'Demonstration assessment',
    confidenceNote: 'Sample Demo Score: 0.81',
    areaHectares: 165,
    affectedStructures: 96,
    affectedRoadKm: 4.2,
    detectedIst: '2026-12-01 09:38 IST',
    evidenceSampleId: 'IMG-DEMO-01',
    geographicReference: 'District GIS boundary alignment (no GPS)',
    uncertaintyNote: 'Surface asphalt condition obscured beneath 1.3 m floodwater.',
    history: [
      { timeIst: '09:38 IST', event: 'Road segment pooling logged in demo corridor' }
    ]
  },
  {
    id: 'DMG-004',
    zoneCode: 'TN-CHN-07',
    locationName: 'Guindy Elevated Relief Staging Hub',
    state: 'Tamil Nadu',
    district: 'Chennai',
    impactCategory: 'Infrastructure Readiness',
    disasterType: 'Infrastructure Damage',
    severity: 'No visible damage',
    assessmentSource: 'Human-verified assessment',
    confidenceNote: 'Verified Clear in Simulated Ground Drill',
    areaHectares: 60,
    affectedStructures: 0,
    affectedRoadKm: 0,
    detectedIst: '2026-12-01 09:47 IST',
    evidenceSampleId: 'IMG-DEMO-01',
    geographicReference: 'Administrative GIS boundary alignment (no GPS)',
    uncertaintyNote: 'Dry elevated staging corridor confirmed accessible in demo drill.',
    history: [
      { timeIst: '09:30 IST', event: 'UAV staging sweep completed' },
      { timeIst: '09:47 IST', event: 'Human coordinator verified clear for relief staging (Demo)' }
    ]
  },
  {
    id: 'DMG-005',
    zoneCode: 'TN-TRV-08',
    locationName: 'Pulicat Southern Lagoon Coastal Edge',
    state: 'Tamil Nadu',
    district: 'Tiruvallur',
    impactCategory: 'Coastal Flood Impact',
    disasterType: 'Coastal Disasters',
    severity: 'Requires field verification',
    assessmentSource: 'Unknown / unclassified observations',
    confidenceNote: 'Cloud Occlusion — Classification Withheld',
    areaHectares: 245,
    affectedStructures: 21,
    affectedRoadKm: 1.5,
    detectedIst: '2026-12-01 09:15 IST',
    evidenceSampleId: 'IMG-DEMO-02',
    geographicReference: 'Approximate regional footprint only (no GPS)',
    uncertaintyNote: 'Optical pass 72% cloud-covered; SAR & ground verification required.',
    history: [
      { timeIst: '09:15 IST', event: 'Cloud occlusion flagged — marked Unknown / Requires field verification' }
    ]
  },
  {
    id: 'DMG-006',
    zoneCode: 'KL-WYN-01',
    locationName: 'Wayanad Western Ghats Approach Road',
    state: 'Kerala',
    district: 'Wayanad (Demo Profile)',
    impactCategory: 'Landslide Impact',
    disasterType: 'Landslides',
    severity: 'Severe',
    assessmentSource: 'Demonstration assessment',
    confidenceNote: 'Sample Demo Profile (Slope Hazard)',
    areaHectares: 310,
    affectedStructures: 34,
    affectedRoadKm: 5.1,
    detectedIst: '2026-12-01 08:50 IST',
    evidenceSampleId: 'IMG-DEMO-03',
    geographicReference: 'District terrain boundary match (no GPS)',
    uncertaintyNote: 'Debris depth & secondary slip risk require geotechnical inspection.',
    history: [
      { timeIst: '08:50 IST', event: 'Secondary state landslide demo profile loaded' }
    ]
  },
  {
    id: 'DMG-007',
    zoneCode: 'OD-PUR-01',
    locationName: 'Puri – Kendrapara Coastal Shelter Belt',
    state: 'Odisha',
    district: 'Puri (Demo Profile)',
    impactCategory: 'Cyclone-Related Impact',
    disasterType: 'Cyclones',
    severity: 'Low',
    assessmentSource: 'Demonstration assessment',
    confidenceNote: 'Sample Demo Profile (Pre-landfall / Wind Watch)',
    areaHectares: 540,
    affectedStructures: 12,
    affectedRoadKm: 1.8,
    detectedIst: '2026-12-01 08:10 IST',
    evidenceSampleId: 'IMG-DEMO-02',
    geographicReference: 'Coastal district polygon match (no GPS)',
    uncertaintyNote: 'Roof-sheet uplift & power-line sag require post-squall UAV check.',
    history: [
      { timeIst: '08:10 IST', event: 'Odisha cyclone demo profile initialized' }
    ]
  }
];
