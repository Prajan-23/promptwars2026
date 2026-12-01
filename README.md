# ASTRAVOX — India Edition

**Agentic AI-Powered Disaster Assessment and Emergency Response System**  
*Predict the Risk. Protect the Future.* | *Intelligence Above. Impact Below.*

> **Important Disclaimer:** ASTRAVOX — India Edition is an independent student technology project inspired by India's Earth observation and disaster management ecosystem. It does **not** claim official affiliation, partnership, or endorsement from ISRO, NRSC, Bhuvan, IMD, NDRF, or any government body. All bundled scenarios, coordinates, detections, and resource counts are clearly labelled **DEMO DATA** for development and competition presentation.

---

## Key Capabilities

- **100% GPS-Free Location Identification:** No mobile GPS or live user-location tracking. Uses georeferenced imagery notes, image-to-map alignment, Indian administrative boundaries, and honest coordinate-quality / approximate-area flags.
- **India-Specific Geographic Focus:**
  - **Primary Corridor:** *Tamil Nadu — Chennai Flood Intelligence Corridor* (Chennai, Tiruvallur, Chengalpattu, Kanchipuram).
  - **Secondary Hazard Profiles:** Kerala, Uttarakhand, Himachal Pradesh, Odisha, Assam, Gujarat, Maharashtra, Jammu & Kashmir, and Rajasthan.
  - **Conventions:** Indian Standard Time (`IST`), metric units (`km`, `m`, `ha`), and Indian number formatting (`en-IN`).
- **8 Interactive Frontend Pages (React + Vite):**
  1. `/` — **Landing Page** with India-centered 3D Earth (`Three.js` + `React Three Fiber`), EO & GPS-free architecture overview.
  2. `/dashboard` — **Command Center Dashboard** with 12 KPIs, severity & resource charts (`Recharts`), IST timeline, and FastAPI status badge.
  3. `/map` — **India Disaster Monitoring Map** (`React Leaflet` + `Leaflet` + OpenStreetMap + modular GeoJSON layers).
  4. `/imagery` — **Satellite & Drone Image Analysis** (drag-and-drop image/video preview, metadata extraction, synthetic bounding-box demo + PNG export, zero fabricated detections on custom uploads).
  5. `/damage` — **Damage Assessment** (6-tier severity grading, AI vs. Demo vs. Human-verified vs. Unknown tracking, interactive verification controls).
  6. `/agents` — **5-Agent Control Room** (deterministic LangGraph-ready workflow visualization, error/retry test controls, traceable history).
  7. `/rescue` — **Emergency Rescue Planning** (simulated Indian resource pool, hospitals/shelters/roads, mandatory Human-in-the-Loop approval gate).
  8. `/reports` — **Reports & Data Export** (searchable/filtered views with real dynamic **CSV** and **GeoJSON** downloads from active app state).
- **Python FastAPI Backend Scaffold (`backend/`):**
  - Endpoints: `/api/health`, `/api/incidents`, `/api/boundaries/sample`, `/api/attribution`, `/api/vision/inspect`, and `/api/agents/simulate`.

---

## Running Locally (Windows PowerShell)

### 1. Frontend (React + Vite)

```powershell
cd C:\Users\praja\OneDrive\Desktop\hackathon
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

### 2. Backend (Python 3.11+ & FastAPI)

```powershell
cd C:\Users\praja\OneDrive\Desktop\hackathon\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
pytest
uvicorn app.main:app --reload --port 8000
```

API docs will be available at `http://127.0.0.1:8000/docs`.
