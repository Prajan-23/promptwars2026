"""Basic endpoint verification tests for ASTRAVOX — India Edition."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["demo_mode"] is True
    assert data["gps_dependency"] is False
    assert "IST" in data["timestamp_ist"]


def test_incidents_endpoint_and_state_filter():
    response = client.get("/api/incidents?state=Tamil%20Nadu")
    assert response.status_code == 200
    data = response.json()
    assert data["is_demo"] is True
    assert data["gps_free"] is True
    assert data["count"] >= 1
    assert all(item["state"] == "Tamil Nadu" for item in data["items"])


def test_attribution_endpoint():
    response = client.get("/api/attribution")
    assert response.status_code == 200
    data = response.json()
    assert "sources" in data
    assert len(data["sources"]) >= 3


def test_vision_inspect_rejects_unsupported_extension():
    response = client.post(
        "/api/vision/inspect",
        files={"file": ("notes.txt", b"hello", "text/plain")},
    )
    assert response.status_code == 400


def test_vision_inspect_accepts_png_without_gps():
    response = client.post(
        "/api/vision/inspect",
        files={"file": ("uav_frame.png", b"\x89PNG\r\n\x1a\n", "image/png")},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["accepted"] is True
    assert data["gps_required"] is False
    assert data["detections"] == []


def test_agent_simulation_endpoint():
    response = client.post("/api/agents/simulate?scenario_id=TN-CHENNAI-DEMO")
    assert response.status_code == 200
    data = response.json()
    assert data["is_live_llm"] is False
    assert data["state"]["gps_required"] is False
    assert len(data["state"]["risk_ranking"]) == 4
