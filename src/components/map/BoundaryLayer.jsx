import React from 'react';
import { GeoJSON } from 'react-leaflet';

export default function BoundaryLayer({ geojsonData, showStateCorridor, showDistricts }) {
  if (!geojsonData || (!showStateCorridor && !showDistricts)) {
    return null;
  }

  const filteredFeatures = geojsonData.features.filter((feature) => {
    const level = feature.properties?.level;
    if (level === 'State Corridor') return showStateCorridor;
    if (level === 'District') return showDistricts;
    return false;
  });

  if (filteredFeatures.length === 0) return null;

  const filteredGeoJson = {
    ...geojsonData,
    features: filteredFeatures
  };

  return (
    <GeoJSON
      key={`${showStateCorridor}-${showDistricts}`}
      data={filteredGeoJson}
      style={(feature) => {
        const isState = feature.properties?.level === 'State Corridor';
        return {
          color: isState ? '#43C7D9' : '#20B99A',
          weight: isState ? 2 : 1.3,
          dashArray: isState ? '6 4' : '3 3',
          fillColor: isState ? '#43C7D9' : '#20B99A',
          fillOpacity: isState ? 0.04 : 0.07
        };
      }}
      onEachFeature={(feature, layer) => {
        const props = feature.properties || {};
        layer.bindTooltip(
          `${props.name || 'Boundary'} (${props.level || 'Sample'}) — Demo Boundary`,
          { sticky: true }
        );
      }}
    />
  );
}
