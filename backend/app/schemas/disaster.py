"""Pydantic v2 response schemas for ASTRAVOX — India Edition."""

from typing import List, Optional
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
    timestamp_ist: str
    demo_mode: bool
    gps_dependency: bool = False
    disclaimer: str


class DisasterIncident(BaseModel):
    id: str
    name: str
    disaster_type: str
    state: str
    district: str
    source: str
    geographic_reference: str
    coordinate_quality: str
    timestamp_ist: str
    severity: str
    inspection_priority: str
    area_hectares: int = Field(ge=0)
    lat: float
    lng: float
    is_demo: bool = True
    summary: str


class IncidentsResponse(BaseModel):
    count: int
    is_demo: bool = True
    gps_free: bool = True
    items: List[DisasterIncident]


class AttributionSource(BaseModel):
    id: str
    provider: str
    role: str
    access_rule: str
    status: str


class AttributionResponse(BaseModel):
    project: str
    disclaimer: str
    sources: List[AttributionSource]
    applied_filters: Optional[dict] = None
