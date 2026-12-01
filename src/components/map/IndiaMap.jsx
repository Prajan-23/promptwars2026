import React, { useEffect } from 'react';
import { MapContainer, ScaleControl, TileLayer, useMap } from 'react-leaflet';
import BoundaryLayer from './BoundaryLayer';
import DisasterMarker from './DisasterMarker';
import ResourceLayer from './ResourceLayer';

function MapViewportController({ center, zoom }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, zoom, { duration: 0.9 });
  }, [map, center, zoom]);

  return null;
}

export default function IndiaMap({
  viewport,
  layers,
  boundaryGeoJson,
  incidents,
  selectedIncident,
  onSelectIncident,
  floodRegions,
  cycloneZones,
  landslideZones,
  roads,
  hospitals,
  shelters,
  rescueResources
}) {
  return (
    <div className="relative h-[480px] sm:h-[560px] w-full rounded-2xl overflow-hidden border border-[#43C7D9]/30 bg-[#0c1422]">
      <MapContainer
        center={viewport.center}
        zoom={viewport.zoom}
        scrollWheelZoom={true}
        className="h-full w-full z-10"
      >
        <MapViewportController center={viewport.center} zoom={viewport.zoom} />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ScaleControl position="bottomleft" metric={true} imperial={false} />

        <BoundaryLayer
          geojsonData={boundaryGeoJson}
          showStateCorridor={layers.stateCorridor}
          showDistricts={layers.districts}
        />

        <ResourceLayer
          layers={layers}
          floodRegions={floodRegions}
          cycloneZones={cycloneZones}
          landslideZones={landslideZones}
          roads={roads}
          hospitals={hospitals}
          shelters={shelters}
          rescueResources={rescueResources}
        />

        {layers.incidents &&
          incidents.map((incident) => (
            <DisasterMarker
              key={incident.id}
              incident={incident}
              isSelected={selectedIncident?.id === incident.id}
              onSelect={onSelectIncident}
            />
          ))}
      </MapContainer>

      <div className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-lg bg-[#101827]/90 border border-[#F2B84B]/40 px-2.5 py-1 font-mono text-[10px] text-[#fde68a] backdrop-blur-sm">
        DEMO GIS LAYERS · FICTIONAL TEST COORDINATES
      </div>
    </div>
  );
}
