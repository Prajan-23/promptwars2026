"""REST API endpoints for ASTRAVOX — India Edition."""

from typing import Optional
from fastapi import APIRouter, File, HTTPException, Query, UploadFile

from app.core.config import settings
from app.schemas.disaster import AttributionResponse, HealthResponse, IncidentsResponse
from app.services.demo_data_service import (
    get_attribution_sources,
    load_demo_incidents,
    load_sample_corridor_geojson,
)
from app.utils.time_utils import get_current_ist_timestamp
from app.vision.pipeline import inspect_uploaded_media
from app.agents.workflow import run_deterministic_agent_workflow

router = APIRouter(prefix="/api", tags=["astravox-india"])


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    """Return API status, IST timestamp, and GPS-free demo mode metadata."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        timestamp_ist=get_current_ist_timestamp(),
        demo_mode=settings.demo_mode,
        gps_dependency=False,
        disclaimer=settings.disclaimer,
    )


@router.get("/incidents", response_model=IncidentsResponse)
def list_demo_incidents(
    state: Optional[str] = Query(default=None, description="Filter by Indian state name"),
    district: Optional[str] = Query(default=None, description="Filter by Indian district"),
    disaster_type: Optional[str] = Query(default=None, description="Filter by disaster category"),
) -> IncidentsResponse:
    """Return fictional Indian demonstration incidents (no GPS required)."""
    items = load_demo_incidents(state=state, district=district, disaster_type=disaster_type)
    return IncidentsResponse(count=len(items), is_demo=True, gps_free=True, items=items)


@router.get("/boundaries/sample")
def get_sample_boundaries() -> dict:
    """Serve simplified Tamil Nadu corridor GeoJSON boundaries for UI development."""
    return load_sample_corridor_geojson()


@router.get("/attribution", response_model=AttributionResponse)
def get_eo_attribution() -> AttributionResponse:
    """Return honest Earth observation source attribution and non-affiliation notice."""
    return AttributionResponse(
        project="ASTRAVOX — India Edition",
        disclaimer=settings.disclaimer,
        sources=get_attribution_sources(),
    )


@router.post("/vision/inspect")
async def inspect_imagery_upload(file: UploadFile = File(...)) -> dict:
    """Validate uploaded satellite/drone imagery or video and report honest CV readiness."""
    content = await file.read()
    result = inspect_uploaded_media(
        filename=file.filename or "unnamed",
        content_type=file.content_type or "application/octet-stream",
        size_bytes=len(content),
    )
    if not result["accepted"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/agents/simulate")
def simulate_agent_pipeline(
    scenario_id: str = "TN-CHENNAI-DEMO",
    human_approved: bool = False,
    approved_by: Optional[str] = None,
) -> dict:
    """Run deterministic 5-agent workflow state simulation (LangGraph-ready)."""
    return run_deterministic_agent_workflow(
        scenario_id=scenario_id,
        human_approved=human_approved,
        approved_by=approved_by,
    )
