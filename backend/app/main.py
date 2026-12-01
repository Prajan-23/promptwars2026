"""ASTRAVOX — India Edition FastAPI entry point."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router as api_router
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description=(
        "Independent student disaster intelligence backend scaffold for India-focused "
        "Earth observation, GPS-free geospatial workflows, and agentic decision support."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


@app.get("/")
def root() -> dict:
    """Root welcome endpoint."""
    return {
        "project": "ASTRAVOX — India Edition",
        "demo_mode": settings.demo_mode,
        "docs_url": "/docs",
        "health_url": "/api/health",
        "disclaimer": settings.disclaimer,
    }
