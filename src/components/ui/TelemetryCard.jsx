import React from 'react';

const ACCENT_MAP = {
  cyan: 'text-[#43C7D9] bg-[#43C7D9]/10 border-[#43C7D9]/30',
  teal: 'text-[#20B99A] bg-[#20B99A]/10 border-[#20B99A]/30',
  red: 'text-[#E84B4B] bg-[#E84B4B]/10 border-[#E84B4B]/30',
  amber: 'text-[#F2B84B] bg-[#F2B84B]/10 border-[#F2B84B]/30'
};

export default function TelemetryCard({
  label,
  value,
  sublabel,
  icon: Icon,
  accent = 'cyan',
  demoTag = 'DEMO DATA'
}) {
  const accentStyle = ACCENT_MAP[accent] || ACCENT_MAP.cyan;

  return (
    <div className="astra-panel astra-panel-hover rounded-xl p-4 flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-slate-300 leading-snug">{label}</span>
        {Icon && (
          <div className={`rounded-lg border p-2 shrink-0 ${accentStyle}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
        )}
      </div>

      <div>
        <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
          {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] text-slate-400 truncate">{sublabel}</span>
          <span className="shrink-0 rounded bg-[#101827]/90 border border-slate-700/80 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#F2B84B]">
            {demoTag}
          </span>
        </div>
      </div>
    </div>
  );
}
