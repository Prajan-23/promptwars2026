import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useAstraVoxData } from '../../context/AstraVoxDataContext';

export default function DemoWarningBanner() {
  const { brand } = useAstraVoxData();

  return (
    <div
      role="status"
      aria-label="Simulated demonstration mode notice"
      className="border-b border-[#F2B84B]/30 bg-[#F2B84B]/10 px-4 py-2 text-center"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 font-mono text-[11px] sm:text-xs font-medium tracking-wide text-[#fde68a]">
        <AlertTriangle className="h-3.5 w-3.5 text-[#F2B84B] shrink-0" aria-hidden="true" />
        <span>{brand.demoNotice}</span>
        <span className="hidden sm:inline text-slate-400">|</span>
        <span className="text-slate-300">
          India Edition · Independent Student Project · GPS-Free Georeferencing · IST
        </span>
      </div>
    </div>
  );
}
