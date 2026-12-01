import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Layers, ShieldAlert } from 'lucide-react';

export default function ModulePlaceholder({ pageNumber, title, description, plannedFeatures }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="astra-panel rounded-2xl p-6 sm:p-8 border border-[#43C7D9]/25">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-3 py-1 font-mono text-xs text-[#43C7D9]">
            <Layers className="h-3.5 w-3.5" />
            {pageNumber} · SCHEDULED FOR PHASE 2
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2B84B]/40 bg-[#F2B84B]/10 px-3 py-1 font-mono text-[11px] text-[#F2B84B]">
            <ShieldAlert className="h-3.5 w-3.5" />
            PHASE 1 FOUNDATION ACTIVE
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">{title}</h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">{description}</p>

        <div className="mt-6 rounded-xl bg-[#101827]/80 border border-slate-700/70 p-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#20B99A] mb-3">
            Planned Module Scope (Phase 2)
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 text-sm text-slate-300">
            {plannedFeatures.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#43C7D9] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-[#43C7D9] px-4 py-2.5 text-sm font-semibold text-[#101827] hover:bg-[#5cd4e4] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Command Center Dashboard
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-[#43C7D9]/60 hover:text-white transition-colors"
          >
            Return to Landing Page
          </Link>
        </div>
      </div>
    </div>
  );
}
