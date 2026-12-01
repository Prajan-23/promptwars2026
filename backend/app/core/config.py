"""Core configuration settings for ASTRAVOX — India Edition backend."""

from dataclasses import dataclass, field
from pathlib import Path
from typing import List


BASE_DIR = Path(__file__).resolve().parents[2]
DATASETS_DIR = BASE_DIR / "datasets"


@dataclass
class Settings:
    app_name: str = "ASTRAVOX — India Edition API"
    app_version: str = "0.1.0"
    demo_mode: bool = True
    disclaimer: str = (
        "Independent student technology project. All bundled records are simulated DEMO DATA. "
        "No official ISRO, NRSC, Bhuvan, or government affiliation is claimed."
    )
    cors_origins: List[str] = field(
        default_factory=lambda: [
            "http://localhost:5173",
            "http://127.0.0.1:5173",
        ]
    )


settings = Settings()
