import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Database,
  Download,
  Eye,
  FileJson,
  FileSpreadsheet,
  Filter,
  Search
} from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import { useAstraVoxData } from '../context/AstraVoxDataContext';
import { INDIA_DISASTER_RECORDS, MAP_DATASET_ATTRIBUTION } from '../data/indiaMapData';
import {
  buildCsvFromRecords,
  buildIndiaGeoJson,
  triggerFileDownload
} from '../utils/exportHelpers';

const REPORT_VIEWS = [
  { id: 'locations', label: 'Affected Zones & Incidents (GeoJSON-Ready)' },
  { id: 'damage', label: 'Damage Assessments (Live Verification State)' },
  { id: 'detections', label: 'Object Detection & Upload Records' },
  { id: 'rescue', label: 'Rescue Plan & Human Approval Summary' }
];

const VIEW_COLUMNS = {
  locations: [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'state', label: 'State' },
    { key: 'district', label: 'District' },
    { key: 'disasterType', label: 'Disaster Type' },
    { key: 'severity', label: 'Severity' },
    { key: 'areaHectares', label: 'Area (ha)' },
    { key: 'coordinateQuality', label: 'Coordinate Quality' },
    { key: 'georeferenceMethod', label: 'Geo Method (GPS-Free)' },
    { key: 'timestamp', label: 'Timestamp (IST)' },
    { key: 'dataFlag', label: 'Data Flag' }
  ],
  damage: [
    { key: 'id', label: 'Assessment ID' },
    { key: 'locationName', label: 'Location' },
    { key: 'state', label: 'State' },
    { key: 'district', label: 'District' },
    { key: 'impactCategory', label: 'Impact Category' },
    { key: 'severity', label: 'Severity' },
    { key: 'assessmentSource', label: 'Verification Status' },
    { key: 'areaHectares', label: 'Area (ha)' },
    { key: 'detectedIst', label: 'Timestamp (IST)' },
    { key: 'uncertaintyNote', label: 'Data Quality / Uncertainty Note' }
  ],
  detections: [
    { key: 'id', label: 'Record ID' },
    { key: 'zoneCode', label: 'Zone' },
    { key: 'location', label: 'Location / Filename' },
    { key: 'sensor', label: 'Sensor / Mode' },
    { key: 'objectsSummary', label: 'Summary / Output' },
    { key: 'coordinateQuality', label: 'Location Quality' },
    { key: 'timestampIst', label: 'Timestamp (IST)' },
    { key: 'status', label: 'Status' }
  ],
  rescue: [
    { key: 'id', label: 'Plan ID' },
    { key: 'rank', label: 'Priority Rank' },
    { key: 'areaName', label: 'Sector' },
    { key: 'district', label: 'District' },
    { key: 'state', label: 'State' },
    { key: 'recommendedTeams', label: 'Squads (Sim)' },
    { key: 'recommendedBoats', label: 'Boats (Sim)' },
    { key: 'recommendedAmbulances', label: 'Ambulances (Sim)' },
    { key: 'nearestHospital', label: 'Nearest Hospital' },
    { key: 'humanApprovalStatus', label: 'Human Approval State' },
    { key: 'reviewerName', label: 'Reviewer' }
  ]
};

