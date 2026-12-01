import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe2, Radio, ScanSearch, Server } from 'lucide-react';
import KpiGrid from '../components/dashboard/KpiGrid';
import OverviewDisasterMap from '../components/dashboard/OverviewDisasterMap';
import SeverityChart from '../components/dashboard/SeverityChart';
import ResourceChart from '../components/dashboard/ResourceChart';
import ActivityAndAlerts from '../components/dashboard/ActivityAndAlerts';
import DisasterTimeline from '../components/dashboard/DisasterTimeline';
import StatusBadge from '../components/ui/StatusBadge';
import { useAstraVoxData } from '../context/AstraVoxDataContext';
import { fetchBackendHealth } from '../services/apiClient';

export default function DashboardPage() {
  const {
    incidents,
    secondaryZones,
    detectionRecords,
    primaryCorridor,
    metrics,
    modules,
    formatIndianNumber
  } = useAstraVoxData();
  const [backendStatus, setBackendStatus] = useState({ checked: false, connected: false });

  useEffect(() => {
    let active = true;
    fetchBackendHealth().then((res) => {
      if (active) {
        setBackendStatus({ checked: true, connected: res.connected, data: res.data });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-3 py-1 font-mono text-[11px] text-[#43C7D9] mb-2">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            INDIA MISSION CONTROL · PAGE 2 · DEMO DATA (IST)
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            ASTRAVOX — India Edition Command Center
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Primary focus: <span className="text-[#43C7D9] font-medium">{primaryCorridor.name}</span>{' '}
            ({formatIndianNumber(metrics.totalAreaHectares)} ha analysed in demo · {metrics.monitoredStatesCount} Indian states profiled).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs ${
              backendStatus.connected
                ? 'border-[#20B99A]/40 bg-[#20B99A]/15 text-[#6ee7b7]'
                : 'border-slate-700 bg-[#101827] text-slate-300'
            }`}
          >
            <Server className="h-3.5 w-3.5" />
            {backendStatus.connected
              ? 'FastAPI Connected (Demo API)'
              : 'Frontend Demo Mode (API Offline)'}
          </span>
          <span className="rounded-lg border border-[#F2B84B]/40 bg-[#F2B84B]/10 px-3 py-1.5 font-mono text-xs text-[#fde68a]">
            Simulation Mode · GPS-Free
          </span>
          <Link
            to="/map"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#43C7D9]/40 bg-[#162235] px-3.5 py-1.5 text-xs font-medium text-[#43C7D9] hover:bg-[#43C7D9]/15 transition-colors"
          >
            <Compass className="h-3.5 w-3.5" />
            India GIS Map
          </Link>
        </div>
      </div>

      {/* All 12 Required Metrics */}
      <KpiGrid />

      {/* Interactive Overview Map */}
      <OverviewDisasterMap />

      {/* Charts Row */}
      <div className="grid gap-5 lg:grid-cols-2">
        <SeverityChart />
        <ResourceChart />
      </div>

      {/* Alerts, Activity & AI Processing Status */}
      <ActivityAndAlerts />

      {/* Disaster Timeline */}
      <DisasterTimeline />

      {/* Active Incidents Summary Table */}
      <section className="astra-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-white">
            Active Demonstration Incidents — Tamil Nadu Corridor (DEMO DATA)
          </h2>
          <span className="font-mono text-[11px] text-slate-400">
            {incidents.length} Simulated Records · IST
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-700/80 font-mono text-[11px] uppercase text-slate-400">
                <th className="py-2.5 pr-4">ID</th>
                <th className="py-2.5 pr-4">Incident</th>
                <th className="py-2.5 pr-4">State / District</th>
                <th className="py-2.5 pr-4">Area</th>
                <th className="py-2.5 pr-4">Severity</th>
                <th className="py-2.5 pr-4">Reported (IST)</th>
                <th className="py-2.5">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {incidents.map((inc) => (
                <tr key={inc.id} className="hover:bg-[#162235]/60">
                  <td className="py-3 pr-4 font-mono text-[#43C7D9] whitespace-nowrap">
                    {inc.id}
                  </td>
                  <td className="py-3 pr-4 font-medium text-white">{inc.title}</td>
                  <td className="py-3 pr-4 text-slate-300 whitespace-nowrap">
                    {inc.district}, {inc.state}
                  </td>
                  <td className="py-3 pr-4 font-mono text-slate-300 whitespace-nowrap">
                    {formatIndianNumber(inc.affectedAreaHa)} ha
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge label={inc.severity} tone={inc.severity} />
                  </td>
                  <td className="py-3 pr-4 font-mono text-[11px] text-slate-300 whitespace-nowrap">
                    {inc.reportedAt}
                  </td>
                  <td className="py-3 text-slate-400 font-mono text-[11px]">{inc.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Secondary Indian Disaster Zones */}
      <section className="astra-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-[#20B99A]" />
            <h2 className="font-display text-lg font-semibold text-white">
              Secondary Indian Disaster Profiles (DEMO DATA)
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#F2B84B]">
            Non-Live Sample Regional Profiles
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {secondaryZones.map((zone) => (
            <div
              key={zone.id}
              className="rounded-xl bg-[#101827]/80 border border-slate-700/75 p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-white">
                  {zone.state}
                </span>
                <span className="rounded border border-[#20B99A]/35 bg-[#20B99A]/10 px-2 py-0.5 font-mono text-[10px] text-[#6ee7b7]">
                  {zone.status}
                </span>
              </div>
              <div className="text-xs font-medium text-[#43C7D9]">
                {zone.hazardFocus} · {zone.district}
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">{zone.summary}</p>
              <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-slate-400">
                <span>{zone.sensorSuitability}</span>
                <span className="text-[#F2B84B]">{zone.coordinateQuality}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Detection Records */}
      <section className="astra-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ScanSearch className="h-4 w-4 text-[#43C7D9]" />
            <h2 className="font-display text-lg font-semibold text-white">
              Recent Detection Records (DEMO DATA)
            </h2>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            GPS-Free Coordinate Quality Logged
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-700/80 font-mono text-[11px] uppercase text-slate-400">
                <th className="py-2.5 pr-4">Record</th>
                <th className="py-2.5 pr-4">Location (Zone)</th>
                <th className="py-2.5 pr-4">Detections (Demo)</th>
                <th className="py-2.5 pr-4">Area</th>
                <th className="py-2.5 pr-4">Location Quality</th>
                <th className="py-2.5 pr-4">Time</th>
                <th className="py-2.5">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {detectionRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#162235]/60">
                  <td className="py-3 pr-4 font-mono text-[#43C7D9] whitespace-nowrap">{rec.id}</td>
                  <td className="py-3 pr-4 font-medium text-white">
                    {rec.location} <span className="font-mono text-[10px] text-slate-400">({rec.zoneCode})</span>
                  </td>
                  <td className="py-3 pr-4 text-slate-300">{rec.objectsSummary}</td>
                  <td className="py-3 pr-4 font-mono text-slate-300 whitespace-nowrap">
                    {formatIndianNumber(rec.areaHa)} ha
                  </td>
                  <td className="py-3 pr-4 text-[11px] text-[#F2B84B]">{rec.coordinateQuality}</td>
                  <td className="py-3 pr-4 font-mono text-[11px] text-slate-300 whitespace-nowrap">
                    {rec.timestampIst}
                  </td>
                  <td className="py-3">
                    <StatusBadge
                      label={rec.status}
                      tone={rec.status.includes('Unknown') ? 'Unknown' : 'Info'}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Navigation to All Major Modules */}
      <section className="astra-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Quick Navigation to All Major Modules
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              All 8 ASTRAVOX — India Edition workspace modules are active.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod) => (
            <Link
              key={mod.id}
              to={mod.path}
              className="rounded-xl bg-[#101827]/80 border border-slate-700/75 p-4 hover:border-[#43C7D9]/50 transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#43C7D9]">{mod.pageNumber}</span>
                  <span className="font-mono text-[10px] text-slate-400">{mod.phase}</span>
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-white">
                  {mod.name}
                </div>
              </div>
              <div className="inline-flex items-center gap-1 text-[11px] font-medium text-[#43C7D9]">
                Open <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
