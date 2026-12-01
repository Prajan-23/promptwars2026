import React from 'react';
import { Activity, BellRing, Bot } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import { useAstraVoxData } from '../../context/AstraVoxDataContext';

export default function ActivityAndAlerts() {
  const { alerts, recentActivity, aiAgents } = useAstraVoxData();

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* Emergency Alerts & Notifications */}
      <div className="astra-panel rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BellRing className="h-4 w-4 text-[#E84B4B]" />
            <h2 className="font-display text-base font-semibold text-white">
              Emergency Alerts (Demo)
            </h2>
          </div>
          <span className="font-mono text-[10px] text-[#F2B84B]">SIMULATED</span>
        </div>

        <div className="space-y-2.5">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <StatusBadge label={alert.severity} tone={alert.severity} />
                <span className="font-mono text-[10px] text-slate-400">{alert.timestamp}</span>
              </div>
              <div className="text-xs font-semibold text-white">{alert.title}</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">{alert.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Incident Activity */}
      <div className="astra-panel rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#43C7D9]" />
            <h2 className="font-display text-base font-semibold text-white">
              Recent Incident Activity
            </h2>
          </div>
          <span className="font-mono text-[10px] text-[#F2B84B]">DEMO DATA</span>
        </div>

        <div className="space-y-2.5">
          {recentActivity.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-[#43C7D9]">
                  {item.module}
                </span>
                <span className="font-mono text-[10px] text-slate-400">{item.time}</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{item.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Processing Status */}
      <div className="astra-panel rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-[#20B99A]" />
            <h2 className="font-display text-base font-semibold text-white">
              AI Processing Status
            </h2>
          </div>
          <span className="font-mono text-[10px] text-[#F2B84B]">SIMULATED AGENTS</span>
        </div>

        <div className="space-y-2.5">
          {aiAgents.map((agent) => (
            <div
              key={agent.id}
              className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white">{agent.name}</span>
                <span className="font-mono text-[10px] text-[#20B99A]">{agent.progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#43C7D9] to-[#20B99A]"
                  style={{ width: `${agent.progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="truncate">{agent.currentTask}</span>
                <span className="shrink-0 font-mono text-[9px] text-slate-500">
                  {agent.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