export default function ReportsExportPage() {
  const {
    locations,
    damageAssessments,
    detectionRecords,
    imageryHistory,
    rescueAllocations,
    humanApproval,
    formatIndianNumber
  } = useAstraVoxData();

  const [activeView, setActiveView] = useState('locations');
  const [searchTerm, setSearchTerm] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [qualityFilter, setQualityFilter] = useState('All');
  const [previewFormat, setPreviewFormat] = useState('csv'); // 'csv' | 'geojson'

  // Merge primary Tamil Nadu corridor locations with India-wide map records cleanly
  const unifiedGeoRecords = useMemo(() => {
    const byId = new Map();
    INDIA_DISASTER_RECORDS.forEach((rec) => {
      byId.set(rec.id, {
        ...rec,
        georeferenceMethod: rec.geographicReference,
        dataFlag: rec.coordinateQuality.includes('Approximate')
          ? 'Estimated / Approximate (Demo)'
          : 'Sample Demo Reference'
      });
    });
    locations.forEach((loc) => {
      byId.set(loc.zoneCode, {
        id: loc.zoneCode,
        name: loc.name,
        state: loc.state,
        district: loc.district,
        disasterType: loc.disasterType,
        severity: loc.damageCategory,
        priority: loc.priority,
        areaHectares: loc.areaHectares,
        lat: loc.lat,
        lng: loc.lng,
        coordinateQuality: loc.coordinateQuality,
        georeferenceMethod: loc.georeferenceMethod,
        source: loc.source,
        timestamp: `2026-12-01 ${loc.lastScan}`,
        dataFlag: loc.damageCategory === 'Unknown' ? 'Missing / Cloud Occluded (Demo)' : 'Sample Demo Reference'
      });
    });
    return Array.from(byId.values());
  }, [locations]);

  const combinedDetectionRows = useMemo(() => {
    const uploadRows = imageryHistory.map((u) => ({
      id: u.id,
      zoneCode: 'USER-UPLOAD',
      location: u.filename,
      sensor: `${u.captureMode} (${u.mediaKind})`,
      objectsSummary: u.outputType,
      coordinateQuality: 'No GPS Required',
      timestampIst: u.timestampIst,
      status: 'Uploaded Metadata Only'
    }));
    return [...uploadRows, ...detectionRecords];
  }, [imageryHistory, detectionRecords]);

  const rescueRows = useMemo(() => {
    return rescueAllocations.map((plan) => ({
      ...plan,
      humanApprovalStatus: humanApproval.status,
      reviewerName: humanApproval.reviewerName || 'Pending Coordinator'
    }));
  }, [rescueAllocations, humanApproval]);

  const rawRowsForView = useMemo(() => {
    if (activeView === 'damage') return damageAssessments;
    if (activeView === 'detections') return combinedDetectionRows;
    if (activeView === 'rescue') return rescueRows;
    return unifiedGeoRecords;
  }, [activeView, damageAssessments, combinedDetectionRows, rescueRows, unifiedGeoRecords]);

  const availableStates = useMemo(() => {
    const states = rawRowsForView.map((r) => r.state).filter(Boolean);
    return ['All', ...Array.from(new Set(states))];
  }, [rawRowsForView]);

  const filteredRows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return rawRowsForView.filter((row) => {
      if (stateFilter !== 'All' && row.state && row.state !== stateFilter) return false;
      if (qualityFilter === 'Verified') {
        const verified =
          String(row.assessmentSource || row.humanApprovalStatus || '').includes('verified') ||
          String(row.humanApprovalStatus || '').includes('Approved');
        if (!verified) return false;
      }
      if (qualityFilter === 'EstimatedOrMissing') {
        const text = JSON.stringify(row).toLowerCase();
        if (
          !text.includes('approximate') &&
          !text.includes('estimated') &&
          !text.includes('unknown') &&
          !text.includes('verification')
        ) {
          return false;
        }
      }
      if (!q) return true;
      return JSON.stringify(row).toLowerCase().includes(q);
    });
  }, [rawRowsForView, searchTerm, stateFilter, qualityFilter]);

  const columns = VIEW_COLUMNS[activeView];

  const csvPreview = useMemo(() => {
    return buildCsvFromRecords(filteredRows, columns);
  }, [filteredRows, columns]);

  const geojsonRecordsSource = useMemo(() => {
    if (activeView === 'locations') return filteredRows;
    // When exporting GeoJSON from non-point views, map matching state/district geo records
    return unifiedGeoRecords.filter((g) => stateFilter === 'All' || g.state === stateFilter);
  }, [activeView, filteredRows, unifiedGeoRecords, stateFilter]);

  const geojsonObject = useMemo(() => {
    return buildIndiaGeoJson(geojsonRecordsSource, {
      reportView: activeView,
      humanApprovalStatus: humanApproval.status,
      humanReviewer: humanApproval.reviewerName || 'Not yet signed off'
    });
  }, [geojsonRecordsSource, activeView, humanApproval]);

  const geojsonPreview = useMemo(
    () => JSON.stringify(geojsonObject, null, 2),
    [geojsonObject]
  );

  const handleDownloadCsv = () => {
    triggerFileDownload(
      csvPreview,
      `astravox-india-${activeView}-demo-export.csv`,
      'text/csv;charset=utf-8;'
    );
  };

  const handleDownloadGeoJson = () => {
    triggerFileDownload(
      geojsonPreview,
      `astravox-india-${activeView}-demo-export.geojson`,
      'application/geo+json;charset=utf-8;'
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-3 py-1 font-mono text-[11px] text-[#43C7D9] mb-2">
            <FileSpreadsheet className="h-3.5 w-3.5" />
            PAGE 8 · REPORTS & DATA EXPORT · LIVE STATE EXPORTS
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Disaster Intelligence Reports & Data Export
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Filter active India records, inspect IST timestamps and data quality flags, and export real application records as CSV or GeoJSON.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 rounded-xl bg-[#43C7D9] px-4 py-2 text-xs font-semibold text-[#101827] hover:bg-[#5ed3e3] transition-colors"
          >
            <Download className="h-4 w-4" />
            Download CSV ({filteredRows.length})
          </button>
          <button
            type="button"
            onClick={handleDownloadGeoJson}
            className="inline-flex items-center gap-2 rounded-xl border border-[#20B99A]/50 bg-[#20B99A]/15 px-4 py-2 text-xs font-semibold text-[#6ee7b7] hover:bg-[#20B99A]/25 transition-colors"
          >
            <FileJson className="h-4 w-4" />
            Download GeoJSON ({geojsonObject.features.length})
          </button>
        </div>
      </div>

      {/* Dataset Summary Strip */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="astra-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">Geo Incidents & Zones</div>
          <div className="font-display text-2xl font-bold text-white mt-0.5 tabular-nums">
            {formatIndianNumber(unifiedGeoRecords.length)}
          </div>
          <div className="font-mono text-[10px] text-[#F2B84B] mt-1">DEMO DATA · GPS-FREE</div>
        </div>
        <div className="astra-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">Damage Assessments</div>
          <div className="font-display text-2xl font-bold text-[#43C7D9] mt-0.5 tabular-nums">
            {damageAssessments.length}
          </div>
          <div className="font-mono text-[10px] text-slate-400 mt-1">
            {damageAssessments.filter((d) => d.assessmentSource.includes('Human')).length} Human-Verified
          </div>
        </div>
        <div className="astra-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">Detection & Upload Logs</div>
          <div className="font-display text-2xl font-bold text-[#20B99A] mt-0.5 tabular-nums">
            {combinedDetectionRows.length}
          </div>
          <div className="font-mono text-[10px] text-slate-400 mt-1">
            Includes {imageryHistory.length} session uploads
          </div>
        </div>
        <div className="astra-panel rounded-xl p-4">
          <div className="text-xs text-slate-400">Rescue Plan Gate</div>
          <div className="font-display text-base font-bold text-white mt-1 truncate">
            {humanApproval.status}
          </div>
          <div className="font-mono text-[10px] text-[#43C7D9] mt-1">
            {humanApproval.updatedAtIst || 'Awaiting coordinator review'}
          </div>
        </div>
      </section>

      {/* Report Dataset Tabs & Filters */}
      <section className="astra-panel rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          {REPORT_VIEWS.map((view) => (
            <button
              key={view.id}
              type="button"
              onClick={() => {
                setActiveView(view.id);
                setStateFilter('All');
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeView === view.id
                  ? 'bg-[#43C7D9] text-[#101827] font-semibold'
                  : 'border border-slate-700 bg-[#101827]/75 text-slate-300 hover:border-[#43C7D9]/45'
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            <div className="relative min-w-[220px] flex-1 max-w-sm">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search ID, district, state, or notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-[#101827] pl-8 pr-3 py-1.5 text-xs text-white focus:border-[#43C7D9] focus:outline-none"
              />
            </div>

            {availableStates.length > 1 && (
              <select
                aria-label="Filter export by state"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-200 focus:border-[#43C7D9] focus:outline-none"
              >
                {availableStates.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All States' : st}
                  </option>
                ))}
              </select>
            )}

            <select
              aria-label="Filter by data quality flag"
              value={qualityFilter}
              onChange={(e) => setQualityFilter(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-200 focus:border-[#43C7D9] focus:outline-none"
            >
              <option value="All">All Quality Flags</option>
              <option value="Verified">Human-Verified / Approved Only</option>
              <option value="EstimatedOrMissing">Estimated / Unknown / Needs Verification</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <Filter className="h-3.5 w-3.5 text-[#43C7D9]" />
            {filteredRows.length} matching records
          </div>
        </div>

        {/* Filtered Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-700/80 font-mono text-[10px] uppercase text-slate-400">
                {columns.map((col) => (
                  <th key={col.key} className="py-2.5 pr-4 whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="py-6 text-center text-slate-400">
                    No records match the current search or quality filters.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row, idx) => (
                  <tr key={row.id || idx} className="hover:bg-[#162235]/60">
                    {columns.map((col) => {
                      const val = row[col.key];
                      const isBadgeCol =
                        col.key === 'severity' ||
                        col.key === 'assessmentSource' ||
                        col.key === 'humanApprovalStatus';
                      return (
                        <td key={col.key} className="py-2.5 pr-4 text-slate-200">
                          {isBadgeCol && val ? (
                            <StatusBadge label={String(val)} tone={String(val)} />
                          ) : (
                            <span>{val ?? '—'}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Live Export Payload Preview + Source Attribution */}
      <div className="grid gap-5 lg:grid-cols-12">
        <section className="lg:col-span-7 astra-panel rounded-2xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-[#43C7D9]" />
              <h2 className="font-display text-base font-semibold text-white">
                Live Export File Preview
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPreviewFormat('csv')}
                className={`rounded px-2.5 py-1 font-mono text-[11px] ${
                  previewFormat === 'csv'
                    ? 'bg-[#43C7D9] text-[#101827] font-semibold'
                    : 'bg-[#101827] text-slate-300 border border-slate-700'
                }`}
              >
                CSV
              </button>
              <button
                type="button"
                onClick={() => setPreviewFormat('geojson')}
                className={`rounded px-2.5 py-1 font-mono text-[11px] ${
                  previewFormat === 'geojson'
                    ? 'bg-[#20B99A] text-[#101827] font-semibold'
                    : 'bg-[#101827] text-slate-300 border border-slate-700'
                }`}
              >
                GeoJSON
              </button>
            </div>
          </div>

          <pre className="max-h-72 overflow-auto rounded-xl bg-[#0c1422] border border-slate-700/80 p-3.5 font-mono text-[11px] text-slate-300 leading-relaxed">
            {previewFormat === 'csv' ? csvPreview : geojsonPreview}
          </pre>
        </section>

        <section className="lg:col-span-5 astra-panel rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-[#20B99A]" />
            <h2 className="font-display text-base font-semibold text-white">
              Source Attribution & Data Quality Notes
            </h2>
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3">
              <span className="text-slate-400">Basemap Attribution:</span>{' '}
              {MAP_DATASET_ATTRIBUTION.basemap}
            </div>
            <div className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3">
              <span className="text-slate-400">Boundary Attribution:</span>{' '}
              {MAP_DATASET_ATTRIBUTION.boundaries}
            </div>
            <div className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3">
              <span className="text-slate-400">EO Reference Context:</span>{' '}
              {MAP_DATASET_ATTRIBUTION.eoContext}
            </div>
            <div className="rounded-xl border border-[#F2B84B]/40 bg-[#F2B84B]/10 p-3 flex items-start gap-2 text-[#fde68a]">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                All exported records carry explicit <code>isDemo</code> and{' '}
                <code>coordinateQuality</code> flags. Missing or cloud-occluded observations are preserved honestly rather than interpolated.
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
