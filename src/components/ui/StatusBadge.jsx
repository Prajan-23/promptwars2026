import React from 'react';

const TONE_MAP = {
  Critical: 'bg-[#E84B4B]/25 text-[#fecaca] border-[#E84B4B]/60',
  Severe: 'bg-[#E84B4B]/15 text-[#fca5a5] border-[#E84B4B]/40',
  High: 'bg-[#E84B4B]/15 text-[#fca5a5] border-[#E84B4B]/40',
  Moderate: 'bg-[#F2B84B]/15 text-[#fde68a] border-[#F2B84B]/40',
  Amber: 'bg-[#F2B84B]/15 text-[#fde68a] border-[#F2B84B]/40',
  Medium: 'bg-[#F2B84B]/15 text-[#fde68a] border-[#F2B84B]/40',
  'Requires field verification': 'bg-[#F2B84B]/20 text-[#fde68a] border-[#F2B84B]/50',
  Minor: 'bg-[#43C7D9]/15 text-[#a5f3fc] border-[#43C7D9]/40',
  Info: 'bg-[#43C7D9]/15 text-[#a5f3fc] border-[#43C7D9]/40',
  Low: 'bg-[#20B99A]/15 text-[#6ee7b7] border-[#20B99A]/40',
  Safe: 'bg-[#20B99A]/15 text-[#6ee7b7] border-[#20B99A]/40',
  'No visible damage': 'bg-[#20B99A]/15 text-[#6ee7b7] border-[#20B99A]/40',
  'Human-verified assessment': 'bg-[#20B99A]/15 text-[#6ee7b7] border-[#20B99A]/40',
  'AI-generated assessment': 'bg-[#43C7D9]/15 text-[#a5f3fc] border-[#43C7D9]/40',
  'Demonstration assessment': 'bg-[#F2B84B]/15 text-[#fde68a] border-[#F2B84B]/40',
  'Unknown / unclassified observations': 'bg-slate-500/20 text-slate-300 border-slate-500/40',
  Unknown: 'bg-slate-500/20 text-slate-300 border-slate-500/40'
};

export default function StatusBadge({ label, tone = 'Info' }) {
  const classes = TONE_MAP[tone] || TONE_MAP.Info;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${classes}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
