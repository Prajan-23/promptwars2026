import React from 'react';
import { Layers } from 'lucide-react';

const LAYER_ITEMS = [
  { key: 'stateCorridor', label: 'Corridor Boundary (GeoJSON)', color: '#43C7D9' },
  { key: 'districts', label: 'District Boundaries (Sample)', color: '#20B99A' },
  { key: 'incidents', label: 'Disaster Incidents', color: '#E84B4B' },
  { key: 'floodRegions', label: 'Flood Regions', color: '#38BDF8' },
  { key: 'cycloneZones', label: 'Cyclone Zones', color: '#F2B84B' },
  { key: 'landslides', label: 'Landslide Zones', color: '#FB923C' },
  { key: 'roads', label: 'Roads & Infrastructure', color: '#E84B4B' },
  { key: 'hospitals', label: 'Hospitals (Demo)', color: '#10B981' },
  { key: 'shelters', label: 'Emergency Shelters (Demo)', color: '#A855F7' },
  { key: 'rescueResources', label: 'Rescue Resources (Sim)', color: '#43C7D9' }
];

export default function MapLayerControl({ layers, onToggleLayer }) {
  return (
    <div className="astra-panel rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#43C7D9]" />
          <h2 className="font-display text-sm font-semibold text-white">GIS Map Layers</h2>
        </div>
        <span className="font-mono text-[10px] text-[#F2B84B]">MODULAR</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
        {LAYER_ITEMS.map((item) => {
          const checked = Boolean(layers[item.key]);
          return (
            <label
              key={item.key}
              className="flex items-center justify-between gap-2 rounded-lg bg-[#101827]/75 border border-slate-700/70 px-2.5 py-1.5 text-xs text-slate-200 cursor-pointer hover:border-[#43C7D9]/45 transition-colors"
            >
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleLayer(item.key)}
                  className="accent-[#43C7D9] rounded"
                />
                <span>{item.label}</span>
              </span>
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}
