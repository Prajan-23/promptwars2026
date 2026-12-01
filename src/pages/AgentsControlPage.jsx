import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  PlayCircle,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import { useAstraVoxData } from '../context/AstraVoxDataContext';

export default function AgentsControlPage() {
  const {
    workflowNodes,
    agentDetails,
    workflowHistory,
    activePipelineStage,
    humanApproval,
    rerunDeterministicWorkflow,
    simulateAgentRetry,
    triggerSimulatedAgentError
  } = useAstraVoxData();

  const [selectedAgentId, setSelectedAgentId] = useState(agentDetails[0]?.id || 'AGT-IMG');

  const selectedAgent =
    agentDetails.find((a) => a.id === selectedAgentId) || agentDetails[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-3 py-1 font-mono text-[11px] text-[#43C7D9] mb-2">
            <Bot className="h-3.5 w-3.5" />
            PAGE 6 · AI AGENT CONTROL ROOM · LANGGRAPH-READY ARCHITECTURE
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            5-Agent Disaster Intelligence Control Room
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Deterministic simulated workflow prepared for LangGraph orchestration with traceable state, error/retry handling, and mandatory human approval.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-[#F2B84B]/40 bg-[#F2B84B]/10 px-3 py-1.5 font-mono text-xs text-[#fde68a]">
            Deterministic Simulation (Not Live LLM)
          </span>
          <button
            type="button"
            onClick={rerunDeterministicWorkflow}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43C7D9] px-3.5 py-1.5 text-xs font-semibold text-[#101827] hover:bg-[#5ed3e3] transition-colors"
          >
            <PlayCircle className="h-3.5 w-3.5" />
            Re-run Simulation
          </button>
        </div>
      </div>

      {/* Animated Pipeline Communication Flow */}
      <section className="astra-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-white">
            Shared State Communication Pipeline
          </h2>
          <span className="font-mono text-[11px] text-[#20B99A]">
            Human Gate: {humanApproval.status}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {workflowNodes.map((node, index) => {
            const isCompleted = index < activePipelineStage;
            const isCurrent = index === activePipelineStage;
            const agentMatch = agentDetails.find((a) => a.id === node.id);
            const hasError = Boolean(agentMatch?.errorState);

            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (agentMatch) setSelectedAgentId(agentMatch.id);
                  }}
                  className={`rounded-xl border px-3 py-2 text-left transition-all ${
                    hasError
                      ? 'border-[#E84B4B] bg-[#E84B4B]/15 text-[#fca5a5]'
                      : selectedAgentId === node.id
                      ? 'border-[#43C7D9] bg-[#43C7D9]/20 text-white ring-2 ring-[#43C7D9]/30'
                      : isCompleted
                      ? 'border-[#20B99A]/45 bg-[#20B99A]/10 text-[#6ee7b7]'
                      : isCurrent
                      ? 'border-[#F2B84B] bg-[#F2B84B]/15 text-[#fde68a]'
                      : 'border-slate-700 bg-[#101827]/75 text-slate-400'
                  }`}
                >
                  <div className="font-mono text-[9px] uppercase opacity-80">{node.type}</div>
                  <div className="text-xs font-semibold whitespace-nowrap">{node.label}</div>
                </button>
                {index < workflowNodes.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* 5 Agent Cards + Selected Inspector */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-2.5">
          {agentDetails.map((agent) => {
            const selected = agent.id === selectedAgent?.id;
            const hasErr = Boolean(agent.errorState);
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => setSelectedAgentId(agent.id)}
                className={`w-full text-left astra-panel rounded-xl p-4 transition-colors ${
                  selected
                    ? 'border-[#43C7D9] bg-[#43C7D9]/10'
                    : 'hover:border-[#43C7D9]/45'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#43C7D9]">
                    AGENT {agent.stepNumber} · {agent.id}
                  </span>
                  <StatusBadge
                    label={agent.status}
                    tone={
                      hasErr
                        ? 'Severe'
                        : agent.status.includes('Approved')
                        ? 'Safe'
                        : agent.status.includes('Human') || agent.status.includes('Revision')
                        ? 'Amber'
                        : 'Info'
                    }
                  />
                </div>
                <div className="mt-1 font-display text-sm font-bold text-white">{agent.name}</div>
                <div className="mt-0.5 text-xs text-slate-300">{agent.role}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Agent Deep Inspector */}
        {selectedAgent && (
          <div className="lg:col-span-7 astra-panel rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] text-[#43C7D9]">
                  STAGE {selectedAgent.stepNumber} · {selectedAgent.stage}
                </div>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  {selectedAgent.name}
                </h2>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Retries: {selectedAgent.retries}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="rounded-xl bg-[#101827]/85 border border-slate-700/75 p-3.5 space-y-1">
                <div className="font-mono text-[10px] uppercase text-[#43C7D9]">Input</div>
                <p className="text-slate-200 leading-relaxed">{selectedAgent.inputSummary}</p>
              </div>

              <div className="rounded-xl bg-[#101827]/85 border border-slate-700/75 p-3.5 space-y-1">
                <div className="font-mono text-[10px] uppercase text-[#20B99A]">
                  Structured Output (Simulated)
                </div>
                <p className="text-slate-200 leading-relaxed">{selectedAgent.outputSummary}</p>
              </div>

              <div className="rounded-xl bg-[#101827]/85 border border-slate-700/75 p-3.5 space-y-1">
                <div className="font-mono text-[10px] uppercase text-[#F2B84B]">
                  Recommendation & Uncertainty / Limitations
                </div>
                <p className="text-white font-medium">{selectedAgent.recommendation}</p>
                <p className="text-slate-400 leading-relaxed pt-1">
                  Limitation: {selectedAgent.limitations}
                </p>
              </div>

              {selectedAgent.errorState && (
                <div className="rounded-xl border border-[#E84B4B]/50 bg-[#E84B4B]/15 p-3.5 flex items-start gap-2 text-[#fca5a5]">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Simulated Error State</div>
                    <div>{selectedAgent.errorState}</div>
                  </div>
                </div>
              )}

              {/* Error & Retry Test Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => triggerSimulatedAgentError(selectedAgent.id)}
                    className="rounded-lg border border-[#E84B4B]/40 bg-[#E84B4B]/10 px-3 py-1.5 text-xs text-[#fca5a5] hover:bg-[#E84B4B]/20"
                  >
                    Test Error Handling
                  </button>
                  <button
                    type="button"
                    onClick={() => simulateAgentRetry(selectedAgent.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#43C7D9]/40 bg-[#101827] px-3 py-1.5 text-xs text-[#43C7D9] hover:bg-[#43C7D9]/15"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Agent Step
                  </button>
                </div>

                <Link
                  to="/rescue"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#20B99A] px-3.5 py-1.5 text-xs font-semibold text-[#101827] hover:bg-[#34d3b3]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Proceed to Human Review (Page 7)
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Workflow Trace History */}
      <section className="astra-panel rounded-2xl p-5 space-y-3">
        <h2 className="font-display text-base font-semibold text-white">
          Traceable Workflow Execution History
        </h2>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {workflowHistory.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[#101827]/80 border border-slate-700/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#43C7D9] shrink-0" />
                <span className="font-semibold text-white">{item.node}:</span>
                <span className="text-slate-300">{item.message}</span>
              </div>
              <span className="font-mono text-[10px] text-slate-400">{item.timeIst}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
