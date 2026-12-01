"""LangGraph-ready 5-agent workflow state schema and deterministic runner.

Prepared for future LangGraph StateGraph integration without fabricating live LLM reasoning.
"""

from typing import Any, Dict, List, Optional, TypedDict

from app.utils.time_utils import get_current_ist_timestamp


class AstraVoxAgentState(TypedDict):
    scenario_id: str
    gps_required: bool
    imagery_summary: str
    damage_summary: str
    geospatial_summary: str
    risk_ranking: List[str]
    response_draft: str
    uncertainty_notes: List[str]
    human_approved: bool
    approved_by: Optional[str]
    timestamp_ist: str


def run_deterministic_agent_workflow(
    scenario_id: str = "TN-CHENNAI-DEMO",
    human_approved: bool = False,
    approved_by: Optional[str] = None,
) -> Dict[str, Any]:
    """Run a deterministic, inspectable simulation of the 5-agent LangGraph pipeline."""
    now_ist = get_current_ist_timestamp()
    state: AstraVoxAgentState = {
        "scenario_id": scenario_id,
        "gps_required": False,
        "imagery_summary": "Processed synthetic Tamil Nadu frames (142 buildings, 64 vehicles, 89 people; 1 cloud-occluded sector).",
        "damage_summary": "2 Severe/Critical preliminary zones, 2 Moderate, 1 Clear, 1 Requires field verification.",
        "geospatial_summary": "Aligned 1,190 ha across Chennai, Tiruvallur, Chengalpattu & Kanchipuram using GPS-free GIS layers.",
        "risk_ranking": [
            "1. Velachery Lake Basin (TN-CHN-01)",
            "2. Adyar River Estuary (TN-CHN-02)",
            "3. Mudichur Outer Ring (TN-CGP-03)",
            "4. Ennore Port Corridor (TN-TRV-04)",
        ],
        "response_draft": "Draft allocation prepared: 8 rescue squads, 6 boats, 10 ambulances, 95 medical kits (simulated).",
        "uncertainty_notes": [
            "Pulicat northern edge (TN-TRV-08) optical pass 72% cloud-covered; SAR verification pending.",
            "Bridge structural integrity in TN-CHN-02 requires field engineering check.",
        ],
        "human_approved": human_approved,
        "approved_by": approved_by,
        "timestamp_ist": now_ist,
    }
    return {
        "mode": "deterministic_simulation_langgraph_ready",
        "is_live_llm": False,
        "state": state,
    }
