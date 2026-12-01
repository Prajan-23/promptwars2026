import React from 'react';
import { CircleMarker } from 'react-leaflet';
import IncidentPopup from './IncidentPopup';

const SEVERITY_COLORS = {
  Severe: '#E84B4B',
  Moderate: '#F2B84B',
  Minor: '#43C7D9',
  Unknown: '#94A3B8'
};

export default function DisasterMarker({ incident, isSelected, onSelect }) {
  const color = SEVERITY_COLORS[incident.severity] || '#43C7D9';
  const radius = isSelected ? 12 : incident.inspectionPriority === 'High' ? 9 : 7;

  return (
    <CircleMarker
      center={[incident.lat, incident.lng]}
      radius={radius}
      pathOptions={{
        color: isSelected ? '#FFFFFF' : color,
        weight: isSelected ? 2.5 : 1.5,
        fillColor: color,
        fillOpacity: isSelected ? 0.85 : 0.65
      }}
      eventHandlers={{
        click: () => onSelect(incident)
      }}
    >
      <IncidentPopup incident={incident} />
    </CircleMarker>
  );
}
