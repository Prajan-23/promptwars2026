import React from 'react';
import {
  Activity,
  AlertOctagon,
  Ambulance,
  Bot,
  Building2,
  Car,
  MapPin,
  Route,
  Ship,
  ShieldAlert,
  Users,
  UserCheck
} from 'lucide-react';
import TelemetryCard from '../ui/TelemetryCard';
import { useAstraVoxData } from '../../context/AstraVoxDataContext';

export default function KpiGrid() {
  const { metrics } = useAstraVoxData();

  const cards = [
    {
      label: 'Total Active Incidents',
      value: metrics.activeIncidents,
      sublabel: 'Active disaster events',
      icon: AlertOctagon,
      accent: 'red'
    },
    {
      label: 'Total Affected Locations',
      value: metrics.affectedLocations,
      sublabel: 'Monitored demo sectors',
      icon: MapPin,
      accent: 'cyan'
    },
    {
      label: 'Estimated Affected Population',
      value: metrics.estimatedPopulation,
      sublabel: 'Estimated residents exposed',
      icon: Users,
      accent: 'amber'
    },
    {
      label: 'Detected Buildings',
      value: metrics.detectedBuildings,
      sublabel: 'Simulated CV detections',
      icon: Building2,
      accent: 'cyan'
    },
    {
      label: 'Detected Vehicles',
      value: metrics.detectedVehicles,
      sublabel: 'Simulated CV detections',
      icon: Car,
      accent: 'cyan'
    },
    {
      label: 'Detected People',
      value: metrics.detectedPeople,
      sublabel: 'Simulated CV detections',
      icon: UserCheck,
      accent: 'amber'
    },
    {
      label: 'Roads Flagged for Inspection',
      value: metrics.roadsFlagged,
      sublabel: 'Corridor segments marked',
      icon: Route,
      accent: 'amber'
    },
    {
      label: 'High-Priority Disaster Zones',
      value: metrics.highPriorityZones,
      sublabel: 'Urgent attention zones',
      icon: ShieldAlert,
      accent: 'red'
    },
    {
      label: 'Available Rescue Teams',
      value: metrics.availableRescueTeams,
      sublabel: 'Ready squads in pool',
      icon: Activity,
      accent: 'teal'
    },
    {
      label: 'Available Ambulances',
      value: metrics.availableAmbulances,
      sublabel: 'Medical transport units',
      icon: Ambulance,
      accent: 'teal'
    },
    {
      label: 'Available Rescue Boats',
      value: metrics.availableRescueBoats,
      sublabel: 'Watercraft ready',
      icon: Ship,
      accent: 'teal'
    },
    {
      label: 'Active AI Agents',
      value: `${metrics.activeAiAgents} / 5`,
      sublabel: 'Simulated agent pipeline',
      icon: Bot,
      accent: 'cyan'
    }
  ];

  return (
    <section aria-label="Command Center Key Metrics">
      <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {cards.map((card) => (
          <TelemetryCard key={card.label} {...card} />
        ))}
      </div>
    </section>
  );
}
