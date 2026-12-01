import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Crosshair, MapPin } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import { useAstraVoxData } from '../../context/AstraVoxDataContext';

const PRIORITY_COLORS = {
  High: '#E84B4B',
  Medium: '#F2B84B',
  Low: '#20B99A'
};

export default function OverviewDisasterMap() {
  const {
    filteredLocations,
    selectedLocation,
    setSelectedLocationId,
    selectedDistrictFilter,
    setSelectedDistrictFilter,
    primaryCorridor,
    formatIndianNumber
  } = useAstraVoxData();
  const [priorityFilter, setPriorityFilter] = useState('All');

  const visibleLocations =
    priorityFilter === 'All'
      ? filteredLocations
      : filteredLocations.filter((loc) => loc.priority === priorityFilter);

  return (
    <div className="astra-panel rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#43C7D9]" />
            <h2 className="font-display text-lg font-semibold text-white">
              India Corridor Overview Map — {primaryCorridor.name} (DEMO DATA)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            GPS-free sector preview across Chennai, Tiruvallur, Chengalpattu & Kanchipuram. Full React Leaflet GIS arrives in Phase 2.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by Tamil Nadu district"
            value={selectedDistrictFilter}
            onChange={(e) => setSelectedDistrictFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#101827] px-2.5 py-1 font-mono text-[11px] text-slate-200 focus:border-[#43C7D9] focus:outline-none"
          >
            <option value="All">All 4 Districts</option>
            {primaryCorridor.districts.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'High', 'Medium', 'Low'].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setPriorityFilter(filter)}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  priorityFilter === filter
                    ? 'bg-[#43C7D9] text-[#101827] font-semibold'
                    : 'bg-[#101827]/70 text-slate-300 border border-slate-700 hover:border-[#43C7D9]/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Interactive Tactical Telemetry Viewport */}
        <div className="lg:col-span-7 relative h-72 sm:h-80 rounded-xl border border-[#43C7D9]/25 bg-[#0c1422] overflow-hidden">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full opacity-40"
            aria-hidden="true"
          >
            <defs>
              <pattern id="astraGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="#43C7D9"
                  strokeWidth="0.2"
                  strokeOpacity="0.4"
                />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#astraGrid)" />
            {/* Stylized Coromandel coastline contour for Tamil Nadu demo corridor */}
            <path
              d="M 78 0 C 74 22, 70 40, 66 56 C 62 72, 60 86, 58 100 L 100 100 L 100 0 Z"
              fill="#162235"
              stroke="#43C7D9"
              strokeWidth="0.4"
              strokeOpacity="0.55"
            />
            <path
              d="M 15 58 Q 42 54 66 56"
              fill="none"
              stroke="#43C7D9"
              strokeWidth="0.6"
              strokeDasharray="1.5 1.5"
              strokeOpacity="0.55"
            />
          </svg>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
            <div className="h-56 w-56 rounded-full border border-[#43C7D9]/40 relative">
              <div className="animate-radar-sweep absolute inset-0 rounded-full border-t-2 border-[#43C7D9]" />
            </div>
          </div>

          {visibleLocations.map((loc) => {
            const isSelected = selectedLocation?.id === loc.id;
            const color = PRIORITY_COLORS[loc.priority] || '#43C7D9';
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedLocationId(loc.id)}
                style={{ left: `${loc.mapX}%`, top: `${loc.mapY}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                aria-label={`Select ${loc.name}`}
              >
                <span
                  className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 transition-transform ${
                    isSelected ? 'scale-125 ring-4 ring-[#43C7D9]/30' : 'group-hover:scale-110'
                  }`}
                  style={{
                    backgroundColor: `${color}33`,
                    borderColor: color
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </span>
                <span className="mt-1 hidden sm:block whitespace-nowrap rounded bg-[#101827]/90 border border-slate-700 px-1.5 py-0.5 font-mono text-[9px] text-slate-200">
                  {loc.zoneCode}
                </span>
              </button>
            );
          })}

          <div className="absolute top-2.5 left-2.5 rounded-lg bg-[#101827]/85 border border-slate-700/80 px-2.5 py-1 font-mono text-[10px] text-[#43C7D9]">
            CORRIDOR: TAMIL NADU — CHENNAI GRID (SAMPLE DEMO)
          </div>

          <div className="absolute bottom-2.5 left-2.5 flex flex-wrap gap-3 rounded-lg bg-[#101827]/85 border border-slate-700/80 px-2.5 py-1 font-mono text-[10px] text-slate-300">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#E84B4B]" /> High Priority
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#F2B84B]" /> Medium
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#20B99A]" /> Low
            </span>
          </div>
        </div>

        {/* Selected Zone Inspector */}
        <div className="lg:col-span-5 rounded-xl border border-slate-700/80 bg-[#101827]/80 p-4 flex flex-col justify-between gap-4">
          {selectedLocation && (
            <>
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] text-[#43C7D9]">
                      {selectedLocation.zoneCode} · {selectedLocation.district}, {selectedLocation.state} · {selectedLocation.lastScan}
                    </span>
                    <h3 className="font-display text-base font-bold text-white mt-0.5">
                      {selectedLocation.name}
                    </h3>
                  </div>
                  <StatusBadge
                    label={selectedLocation.priority}
                    tone={selectedLocation.priority}
                  />
                </div>

                <div className="space-y-1 rounded-lg bg-[#162235]/80 border border-slate-700/60 p-2.5 text-[11px]">
                  <div className="flex items-center gap-2 text-slate-200 font-mono">
                    <Crosshair className="h-3.5 w-3.5 text-[#20B99A] shrink-0" />
                    <span>
                      {selectedLocation.lat.toFixed(4)}° N, {selectedLocation.lng.toFixed(4)}° E
                    </span>
                  </div>
                  <div className="text-slate-400">
                    Quality: <span className="text-[#F2B84B]">{selectedLocation.coordinateQuality}</span>
                  </div>
                  <div className="text-slate-400">
                    Method: <span className="text-slate-200">{selectedLocation.georeferenceMethod}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-[#162235] p-2.5 border border-slate-700/60">
                    <div className="text-slate-400 text-[11px]">Preliminary Class</div>
                    <div className="font-semibold text-white mt-0.5">
                      {selectedLocation.damageCategory}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#162235] p-2.5 border border-slate-700/60">
                    <div className="text-slate-400 text-[11px]">Est. Population / Area</div>
                    <div className="font-semibold text-white mt-0.5 tabular-nums">
                      {formatIndianNumber(selectedLocation.estimatedPopulation)} · {selectedLocation.areaHectares} ha
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#162235] p-2.5 border border-slate-700/60">
                    <div className="text-slate-400 text-[11px]">CV Detections (Demo)</div>
                    <div className="font-semibold text-[#43C7D9] mt-0.5 tabular-nums">
                      {selectedLocation.detectedBuildings}B / {selectedLocation.detectedVehicles}V /{' '}
                      {selectedLocation.detectedPeople}P
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#162235] p-2.5 border border-slate-700/60">
                    <div className="text-slate-400 text-[11px]">Water / Roads Flagged</div>
                    <div className="font-semibold text-[#F2B84B] mt-0.5 tabular-nums">
                      {selectedLocation.waterDepthEstimate} · {selectedLocation.roadsFlagged} rds
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed border-l-2 border-[#43C7D9]/50 pl-2.5">
                  {selectedLocation.notes}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F2B84B]">
                  <MapPin className="h-3 w-3" />
                  SAMPLE DEMO COORDINATES
                </span>
                <Link
                  to="/map"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#43C7D9] hover:underline"
                >
                  Phase 2 India GIS Map
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
