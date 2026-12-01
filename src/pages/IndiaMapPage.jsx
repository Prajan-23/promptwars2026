import React, { useMemo, useState } from 'react';
import { Compass, Filter, Globe2, RotateCcw } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import IndiaMap from '../components/map/IndiaMap';
import MapLayerControl from '../components/map/MapLayerControl';
import MapLegend from '../components/map/MapLegend';
import GeographicSummary from '../components/map/GeographicSummary';
import {
  CORRIDOR_BOUNDARIES_GEOJSON,
  CYCLONE_ZONES,
  FLOOD_REGIONS,
  HOSPITALS_DATA,
  INDIA_DISASTER_RECORDS,
  INFRASTRUCTURE_ROADS,
  LANDSLIDE_ZONES,
  MAP_DATASET_ATTRIBUTION,
  MAP_PRESETS,
  RESCUE_RESOURCES_GEO,
  SHELTERS_DATA
} from '../data/indiaMapData';

const INITIAL_LAYERS = {
  stateCorridor: true,
  districts: true,
  incidents: true,
  floodRegions: true,
  cycloneZones: true,
  landslides: true,
  roads: true,
  hospitals: true,
  shelters: true,
  rescueResources: true
};

export default function IndiaMapPage() {
  const [viewport, setViewport] = useState(MAP_PRESETS.chennaiCorridor);
  const [layers, setLayers] = useState(INITIAL_LAYERS);
  const [disasterTypeFilter, setDisasterTypeFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [selectedIncident, setSelectedIncident] = useState(INDIA_DISASTER_RECORDS[0]);

  const statesList = useMemo(
    () => ['All', ...Array.from(new Set(INDIA_DISASTER_RECORDS.map((r) => r.state)))],
    []
  );

  const disasterTypesList = useMemo(
    () => ['All', ...Array.from(new Set(INDIA_DISASTER_RECORDS.map((r) => r.disasterType)))],
    []
  );

  const districtsList = useMemo(() => {
    const source =
      stateFilter === 'All'
        ? INDIA_DISASTER_RECORDS
        : INDIA_DISASTER_RECORDS.filter((r) => r.state === stateFilter);
    return ['All', ...Array.from(new Set(source.map((r) => r.district)))];
  }, [stateFilter]);

  const filteredIncidents = useMemo(() => {
    return INDIA_DISASTER_RECORDS.filter((item) => {
      if (disasterTypeFilter !== 'All' && item.disasterType !== disasterTypeFilter) return false;
      if (stateFilter !== 'All' && item.state !== stateFilter) return false;
      if (districtFilter !== 'All' && item.district !== districtFilter) return false;
      return true;
    });
  }, [disasterTypeFilter, stateFilter, districtFilter]);

  const handleToggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleStateChange = (newState) => {
    setStateFilter(newState);
    setDistrictFilter('All');
    if (newState === 'All') {
      setViewport(MAP_PRESETS.indiaOverview);
    } else if (newState === 'Tamil Nadu') {
      setViewport(MAP_PRESETS.chennaiCorridor);
    } else {
      const match = INDIA_DISASTER_RECORDS.find((r) => r.state === newState);
      if (match) {
        setViewport({
          id: `state-${newState}`,
          label: newState,
          center: [match.lat, match.lng],
          zoom: 8
        });
        setSelectedIncident(match);
      }
    }
  };

  const handleResetFilters = () => {
    setDisasterTypeFilter('All');
    setStateFilter('All');
    setDistrictFilter('All');
    setViewport(MAP_PRESETS.chennaiCorridor);
    setSelectedIncident(INDIA_DISASTER_RECORDS[0]);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#43C7D9]/35 bg-[#43C7D9]/10 px-3 py-1 font-mono text-[11px] text-[#43C7D9] mb-2">
            <Compass className="h-3.5 w-3.5" />
            PAGE 3 · INDIA DISASTER MONITORING MAP · REACT LEAFLET GIS
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            India Disaster Monitoring & GIS Layer Map
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Modular OpenStreetMap + GeoJSON workspace for Tamil Nadu corridor & pan-India demo profiles (GPS-free).
          </p>
        </div>

        {/* Preset Region Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {Object.values(MAP_PRESETS).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setViewport(preset)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors ${
                viewport.id === preset.id
                  ? 'bg-[#43C7D9] text-[#101827] font-semibold'
                  : 'border border-slate-700 bg-[#162235] text-slate-200 hover:border-[#43C7D9]/50'
              }`}
            >
              <Globe2 className="h-3.5 w-3.5" />
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Toolbar */}
      <section className="astra-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 font-mono text-xs text-[#43C7D9]">
            <Filter className="h-3.5 w-3.5" />
            Filters:
          </div>

          <select
            aria-label="Filter by Indian state"
            value={stateFilter}
            onChange={(e) => handleStateChange(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-200 focus:border-[#43C7D9] focus:outline-none"
          >
            {statesList.map((st) => (
              <option key={st} value={st}>
                {st === 'All' ? 'All States (India)' : st}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by district"
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-200 focus:border-[#43C7D9] focus:outline-none"
          >
            {districtsList.map((dist) => (
              <option key={dist} value={dist}>
                {dist === 'All' ? 'All Districts' : dist}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by disaster type"
            value={disasterTypeFilter}
            onChange={(e) => setDisasterTypeFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-200 focus:border-[#43C7D9] focus:outline-none"
          >
            {disasterTypesList.map((dt) => (
              <option key={dt} value={dt}>
                {dt === 'All' ? 'All Disaster Types' : dt}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleResetFilters}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#101827] px-3 py-1.5 text-xs text-slate-300 hover:border-[#43C7D9]/50 hover:text-white transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset View
        </button>
      </section>

      {/* Main Map + Layer & Legend Sidebar */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-9 space-y-5">
          <IndiaMap
            viewport={viewport}
            layers={layers}
            boundaryGeoJson={CORRIDOR_BOUNDARIES_GEOJSON}
            incidents={filteredIncidents}
            selectedIncident={selectedIncident}
            onSelectIncident={(inc) => {
              setSelectedIncident(inc);
              setViewport({
                id: inc.id,
                label: inc.name,
                center: [inc.lat, inc.lng],
                zoom: 12
              });
            }}
            floodRegions={FLOOD_REGIONS}
            cycloneZones={CYCLONE_ZONES}
            landslideZones={LANDSLIDE_ZONES}
            roads={INFRASTRUCTURE_ROADS}
            hospitals={HOSPITALS_DATA}
            shelters={SHELTERS_DATA}
            rescueResources={RESCUE_RESOURCES_GEO}
          />

          <GeographicSummary
            selectedIncident={selectedIncident}
            filteredCount={filteredIncidents.length}
            totalCount={INDIA_DISASTER_RECORDS.length}
            attribution={MAP_DATASET_ATTRIBUTION}
          />
        </div>

        <aside className="lg:col-span-3 space-y-5">
          <MapLayerControl layers={layers} onToggleLayer={handleToggleLayer} />
          <MapLegend />

          {/* Quick Clickable Incident List */}
          <div className="astra-panel rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-white">
                Inspection Queue ({filteredIncidents.length})
              </h2>
              <span className="font-mono text-[10px] text-[#F2B84B]">DEMO</span>
            </div>
            <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
              {filteredIncidents.map((inc) => {
                const active = selectedIncident?.id === inc.id;
                return (
                  <button
                    key={inc.id}
                    type="button"
                    onClick={() => {
                      setSelectedIncident(inc);
                      setViewport({
                        id: inc.id,
                        label: inc.name,
                        center: [inc.lat, inc.lng],
                        zoom: 11
                      });
                    }}
                    className={`w-full text-left rounded-lg border px-2.5 py-2 text-xs transition-colors ${
                      active
                        ? 'border-[#43C7D9] bg-[#43C7D9]/15 text-white'
                        : 'border-slate-700/70 bg-[#101827]/75 text-slate-300 hover:border-[#43C7D9]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-[#43C7D9]">{inc.id}</span>
                      <span className="font-mono text-[10px] text-slate-400">{inc.severity}</span>
                    </div>
                    <div className="font-medium truncate mt-0.5">{inc.name}</div>
                    <div className="text-[10px] text-slate-400">
                      {inc.district}, {inc.state}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
