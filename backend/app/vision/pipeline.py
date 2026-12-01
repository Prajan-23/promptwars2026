"""Prepared YOLO / OpenCV computer-vision pipeline module for ASTRAVOX — India Edition.

Currently handles safe file validation, metadata inspection without GPS dependency,
and returns honest status when live YOLO/PyTorch weights are not attached.
"""

from pathlib import Path
from typing import Dict, Any

from app.utils.time_utils import get_current_ist_timestamp

SUPPORTED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}
SUPPORTED_VIDEO_EXTENSIONS = {".mp4", ".webm", ".mov"}


def check_cv_dependencies() -> Dict[str, bool]:
    """Check whether OpenCV / PyTorch / Ultralytics YOLO are installed in the Python env."""
    availability = {"opencv": False, "torch": False, "yolo": False}
    try:
        import cv2  # noqa: F401
        availability["opencv"] = True
    except ImportError:
        pass
    try:
        import torch  # noqa: F401
        availability["torch"] = True
    except ImportError:
        pass
    try:
        import ultralytics  # noqa: F401
        availability["yolo"] = True
    except ImportError:
        pass
    return availability


def inspect_uploaded_media(filename: str, content_type: str, size_bytes: int) -> Dict[str, Any]:
    """Validate uploaded satellite/drone imagery without requiring GPS metadata."""
    ext = Path(filename or "").suffix.lower()
    is_image = ext in SUPPORTED_IMAGE_EXTENSIONS
    is_video = ext in SUPPORTED_VIDEO_EXTENSIONS

    if not (is_image or is_video):
        return {
            "accepted": False,
            "error": f"Unsupported file format '{ext or 'unknown'}'. Allowed: JPG, PNG, WEBP, TIFF, MP4, WEBM, MOV.",
            "gps_required": False,
        }

    deps = check_cv_dependencies()
    live_model_ready = deps["opencv"] and deps["yolo"]

    return {
        "accepted": True,
        "filename": filename,
        "media_kind": "image" if is_image else "video",
        "content_type": content_type,
        "size_bytes": size_bytes,
        "processed_at_ist": get_current_ist_timestamp(),
        "gps_required": False,
        "gps_metadata_status": "Not required (GPS-free georeferencing workflow)",
        "live_model_ready": live_model_ready,
        "installed_cv_packages": deps,
        "detections": [],
        "model_notice": (
            "Live YOLO/OpenCV inference ready."
            if live_model_ready
            else "YOLO/OpenCV packages are not installed in this scaffold yet; returning honest empty detections without fabrication."
        ),
    }
