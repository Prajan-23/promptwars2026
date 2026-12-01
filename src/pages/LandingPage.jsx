import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Compass,
  Cpu,
  Globe2,
  LayoutDashboard,
  Layers,
  MapPinOff,
  Radar,
  Satellite,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import EarthGlobeScene from '../components/three/EarthGlobeScene';
import { useAstraVoxData } from '../context/AstraVoxDataContext';

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Satellite,
    title: 'Indian EO & Drone Ingestion',
    description:
      'Designed for publicly accessible optical, SAR, and hyperspectral satellite layers alongside UAV aerial frames.',
    accent: 'text-[#43C7D9] bg-[#43C7D9]/10 border-[#43C7D9]/30'
  },
  {
    step: '02',
    icon: Radar,
    title: 'AI Detection & Damage Grading',
    description:
      'Prepared for YOLO + OpenCV pipelines to detect buildings, roads, vehicles, and people with uncertainty flags.',
    accent: 'text-[#20B99A] bg-[#20B99A]/10 border-[#20B99A]/30'
  },
  {
    step: '03',
    icon: Compass,
    title: 'GPS-Free Geospatial Reasoning',
    description:
      'Aligns imagery to Indian administrative boundaries, hospitals, shelters, and road networks without requiring GPS.',
    accent: 'text-[#F2B84B] bg-[#F2B84B]/10 border-[#F2B84B]/30'
  },
  {
    step: '04',
    icon: Bot,
    title: '5-Agent Planning & Human Approval',
    description:
      'Coordinated AI agents rank priorities and draft rescue recommendations gated by mandatory human review.',
    accent: 'text-[#E84B4B] bg-[#E84B4B]/10 border-[#E84B4B]/30'
  }
];

