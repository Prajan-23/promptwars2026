import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  BRAND_INFO,
  DEMO_AFFECTED_LOCATIONS,
  DEMO_AI_AGENTS,
  DEMO_ALERTS,
  DEMO_DETECTION_RECORDS,
  DEMO_INCIDENTS,
  DEMO_RECENT_ACTIVITY,
  DEMO_RESOURCES,
  DEMO_SECONDARY_ZONES,
  DEMO_TIMELINE,
  DISASTER_TYPES,
  GPS_FREE_METHODS,
  INDIAN_EO_ECOSYSTEM,
  PRIMARY_CORRIDOR_INFO,
  SYSTEM_MODULES
} from '../data/demoScenarioData';
import {
  DEMO_IMAGERY_SAMPLES,
  INITIAL_DAMAGE_ASSESSMENTS
} from '../data/visionDamageData';
import {
  INITIAL_AGENT_DETAILS,
  INITIAL_RESCUE_ALLOCATIONS,
  INITIAL_WORKFLOW_HISTORY,
  SIMULATED_FACILITIES,
  SIMULATED_SUPPLY_POOL,
  WORKFLOW_PIPELINE_NODES
} from '../data/agentsRescueData';

const AstraVoxDataContext = createContext(null);

const DAMAGE_ORDER = [
  'Severe Damage',
  'Moderate Damage',
  'Minor Damage',
  'No Visible Damage',
  'Unknown'
];

export function formatIndianNumber(value) {
  if (typeof value !== 'number') return value;
  return value.toLocaleString('en-IN');
}

function getCurrentIstShort() {
  return (
    new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata'
    }) + ' IST'
  );
}

