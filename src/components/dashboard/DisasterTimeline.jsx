import React from 'react';
import { Clock } from 'lucide-react';
import { useAstraVoxData } from '../../context/AstraVoxDataContext';

const STATUS_DOT = {
  completed: 'bg-[#20B99A] border-[#20B99A]/40',
  active: 'bg-[#43C7D9] border-[#43C7D9]/50 animate-pulse',
  pending: 'bg-slate-600 border-slate-500/40'
};

export default function DisasterTimeline() {
  const { timeline } = useAstraVoxData();

  return (
    <div className="astra-panel rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#43C7D9]" />
          <h2 className="font-display text-lg font-semibold text-white">
            Disaster Response Timeline
          </h2>
        </div>
        <span className="rounded bg-[#101827] border border-slate-700 px-2 py-0.5 font-mono text-[10px] text-[#F2B84B]">
          DEMO SCENARIO
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        {timeline.map((step) => (
          <div
            key={step.id}
            className="rounded-xl bg-[#101827]/80 border border-slate-700/75 p-3.5 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#43C7D9]">{step.time}</span>
              <span
                className={`h-2.5 w-2.5 rounded-full border-2 ${
                  STATUS_DOT[step.status] || STATUS_DOT.pending
                }`}
              />
            </div>
            <h3 className="text-xs font-semibold text-white">{step.stage}</h3>
            <p className="text-[11px] text-slate-300 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
