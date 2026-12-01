import React from 'react';
import { Info } from 'lucide-react';

const LEGEND_ITEMS = [
  { label: 'Severe Incident', color: '#E84B4B' },
  { label: 'Moderate Incident', color: '#F2B84B' },
  { label: 'Minor Incident', color: '#43C7D9' },
  { label: 'Unknown / Cloud Occluded', color: '#94A3B8' },
  { label: 'Flood Extent Polygon', color: '#38BDF8' },
  { label: 'Hospital (Demo)', color: '#10B981' },
  { label: 'Shelter (Demo)', color: '#A855F7' },
  { label: 'Rescue Staging (Sim)', color: '#43C7D9' }
];

export default function MapLegend() {
  return (
    <div className="astra-panel rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-[#20B99A]" />
          <h2 className="font-display text-sm font-semibold text-white">Map Legend & Units</h2>
        </div>
        <span className="font-mono text-[10px] text-slate-400">METRIC (km / ha)</span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
        {LEGEND_ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0 border border-white/30"
              style={{ backgroundColor: item.color }}
            />
            <span className="truncate">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="rounded-lg bg-[#101827]/80 border border-slate-700/70 px-2.5 py-1.5 text-[10px] text-slate-400">
        Scale bar shown in bottom-left of map (metric km/m). Road colors: Red = Impassable, Amber = Caution, Teal = Accessible (simulated).
      </div>
    </div>
  );
}
