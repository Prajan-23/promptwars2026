"""Service layer reading bundled demonstration datasets without external fabrication."""

import json
from typing import Any, Dict, List, Optional

from app.core.config import DATASETS_DIR
from app.schemas.disaster import AttributionSource, DisasterIncident


def load_demo_incidents(
    state: Optional[str] = None,
    district: Optional[str] = None,
    disaster_type: Optional[str] = None,
) -> List[DisasterIncident]:
    """Load fictional Indian demo incidents from datasets/demo/india_demo_incidents.json."""
    dataset_path = DATASETS_DIR / "demo" / "india_demo_incidents.json"
    with dataset_path.open("r", encoding="utf-8") as file:
        payload = json.load(file)

    records = [DisasterIncident(**item) for item in payload.get("incidents", [])]

    if state:
        records = [r for r in records if r.state.lower() == state.lower()]
    if district:
        records = [r for r in records if district.lower() in r.district.lower()]
    if disaster_type:
        records = [r for r in records if r.disaster_type.lower() == disaster_type.lower()]

    return records


def load_sample_corridor_geojson() -> Dict[str, Any]:
    """Load simplified sample Tamil Nadu corridor GeoJSON boundaries."""
    geojson_path = DATASETS_DIR / "boundaries" / "indiaCorridorSample.geojson"
    with geojson_path.open("r", encoding="utf-8") as file:
        return json.load(file)


def get_attribution_sources() -> List[AttributionSource]:
    """Return honest Earth observation attribution & non-affiliation statements."""
    return [
        AttributionSource(
            id="EO-ISRO-BHUVAN",
            provider="ISRO / NRSC — Bhuvan Geoportal",
            role="Indian Earth Observation & Thematic GIS Layers",
            access_rule="Publicly accessible portals only when verified; no restricted access claimed.",
            status="Architectural Reference (Not Live Connected)",
        ),
        AttributionSource(
            id="EO-DMSP",
            provider="ISRO Disaster Management Support Programme (DMSP)",
            role="Flood, Cyclone, Landslide & Fire Context",
            access_rule="Independent student inspiration; official outputs are never fabricated.",
            status="Workflow Inspiration (Demo Data)",
        ),
        AttributionSource(
            id="EO-SAR",
            provider="Public Synthetic Aperture Radar (SAR) Datasets",
            role="All-Weather Flood Extent Delineation",
            access_rule="Requires acquisition metadata & permission check before live use.",
            status="Prepared for Integration",
        ),
    ]
