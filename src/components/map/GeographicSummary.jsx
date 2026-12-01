import React from 'react';
import { Compass, Crosshair, Database, ShieldAlert } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';

export default function GeographicSummary({
  selectedIncident,
  filteredCount,
  totalCount,
  attribution
}) {
  return (
    <div className="astra-panel rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#43C7D9]" />
          <h2 className="font-display text-base font-semibold text-white">
            Geographic Information & Dataset Attribution
          </h2>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Showing {filteredCount} / {totalCount} Indian Demo Records
        </span>
      </div>

      {selectedIncident ? (
        <div className="rounded-xl bg-[#101827]/85 border border-slate-700/80 p-4 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="font-mono text-[11px] text-[#43C7D9]">
                {selectedIncident.id} · {selectedIncident.disasterType} · {selectedIncident.timestamp}
              </div>
              <h3 className="font-display text-base font-bold text-white mt-0.5">
                {selectedIncident.name}
              </h3>
            </div>
            <StatusBadge
              label={selectedIncident.severity}
              tone={selectedIncident.severity}
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg bg-[#162235] p-2.5 border border-slate-700/60">
              <div className="text-[10px] text-slate-400">State & District</div>
              <div className="font-semibold text-white mt-0.5">
                {selectedIncident.district}, {selectedIncident.state}
              </div>
            </div>
            <div className="rounded-lg bg-[#162235] p-2.5 border border-slate-700/60">
              <div className="text-[10px] text-slate-400">Area & Priority</div>
              <div className="font-semibold text-[#43C7D9] mt-0.5">
                {selectedIncident.areaHectares} ha · {selectedIncident.inspectionPriority} Priority
              </div>
            </div>
            <div className="rounded-lg bg-[#162235] p-2.5 border border-slate-700/60">
              <div className="text-[10px] text-slate-400">Sample Coordinate</div>
              <div className="font-mono text-[11px] text-slate-200 mt-0.5 flex items-center gap-1">
                <Crosshair className="h-3 w-3 text-[#20B99A]" />
                {selectedIncident.lat.toFixed(4)}° N, {selectedIncident.lng.toFixed(4)}° E
              </div>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
            <div className="rounded-lg bg-[#162235]/70 p-2.5 border border-slate-700/50">
              <span className="text-slate-400">GPS-Free Geo Ref:</span>{' '}
              <span className="text-slate-200">{selectedIncident.geographicReference}</span>
            </div>
            <div className="rounded-lg bg-[#162235]/70 p-2.5 border border-slate-700/50">
              <span className="text-slate-400">Coordinate Quality:</span>{' '}
              <span className="text-[#F2B84B]">{selectedIncident.coordinateQuality}</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 border-l-2 border-[#43C7D9]/50 pl-2.5">
            {selectedIncident.summary}
          </p>
        </div>
      ) : (
        <div className="rounded-xl bg-[#101827]/70 border border-slate-700/70 p-4 text-xs text-slate-400">
          Click any incident marker on the map to inspect its GPS-free geospatial metadata.
        </div>
      )}

      {/* Dataset Attribution & Demo/Live Distinction */}
      <div className="rounded-xl bg-[#101827]/75 border border-slate-700/70 p-3.5 space-y-1.5 text-[11px] text-slate-300">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-[#20B99A]">
          <Database className="h-3.5 w-3.5" />
          Dataset Attribution & Coordinate Integrity
        </div>
        <div>
          <span className="text-slate-400">Basemap:</span> {attribution.basemap}
        </div>
        <div>
          <span className="text-slate-400">Boundaries:</span> {attribution.boundaries}
        </div>
        <div>
          <span className="text-slate-400">EO Context:</span> {attribution.eoContext}
        </div>
        <div className="flex items-center gap-1.5 text-[#F2B84B] pt-1">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
          <span>{attribution.coordinateNotice}</span>
        </div>
      </div>
    </div>
  );
}