export function AstraVoxDataProvider({ children }) {
  const [selectedLocationId, setSelectedLocationId] = useState(DEMO_AFFECTED_LOCATIONS[0].id);
  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState('All');
  const [damageAssessments, setDamageAssessments] = useState(INITIAL_DAMAGE_ASSESSMENTS);
  const [imageryHistory, setImageryHistory] = useState([]);

  // Phase 5: 5-Agent Control Room + Rescue Planning Human-in-the-Loop state
  const [agentDetails, setAgentDetails] = useState(INITIAL_AGENT_DETAILS);
  const [workflowHistory, setWorkflowHistory] = useState(INITIAL_WORKFLOW_HISTORY);
  const [activePipelineStage, setActivePipelineStage] = useState(6); // Paused at Human Review Gate
  const [rescueAllocations, setRescueAllocations] = useState(INITIAL_RESCUE_ALLOCATIONS);
  const [humanApproval, setHumanApproval] = useState({
    status: 'Pending Human Review',
    reviewerName: '',
    notes: '',
    updatedAtIst: null
  });

  const updateAssessmentVerification = useCallback((assessmentId, newSource, newSeverity) => {
    const timeLabel = getCurrentIstShort();
    setDamageAssessments((prev) =>
      prev.map((item) => {
        if (item.id !== assessmentId) return item;
        const resolvedSeverity = newSeverity || item.severity;
        return {
          ...item,
          assessmentSource: newSource,
          severity: resolvedSeverity,
          history: [
            ...item.history,
            {
              timeIst: timeLabel,
              event: `Status updated to "${newSource}" (${resolvedSeverity})`
            }
          ]
        };
      })
    );
  }, []);

  const addImageryAnalysisRecord = useCallback((record) => {
    setImageryHistory((prev) => [record, ...prev].slice(0, 12));
  }, []);

  const rerunDeterministicWorkflow = useCallback(() => {
    const timeLabel = getCurrentIstShort();
    setAgentDetails(INITIAL_AGENT_DETAILS);
    setActivePipelineStage(6);
    setHumanApproval({
      status: 'Pending Human Review',
      reviewerName: '',
      notes: '',
      updatedAtIst: null
    });
    setWorkflowHistory((prev) => [
      {
        id: `WF-${Date.now().toString().slice(-4)}`,
        timeIst: timeLabel,
        node: 'LangGraph-Ready Runner (Simulated)',
        message: 'Re-executed deterministic 5-agent pipeline; paused at Human Review Gate.',
        tone: 'Info'
      },
      ...prev
    ]);
  }, []);

  const simulateAgentRetry = useCallback((agentId) => {
    const timeLabel = getCurrentIstShort();
    setAgentDetails((prev) =>
      prev.map((agt) =>
        agt.id === agentId
          ? {
              ...agt,
              retries: agt.retries + 1,
              errorState: null,
              status: agt.id === 'AGT-RSP' ? 'Awaiting Human Review' : 'Completed (Simulated)'
            }
          : agt
      )
    );
    setWorkflowHistory((prev) => [
      {
        id: `WF-${Date.now().toString().slice(-4)}`,
        timeIst: timeLabel,
        node: agentId,
        message: `Retry executed cleanly in deterministic simulation mode.`,
        tone: 'Info'
      },
      ...prev
    ]);
  }, []);

  const triggerSimulatedAgentError = useCallback((agentId) => {
    const timeLabel = getCurrentIstShort();
    setAgentDetails((prev) =>
      prev.map((agt) =>
        agt.id === agentId
          ? {
              ...agt,
              status: 'Simulated Warning / Retry Recommended',
              errorState: 'Simulated EO feed timeout or partial cloud occlusion detected.'
            }
          : agt
      )
    );
    setWorkflowHistory((prev) => [
      {
        id: `WF-${Date.now().toString().slice(-4)}`,
        timeIst: timeLabel,
        node: agentId,
        message: `Simulated error injected for retry-handling test.`,
        tone: 'Severe'
      },
      ...prev
    ]);
  }, []);

  const updateAllocationField = useCallback((planId, field, value) => {
    const safeVal = Math.max(0, Number(value) || 0);
    setRescueAllocations((prev) =>
      prev.map((plan) => (plan.id === planId ? { ...plan, [field]: safeVal } : plan))
    );
    setHumanApproval((prev) =>
      prev.status === 'Approved (Simulation)'
        ? { ...prev, status: 'Pending Re-Approval (Modified)' }
        : prev
    );
  }, []);

  const submitHumanApproval = useCallback((decisionStatus, reviewerName, notes) => {
    const timeLabel = getCurrentIstShort();
    const cleanReviewer = reviewerName?.trim() || 'Duty Coordinator (Demo)';
    setHumanApproval({
      status: decisionStatus,
      reviewerName: cleanReviewer,
      notes: notes?.trim() || 'Reviewed simulated allocations and limitations.',
      updatedAtIst: timeLabel
    });

    const approved = decisionStatus === 'Approved (Simulation)';
    setActivePipelineStage(approved ? 8 : 6);
    setAgentDetails((prev) =>
      prev.map((agt) =>
        agt.id === 'AGT-RSP'
          ? {
              ...agt,
              status: approved ? 'Human Approved (Demo Report Ready)' : 'Revision Requested by Human'
            }
          : agt
      )
    );
    setWorkflowHistory((prev) => [
      {
        id: `WF-${Date.now().toString().slice(-4)}`,
        timeIst: timeLabel,
        node: 'Human Review Gate',
        message: `${decisionStatus} by ${cleanReviewer}.`,
        tone: approved ? 'Safe' : 'Amber'
      },
      ...prev
    ]);
  }, []);

  const value = useMemo(() => {
    const locations = DEMO_AFFECTED_LOCATIONS;
    const incidents = DEMO_INCIDENTS;
    const resources = DEMO_RESOURCES;
    const aiAgents = DEMO_AI_AGENTS;

    const filteredLocations =
      selectedDistrictFilter === 'All'
        ? locations
        : locations.filter((loc) => loc.district === selectedDistrictFilter);

    const rescueTeams = resources.find((r) => r.id === 'RES-TEAMS')?.available ?? 0;
    const ambulances = resources.find((r) => r.id === 'RES-AMBULANCES')?.available ?? 0;
    const rescueBoats = resources.find((r) => r.id === 'RES-BOATS')?.available ?? 0;

    // Derive all 12 dashboard metrics directly from the single shared dataset
    const metrics = {
      activeIncidents: incidents.filter((item) => item.active).length,
      affectedLocations: locations.length,
      estimatedPopulation: locations.reduce((sum, loc) => sum + loc.estimatedPopulation, 0),
      detectedBuildings: locations.reduce((sum, loc) => sum + loc.detectedBuildings, 0),
      detectedVehicles: locations.reduce((sum, loc) => sum + loc.detectedVehicles, 0),
      detectedPeople: locations.reduce((sum, loc) => sum + loc.detectedPeople, 0),
      roadsFlagged: locations.reduce((sum, loc) => sum + loc.roadsFlagged, 0),
      highPriorityZones: locations.filter((loc) => loc.priority === 'High').length,
      availableRescueTeams: rescueTeams,
      availableAmbulances: ambulances,
      availableRescueBoats: rescueBoats,
      activeAiAgents: aiAgents.filter((agent) => agent.status.includes('Active')).length,
      totalAreaHectares: locations.reduce((sum, loc) => sum + (loc.areaHectares || 0), 0),
      monitoredStatesCount: new Set([
        PRIMARY_CORRIDOR_INFO.state,
        ...DEMO_SECONDARY_ZONES.map((z) => z.state)
      ]).size
    };

    const damageDistribution = DAMAGE_ORDER.map((category) => ({
      category,
      count: locations.filter((loc) => loc.damageCategory === category).length
    }));

    const selectedLocation =
      locations.find((loc) => loc.id === selectedLocationId) || locations[0];

    return {
      brand: BRAND_INFO,
      isDemoMode: true,
      primaryCorridor: PRIMARY_CORRIDOR_INFO,
      disasterTypes: DISASTER_TYPES,
      eoEcosystem: INDIAN_EO_ECOSYSTEM,
      gpsFreeMethods: GPS_FREE_METHODS,
      incidents,
      locations,
      filteredLocations,
      secondaryZones: DEMO_SECONDARY_ZONES,
      detectionRecords: DEMO_DETECTION_RECORDS,
      imagerySamples: DEMO_IMAGERY_SAMPLES,
      imageryHistory,
      addImageryAnalysisRecord,
      damageAssessments,
      updateAssessmentVerification,
      workflowNodes: WORKFLOW_PIPELINE_NODES,
      agentDetails,
      workflowHistory,
      activePipelineStage,
      rerunDeterministicWorkflow,
      simulateAgentRetry,
      triggerSimulatedAgentError,
      supplyPool: SIMULATED_SUPPLY_POOL,
      facilities: SIMULATED_FACILITIES,
      rescueAllocations,
      updateAllocationField,
      humanApproval,
      submitHumanApproval,
      resources,
      aiAgents,
      alerts: DEMO_ALERTS,
      recentActivity: DEMO_RECENT_ACTIVITY,
      timeline: DEMO_TIMELINE,
      modules: SYSTEM_MODULES,
      metrics,
      damageDistribution,
      selectedLocation,
      setSelectedLocationId,
      selectedDistrictFilter,
      setSelectedDistrictFilter,
      formatIndianNumber
    };
  }, [
    selectedLocationId,
    selectedDistrictFilter,
    damageAssessments,
    imageryHistory,
    agentDetails,
    workflowHistory,
    activePipelineStage,
    rescueAllocations,
    humanApproval,
    updateAssessmentVerification,
    addImageryAnalysisRecord,
    rerunDeterministicWorkflow,
    simulateAgentRetry,
    triggerSimulatedAgentError,
    updateAllocationField,
    submitHumanApproval
  ]);

  return (
    <AstraVoxDataContext.Provider value={value}>
      {children}
    </AstraVoxDataContext.Provider>
  );
}

export function useAstraVoxData() {
  const ctx = useContext(AstraVoxDataContext);
  if (!ctx) {
    throw new Error('useAstraVoxData must be used inside AstraVoxDataProvider');
  }
  return ctx;
}
