import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Filter,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import SyntheticSceneCanvas from '../components/imagery/SyntheticSceneCanvas';
import StatusBadge from '../components/ui/StatusBadge';
import { useAstraVoxData } from '../context/AstraVoxDataContext';
import { ASSESSMENT_SOURCE_TYPES, DAMAGE_SEVERITY_LEVELS } from '../data/visionDamageData';

const SEVERITY_COLORS = {
  'No visible damage': '#20B99A',
  Low: '#43C7D9',
  Moderate: '#F2B84B',
  Severe: '#FB923C',
  Critical: '#E84B4B',
  'Requires field verification': '#94A3B8'
};

export default function DamageAssessmentPage() {
  const {
    damageAssessments,
    imagerySamples,
    updateAssessmentVerification,
    formatIndianNumber
  } = useAstraVoxData();

  const [severityFilter, setSeverityFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(damageAssessments[0]?.id);

  const filteredRecords = useMemo(() => {
    return damageAssessments.filter((item) => {
      if (severityFilter !== 'All' && item.severity !== severityFilter) return false;
      if (sourceFilter !== 'All' && item.assessmentSource !== sourceFilter) return false;
      return true;
    });
  }, [damageAssessments, severityFilter, sourceFilter]);

  const selectedRecord =
    damageAssessments.find((item) => item.id === selectedId) ||
    filteredRecords[0] ||
    damageAssessments[0];

  const evidenceSample = useMemo(() => {
    return (
      imagerySamples.find((s) => s.id === selectedRecord?.evidenceSampleId) || imagerySamples[0]
    );
  }, [imagerySamples, selectedRecord]);

  const severityChartData = useMemo(() => {
    return DAMAGE_SEVERITY_LEVELS.map((level) => ({
      level,
      count: damageAssessments.filter((d) => d.severity === level).length
    }));
  }, [damageAssessments]);

  const sourceBreakdown = useMemo(() => {
    return ASSESSMENT_SOURCE_TYPES.map((source) => ({
      source,
      count: damageAssessments.filter((d) => d.assessmentSource === source).length
    }));
  }, [damageAssessments]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E84B4B]/35 bg-[#E84B4B]/10 px-3 py-1 font-mono text-[11px] text-[#fca5a5] mb-2">
            <ShieldAlert className="h-3.5 w-3.5" />
            PAGE 5 · INFRASTRUCTURE & DISASTER DAMAGE ASSESSMENT
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Damage Grading & Verification Workspace
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Evaluates buildings, roads, flood, landslide, and cyclone impact while clearly separating AI, Demo, Human-verified, and Unknown records.
          </p>
        </div>

        <span className="rounded-lg border border-[#F2B84B]/40 bg-[#F2B84B]/10 px-3 py-1.5 font-mono text-xs text-[#fde68a]">
          AI Predictions Are Preliminary Until Human Verification
        </span>
      </div>

      {/* Verification Source Summary Cards */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {sourceBreakdown.map((item) => (
          <div key={item.source} className="astra-panel rounded-xl p-4 space-y-1.5">
            <div className="text-[11px] text-slate-400">{item.source}</div>
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-white tabular-nums">
                {item.count}
              </span>
              <StatusBadge label={item.source.split(' ')[0]} tone={item.source} />
            </div>
          </div>
        ))}
      </section>

      {/* Distribution Chart + Selected Evidence Inspector */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5 astra-panel rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                6-Tier Severity Distribution
              </h2>
              <p className="text-xs text-slate-400">Updates live when you verify or flag records</p>
            </div>
            <span className="font-mono text-[10px] text-[#F2B84B]">DEMO + INTERACTIVE</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={severityChartData}
                margin={{ top: 8, right: 8, left: -18, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  dataKey="level"
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                  height={56}
                />
                <YAxis allowDecimals={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101827',
                    border: '1px solid rgba(67,199,217,0.35)',
                    borderRadius: '10px',
                    color: '#f8fafc',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" name="Assessments" radius={[6, 6, 0, 0]}>
                  {severityChartData.map((entry) => (
                    <Cell
                      key={entry.level}
                      fill={SEVERITY_COLORS[entry.level] || '#43C7D9'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Selected Assessment Detail & Human Verification Control */}
        {selectedRecord && (
          <div className="lg:col-span-7 astra-panel rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] text-[#43C7D9]">
                  {selectedRecord.id} · {selectedRecord.zoneCode} · {selectedRecord.detectedIst}
                </div>
                <h2 className="font-display text-lg font-bold text-white mt-0.5">
                  {selectedRecord.locationName}
                </h2>
                <div className="text-xs text-slate-300">
                  {selectedRecord.district}, {selectedRecord.state} · {selectedRecord.impactCategory} ({selectedRecord.disasterType})
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <StatusBadge label={selectedRecord.severity} tone={selectedRecord.severity} />
                <StatusBadge
                  label={selectedRecord.assessmentSource}
                  tone={selectedRecord.assessmentSource}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 items-start">
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Associated Evidence Frame ({evidenceSample.id} — Demo)
                </div>
                <SyntheticSceneCanvas
                  mode="demo"
                  sceneType={evidenceSample.sceneType}
                  detections={evidenceSample.detections}
                  showAnnotations={true}
                />
              </div>

              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-[#101827]/85 border border-slate-700/70 p-2.5">
                    <div className="text-[10px] text-slate-400">Area</div>
                    <div className="font-semibold text-white">
                      {formatIndianNumber(selectedRecord.areaHectares)} ha
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#101827]/85 border border-slate-700/70 p-2.5">
                    <div className="text-[10px] text-slate-400">Structures</div>
                    <div className="font-semibold text-[#43C7D9]">
                      {selectedRecord.affectedStructures}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#101827]/85 border border-slate-700/70 p-2.5">
                    <div className="text-[10px] text-slate-400">Roads</div>
                    <div className="font-semibold text-[#F2B84B]">
                      {selectedRecord.affectedRoadKm} km
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-[#101827]/80 border border-slate-700/70 p-2.5 space-y-1">
                  <div className="text-[11px] text-slate-400">
                    Confidence: <span className="text-slate-200">{selectedRecord.confidenceNote}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Geo Ref (No GPS):{' '}
                    <span className="text-[#20B99A]">{selectedRecord.geographicReference}</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[11px] text-[#fde68a] pt-1">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span>{selectedRecord.uncertaintyNote}</span>
                  </div>
                </div>

                {/* Human Verification Action Controls */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateAssessmentVerification(
                        selectedRecord.id,
                        'Human-verified assessment',
                        selectedRecord.severity === 'Requires field verification'
                          ? 'Moderate'
                          : selectedRecord.severity
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#20B99A] px-3 py-1.5 text-xs font-semibold text-[#101827] hover:bg-[#34d3b3] transition-colors"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Confirm Human-Verified (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateAssessmentVerification(
                        selectedRecord.id,
                        'Unknown / unclassified observations',
                        'Requires field verification'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2B84B]/50 bg-[#F2B84B]/10 px-3 py-1.5 text-xs font-medium text-[#fde68a] hover:bg-[#F2B84B]/20 transition-colors"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Flag for Field Verification
                  </button>
                </div>

                {/* Assessment History */}
                <div className="space-y-1 pt-1">
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Assessment Audit History
                  </div>
                  <div className="space-y-1 max-h-24 overflow-y-auto">
                    {selectedRecord.history.map((h, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-[11px] text-slate-300"
                      >
                        <CheckCircle2 className="h-3 w-3 text-[#43C7D9] shrink-0" />
                        <span className="font-mono text-[10px] text-slate-400">{h.timeIst}</span>
                        <span className="truncate">{h.event}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filterable Assessments Table */}
      <section className="astra-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#43C7D9]" />
            <h2 className="font-display text-lg font-semibold text-white">
              Damage Assessment Records ({filteredRecords.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by damage severity"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-200 focus:border-[#43C7D9] focus:outline-none"
            >
              <option value="All">All Severities</option>
              {DAMAGE_SEVERITY_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by assessment source"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-200 focus:border-[#43C7D9] focus:outline-none"
            >
              <option value="All">All Verification Types</option>
              {ASSESSMENT_SOURCE_TYPES.map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-700/80 font-mono text-[11px] uppercase text-slate-400">
                <th className="py-2.5 pr-4">ID</th>
                <th className="py-2.5 pr-4">Location & State</th>
                <th className="py-2.5 pr-4">Impact Category</th>
                <th className="py-2.5 pr-4">Severity</th>
                <th className="py-2.5 pr-4">Assessment Type</th>
                <th className="py-2.5">Timestamp (IST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredRecords.map((rec) => {
                const isSelected = selectedRecord?.id === rec.id;
                return (
                  <tr
                    key={rec.id}
                    onClick={() => setSelectedId(rec.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#43C7D9]/15' : 'hover:bg-[#162235]/60'
                    }`}
                  >
                    <td className="py-3 pr-4 font-mono text-[#43C7D9] whitespace-nowrap">
                      {rec.id}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="font-medium text-white">{rec.locationName}</div>
                      <div className="text-[11px] text-slate-400">
                        {rec.district}, {rec.state}
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-300">{rec.impactCategory}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge label={rec.severity} tone={rec.severity} />
                    </td>
                    <td className="py-3 pr-4">
                      <StatusBadge label={rec.assessmentSource} tone={rec.assessmentSource} />
                    </td>
                    <td className="py-3 font-mono text-[11px] text-slate-300 whitespace-nowrap">
                      {rec.detectedIst}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
