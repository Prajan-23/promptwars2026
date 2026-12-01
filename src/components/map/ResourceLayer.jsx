import React from 'react';
import { Circle, CircleMarker, Polygon, Polyline, Popup } from 'react-leaflet';

export default function ResourceLayer({
  layers,
  floodRegions,
  cycloneZones,
  landslideZones,
  roads,
  hospitals,
  shelters,
  rescueResources
}) {
  return (
    <>
      {layers.floodRegions &&
        floodRegions.map((region) => (
          <Polygon
            key={region.id}
            positions={region.coords}
            pathOptions={{
              color: '#38BDF8',
              weight: 1.5,
              fillColor: '#0284C7',
              fillOpacity: 0.28
            }}
          >
            <Popup>
              <div className="text-xs text-slate-100 space-y-1">
                <div className="font-bold text-[#43C7D9]">{region.name}</div>
                <div>
                  {region.district}, {region.state} · {region.areaHectares} ha
                </div>
                <div className="font-mono text-[10px] text-[#F2B84B]">DEMO FLOOD EXTENT</div>
              </div>
            </Popup>
          </Polygon>
        ))}

      {layers.cycloneZones &&
        cycloneZones.map((zone) => (
          <Circle
            key={zone.id}
            center={zone.center}
            radius={zone.radiusMeters}
            pathOptions={{
              color: '#F2B84B',
              weight: 1.5,
              dashArray: '5 5',
              fillColor: '#F2B84B',
              fillOpacity: 0.12
            }}
          >
            <Popup>
              <div className="text-xs text-slate-100 space-y-1">
                <div className="font-bold text-[#F2B84B]">{zone.name}</div>
                <div>{zone.note}</div>
              </div>
            </Popup>
          </Circle>
        ))}

      {layers.landslides &&
        landslideZones.map((zone) => (
          <Circle
            key={zone.id}
            center={zone.center}
            radius={zone.radiusMeters}
            pathOptions={{
              color: '#FB923C',
              weight: 1.5,
              fillColor: '#EA580C',
              fillOpacity: 0.18
            }}
          >
            <Popup>
              <div className="text-xs text-slate-100 space-y-1">
                <div className="font-bold text-[#FB923C]">{zone.name}</div>
                <div>{zone.state} · Sample Slope Hazard Radius</div>
              </div>
            </Popup>
          </Circle>
        ))}

      {layers.roads &&
        roads.map((road) => {
          const isImpassable = road.status.includes('Impassable');
          const color = isImpassable
            ? '#E84B4B'
            : road.status.includes('Caution')
            ? '#F2B84B'
            : '#20B99A';
          return (
            <Polyline
              key={road.id}
              positions={road.coords}
              pathOptions={{ color, weight: 4, opacity: 0.85 }}
            >
              <Popup>
                <div className="text-xs text-slate-100 space-y-1">
                  <div className="font-bold text-white">{road.name}</div>
                  <div>Status: {road.status}</div>
                  <div>Segment Length: {road.lengthKm} km (Demo)</div>
                </div>
              </Popup>
            </Polyline>
          );
        })}

      {layers.hospitals &&
        hospitals.map((hospital) => (
          <CircleMarker
            key={hospital.id}
            center={[hospital.lat, hospital.lng]}
            radius={6}
            pathOptions={{
              color: '#FFFFFF',
              weight: 1.5,
              fillColor: '#10B981',
              fillOpacity: 0.9
            }}
          >
            <Popup>
              <div className="text-xs text-slate-100 space-y-1">
                <div className="font-mono text-[10px] text-[#20B99A]">HOSPITAL (DEMO)</div>
                <div className="font-bold text-white">{hospital.name}</div>
                <div>
                  {hospital.district}, {hospital.state}
                </div>
                <div>Simulated Bed Capacity: {hospital.capacityBeds}</div>
              </div>
            </Popup>
          </CircleMarker>
        ))}

      {layers.shelters &&
        shelters.map((shelter) => (
          <CircleMarker
            key={shelter.id}
            center={[shelter.lat, shelter.lng]}
            radius={6}
            pathOptions={{
              color: '#FFFFFF',
              weight: 1.5,
              fillColor: '#A855F7',
              fillOpacity: 0.9
            }}
          >
            <Popup>
              <div className="text-xs text-slate-100 space-y-1">
                <div className="font-mono text-[10px] text-purple-300">EMERGENCY SHELTER (DEMO)</div>
                <div className="font-bold text-white">{shelter.name}</div>
                <div>
                  {shelter.district}, {shelter.state}
                </div>
                <div>Capacity: {shelter.capacityPeople.toLocaleString('en-IN')} people</div>
              </div>
            </Popup>
          </CircleMarker>
        ))}

      {layers.rescueResources &&
        rescueResources.map((res) => (
          <CircleMarker
            key={res.id}
            center={[res.lat, res.lng]}
            radius={6}
            pathOptions={{
              color: '#101827',
              weight: 1.5,
              fillColor: '#43C7D9',
              fillOpacity: 0.95
            }}
          >
            <Popup>
              <div className="text-xs text-slate-100 space-y-1">
                <div className="font-mono text-[10px] text-[#43C7D9]">RESCUE RESOURCE (SIMULATED)</div>
                <div className="font-bold text-white">{res.name}</div>
                <div>
                  {res.resourceType} · {res.units}
                </div>
                <div>
                  {res.district}, {res.state}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
    </>
  );
}