export default function LandingPage() {
  const {
    brand,
    metrics,
    modules,
    disasterTypes,
    primaryCorridor,
    secondaryZones,
    eoEcosystem,
    gpsFreeMethods,
    formatIndianNumber
  } = useAstraVoxData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14 space-y-16">
      {/* Hero Section */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-3.5 py-1.5 font-mono text-xs text-[#43C7D9]">
            <span className="h-2 w-2 rounded-full bg-[#20B99A] animate-pulse" />
            {brand.brandStatement.toUpperCase()} · {brand.edition.toUpperCase()}
          </div>

          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-[#20B99A]">
              {brand.fullName}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              PREDICT THE RISK. PROTECT THE FUTURE.
            </h1>
            <p className="font-display text-base sm:text-lg font-medium text-[#43C7D9]">
              {brand.title}
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            An India-focused disaster intelligence platform unifying Earth observation imagery,
            drone reconnaissance, computer vision, GPS-free geospatial alignment, and a five-agent
            decision-support workflow built for Indian geography and IST emergency operations.
          </p>

          <div className="rounded-xl border border-slate-700/80 bg-[#162235]/80 px-3.5 py-2.5 text-xs text-slate-300">
            <span className="font-semibold text-[#F2B84B]">Project Note:</span> {brand.disclaimer}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-[#43C7D9] px-5 py-3 text-sm font-semibold text-[#101827] hover:bg-[#5ed3e3] transition-colors shadow-glowCyan"
            >
              <LayoutDashboard className="h-4 w-4" />
              Enter Command Center
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="#india-technology"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-[#162235] px-5 py-3 text-sm font-medium text-slate-200 hover:border-[#43C7D9]/60 hover:text-white transition-colors"
            >
              Explore the Technology
            </a>
          </div>

          {/* Quick Demo Telemetry Strip */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="astra-panel rounded-xl p-3">
              <div className="font-mono text-[10px] uppercase text-slate-400">
                Primary Corridor (Demo)
              </div>
              <div className="mt-1 font-display text-lg sm:text-xl font-bold text-white tabular-nums">
                {metrics.affectedLocations} Zones
              </div>
              <div className="font-mono text-[10px] text-[#43C7D9]">Tamil Nadu (4 Districts)</div>
            </div>
            <div className="astra-panel rounded-xl p-3">
              <div className="font-mono text-[10px] uppercase text-slate-400">
                States Tracked (Demo)
              </div>
              <div className="mt-1 font-display text-lg sm:text-xl font-bold text-[#43C7D9] tabular-nums">
                {metrics.monitoredStatesCount} States
              </div>
              <div className="font-mono text-[10px] text-slate-400">India-wide profiles</div>
            </div>
            <div className="astra-panel rounded-xl p-3">
              <div className="font-mono text-[10px] uppercase text-slate-400">
                Est. Population (Demo)
              </div>
              <div className="mt-1 font-display text-lg sm:text-xl font-bold text-[#20B99A] tabular-nums">
                {formatIndianNumber(metrics.estimatedPopulation)}
              </div>
              <div className="font-mono text-[10px] text-slate-400">IST · Metric Units</div>
            </div>
          </div>
        </div>

        {/* Interactive 3D Earth with India Highlighted */}
        <div className="lg:col-span-6">
          <EarthGlobeScene />
        </div>
      </section>

      {/* Disaster Challenges in India */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E84B4B]">
              Indian Hazard Landscape
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Disaster Challenges Across India
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2B84B]/35 bg-[#F2B84B]/10 px-3 py-1 font-mono text-xs text-[#fde68a]">
            <ShieldAlert className="h-3.5 w-3.5" />
            All Scenarios Below Are Demo Profiles
          </span>
        </div>

        {/* Supported Disaster Types */}
        <div className="astra-panel rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-white">
              Supported Indian Disaster Categories
            </h3>
            <span className="font-mono text-[11px] text-slate-400">
              {disasterTypes.length} Hazard Workflows Supported
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {disasterTypes.map((type) => (
              <span
                key={type}
                className="rounded-lg border border-[#43C7D9]/30 bg-[#101827]/80 px-3 py-1.5 font-mono text-xs text-slate-200"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* Primary Corridor + Secondary Indian Regions */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5 astra-panel rounded-2xl p-5 border border-[#E84B4B]/30 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-flex rounded-full border border-[#E84B4B]/40 bg-[#E84B4B]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#fca5a5]">
                PRIMARY DEMONSTRATION CORRIDOR
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                {primaryCorridor.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {primaryCorridor.scenarioNote}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {primaryCorridor.districts.map((dist) => (
                  <span
                    key={dist}
                    className="rounded border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-2.5 py-1 font-mono text-[11px] text-[#43C7D9]"
                  >
                    {dist} District
                  </span>
                ))}
              </div>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#43C7D9] hover:underline"
            >
              Inspect Chennai Corridor Telemetry <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3">
            {secondaryZones.slice(0, 6).map((zone) => (
              <div key={zone.id} className="astra-panel rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display text-sm font-semibold text-white">
                    {zone.state}
                  </span>
                  <span className="font-mono text-[9px] text-[#20B99A]">DEMO</span>
                </div>
                <div className="text-[11px] font-medium text-[#43C7D9]">{zone.hazardFocus}</div>
                <p className="text-[11px] text-slate-400 leading-snug">{zone.district}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How ASTRAVOX Works */}
      <section id="india-technology" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#43C7D9]">
              How ASTRAVOX Works
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              From Indian Earth Observation to Human-Approved Response
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#20B99A]/35 bg-[#20B99A]/10 px-3 py-1 font-mono text-xs text-[#20B99A]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Human-in-the-Loop Decision Support
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="astra-panel astra-panel-hover rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div className={`inline-flex rounded-xl border p-2.5 ${pillar.accent}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500">STEP {pillar.step}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Indian Earth Observation & GPS-Free Location Architecture */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 astra-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Globe2 className="h-5 w-5 text-[#43C7D9]" />
            <h2 className="font-display text-xl font-bold text-white">
              Indian Space & Earth Observation Ecosystem
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Built with architectural support for publicly accessible Indian EO datasets and portals.
            Every dataset displays provider attribution, imagery type, and verification status.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {eoEcosystem.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-[#101827]/80 border border-slate-700/75 p-3.5 space-y-1.5"
              >
                <div className="text-xs font-semibold text-white">{item.provider}</div>
                <div className="text-[11px] text-[#43C7D9]">{item.role}</div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{item.imageryTypes}</p>
                <div className="font-mono text-[10px] text-[#F2B84B] pt-1">{item.demoStatus}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 astra-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <MapPinOff className="h-5 w-5 text-[#20B99A]" />
            <h2 className="font-display text-xl font-bold text-white">
              100% GPS-Free Location Detection
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            ASTRAVOX never requires phone GPS, user location sharing, or GPS-tagged uploads.
            Regions are located through geospatial alignment and labelled honestly when approximate.
          </p>
          <div className="space-y-2.5">
            {gpsFreeMethods.map((method) => (
              <div
                key={method.title}
                className="rounded-xl bg-[#101827]/80 border border-slate-700/75 p-3 space-y-1"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#20B99A]">
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  {method.title}
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{method.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progressive Module Roadmap */}
      <section id="platform-architecture" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#20B99A]">
              System Modules
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              8-Page Platform Workspace Overview
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
            <Cpu className="h-4 w-4 text-[#43C7D9]" />
            All 8 Modules Active · Demo Prototype
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <Link
              key={mod.id}
              to={mod.path}
              className="astra-panel astra-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#43C7D9]">
                    {mod.pageNumber}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                      mod.available
                        ? 'border-[#20B99A]/40 bg-[#20B99A]/15 text-[#6ee7b7]'
                        : 'border-slate-600 bg-slate-800/70 text-slate-300'
                    }`}
                  >
                    {mod.phase}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-white">
                  {mod.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {mod.description}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#43C7D9]">
                <span>{mod.available ? 'Open Module' : `Scheduled (${mod.phase})`}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
