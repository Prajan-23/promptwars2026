import React from 'react';
import { Popup } from 'react-leaflet';

const SEVERITY_BADGE = {
  Severe: 'bg-[#E84B4B]/20 text-[#fca5a5] border-[#E84B4B]/40',
  Moderate: 'bg-[#F2B84B]/20 text-[#fde68a] border-[#F2B84B]/40',
  Minor: 'bg-[#43C7D9]/20 text-[#a5f3fc] border-[#43C7D9]/40',
  Unknown: 'bg-slate-600/30 text-slate-200 border-slate-500/40'
};

export default function IncidentPopup({ incident }) {
  const badgeClass = SEVERITY_BADGE[incident.severity] || SEVERITY_BADGE.Unknown;

  return (
    <Popup
      maxWidth={290}
      autoPan={true}
      autoPanPaddingTopLeft={[20, 56]}
      autoPanPaddingBottomRight={[20, 24]}
    >
      <div className="space-y-2 text-xs text-slate-100">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold text-[#43C7D9]">
            {incident.id} · {incident.disasterType}
          </span>
          <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${badgeClass}`}>
            {incident.severity}
          </span>
        </div>

        <div className="font-display text-sm font-bold text-white leading-snug">
          {incident.name}
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          <div>
            <span className="text-slate-400">State:</span>{' '}
            <span className="text-slate-100">{incident.state}</span>
          </div>
          <div>
            <span className="text-slate-400">District:</span>{' '}
            <span className="text-slate-100">{incident.district}</span>
          </div>
          <div>
            <span className="text-slate-400">Area:</span>{' '}
            <span className="text-slate-100">{incident.areaHectares} ha</span>
          </div>
          <div>
            <span className="text-slate-400">Priority:</span>{' '}
            <span className="text-[#43C7D9]">{incident.inspectionPriority}</span>
          </div>
        </div>

        <div className="rounded bg-[#101827] border border-slate-700/80 p-2 space-y-1 text-[10px]">
          <div>
            <span className="text-slate-400">Source:</span>{' '}
            <span className="text-slate-200">{incident.source}</span>
          </div>
          <div>
            <span className="text-slate-400">Geo Ref:</span>{' '}
            <span className="text-slate-200">{incident.geographicReference}</span>
          </div>
          <div>
            <span className="text-slate-400">Quality:</span>{' '}
            <span className="text-[#F2B84B]">{incident.coordinateQuality}</span>
          </div>
          <div>
            <span className="text-slate-400">Time:</span>{' '}
            <span className="font-mono text-slate-200">{incident.timestamp}</span>
          </div>
        </div>

        <p className="text-[11px] text-slate-300 leading-relaxed">{incident.summary}</p>

        <div className="font-mono text-[9px] uppercase tracking-wider text-[#F2B84B]">
          {incident.isDemo ? 'DEMO DATA · SAMPLE TEST COORDINATES' : 'VERIFIED RECORD'}
        </div>
      </div>
    </Popup>
  );
}
