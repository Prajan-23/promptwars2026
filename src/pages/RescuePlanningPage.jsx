import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Ambulance,
  Building2,
  CheckCircle2,
  LifeBuoy,
  Route,
  ShieldCheck,
  Ship,
  Stethoscope,
  Users
} from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import { useAstraVoxData } from '../context/AstraVoxDataContext';

export default function RescuePlanningPage() {
  const {
    supplyPool,
    facilities,
    rescueAllocations,
    updateAllocationField,
    humanApproval,
    submitHumanApproval,
    formatIndianNumber
  } = useAstraVoxData();

  const [reviewerName, setReviewerName] = useState(humanApproval.reviewerName || '');
  const [reviewNotes, setReviewNotes] = useState(humanApproval.notes || '');

  const totalsAllocated = useMemo(() => {
    return rescueAllocations.reduce(
      (acc, p) => ({
        teams: acc.teams + p.recommendedTeams,
        boats: acc.boats + p.recommendedBoats,
        ambulances: acc.ambulances + p.recommendedAmbulances,
        medicalKits: acc.medicalKits + p.recommendedMedicalKits,
        foodPacks: acc.foodPacks + p.recommendedFoodPacks
      }),
      { teams: 0, boats: 0, ambulances: 0, medicalKits: 0, foodPacks: 0 }
    );
  }, [rescueAllocations]);

  const poolExceeded =
    totalsAllocated.teams > supplyPool.rescueTeams.available ||
    totalsAllocated.boats > supplyPool.rescueBoats.available ||
    totalsAllocated.ambulances > supplyPool.ambulances.available ||
    totalsAllocated.medicalKits > supplyPool.medicalKits.available ||
    totalsAllocated.foodPacks > supplyPool.foodSupplies.available;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#20B99A]/35 bg-[#20B99A]/10 px-3 py-1 font-mono text-[11px] text-[#6ee7b7] mb-2">
            <LifeBuoy className="h-3.5 w-3.5" />
            PAGE 7 · EMERGENCY RESCUE PLANNING · DECISION SUPPORT ONLY
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Emergency Rescue & Resource Staging Planner
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Advisory allocation across prioritised Tamil Nadu sectors. Requires human coordinator approval and never triggers real emergency dispatch.
          </p>
        </div>

        <StatusBadge
          label={humanApproval.status}
          tone={
            humanApproval.status.includes('Approved')
              ? 'Safe'
              : humanApproval.status.includes('Revision')
              ? 'Severe'
              : 'Amber'
          }
        />
      </div>

      {/* Explicit Decision-Support Boundary Banner */}
      <div className="rounded-xl border border-[#F2B84B]/40 bg-[#F2B84B]/10 px-4 py-3 flex items-start gap-2.5 text-xs text-[#fde68a]">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
        <span>
          <strong>Decision-Support Notice:</strong> All unit counts, food/medical inventories, hospital beds, and routes below are <strong>SIMULATED DATA</strong>. ASTRAVOX does not connect to live 108/NDRF dispatch networks or issue autonomous commands.
        </span>
      </div>

      {/* Simulated Resource Pool Overview */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="astra-panel rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{supplyPool.rescueTeams.label}</div>
            <div className="font-display text-xl font-bold text-white mt-0.5 tabular-nums">
              {totalsAllocated.teams} / {supplyPool.rescueTeams.available} {supplyPool.rescueTeams.unit}
            </div>
          </div>
          <Users className="h-5 w-5 text-[#43C7D9]" />
        </div>

        <div className="astra-panel rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{supplyPool.rescueBoats.label}</div>
            <div className="font-display text-xl font-bold text-white mt-0.5 tabular-nums">
              {totalsAllocated.boats} / {supplyPool.rescueBoats.available} {supplyPool.rescueBoats.unit}
            </div>
          </div>
          <Ship className="h-5 w-5 text-[#20B99A]" />
        </div>

        <div className="astra-panel rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{supplyPool.ambulances.label}</div>
            <div className="font-display text-xl font-bold text-white mt-0.5 tabular-nums">
              {totalsAllocated.ambulances} / {supplyPool.ambulances.available} {supplyPool.ambulances.unit}
            </div>
          </div>
          <Ambulance className="h-5 w-5 text-[#E84B4B]" />
        </div>

        <div className="astra-panel rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{supplyPool.medicalKits.label}</div>
            <div className="font-display text-xl font-bold text-white mt-0.5 tabular-nums">
              {totalsAllocated.medicalKits} / {supplyPool.medicalKits.available} {supplyPool.medicalKits.unit}
            </div>
          </div>
          <Stethoscope className="h-5 w-5 text-[#43C7D9]" />
        </div>

        <div className="astra-panel rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{supplyPool.foodSupplies.label}</div>
            <div className="font-display text-xl font-bold text-white mt-0.5 tabular-nums">
              {formatIndianNumber(totalsAllocated.foodPacks)} /{' '}
              {formatIndianNumber(supplyPool.foodSupplies.available)} {supplyPool.foodSupplies.unit}
            </div>
          </div>
          <Building2 className="h-5 w-5 text-[#F2B84B]" />
        </div>

        <div className="astra-panel rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">{supplyPool.drinkingWater.label}</div>
            <div className="font-display text-xl font-bold text-white mt-0.5 tabular-nums">
              {formatIndianNumber(supplyPool.drinkingWater.available)} {supplyPool.drinkingWater.unit}
            </div>
          </div>
          <CheckCircle2 className="h-5 w-5 text-[#20B99A]" />
        </div>
      </section>

      {poolExceeded && (
        <div className="rounded-xl border border-[#E84B4B] bg-[#E84B4B]/15 px-4 py-2.5 text-xs text-[#fca5a5]">
          Warning: Draft allocation exceeds one or more simulated available pools. Reduce unit counts before approving.
        </div>
      )}

      {/* Prioritised Sector Allocations */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-white">
          Prioritised Incident Allocations & Explanations (Simulated Draft)
        </h2>

        <div className="grid gap-4 lg:grid-cols-2">
          {rescueAllocations.map((plan) => (
            <div key={plan.id} className="astra-panel rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] text-[#43C7D9]">
                    PRIORITY #{plan.rank} · {plan.zoneCode} · {plan.district}, {plan.state}
                  </span>
                  <h3 className="font-display text-base font-bold text-white mt-0.5">
                    {plan.areaName}
                  </h3>
                  <div className="text-[11px] text-slate-400">
                    Est. Population Exposed: {formatIndianNumber(plan.estPopulation)}
                  </div>
                </div>
                <StatusBadge label={plan.priority} tone={plan.priority} />
              </div>

              {/* Editable Simulated Resource Draft Inputs */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                {[
                  { key: 'recommendedTeams', label: 'Squads' },
                  { key: 'recommendedBoats', label: 'Boats' },
                  { key: 'recommendedAmbulances', label: 'Ambulances' },
                  { key: 'recommendedMedicalKits', label: 'Med Kits' },
                  { key: 'recommendedFoodPacks', label: 'Food Packs' }
                ].map((field) => (
                  <label
                    key={field.key}
                    className="rounded-lg bg-[#101827]/85 border border-slate-700/75 p-2 block"
                  >
                    <span className="text-[10px] text-slate-400 block">{field.label}</span>
                    <input
                      type="number"
                      min="0"
                      value={plan[field.key]}
                      onChange={(e) => updateAllocationField(plan.id, field.key, e.target.value)}
                      className="mt-1 w-full bg-transparent font-mono text-sm font-bold text-[#43C7D9] focus:outline-none"
                    />
                  </label>
                ))}
              </div>

              <div className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3 space-y-1.5 text-xs">
                <div>
                  <span className="text-slate-400">Nearest Hospital:</span>{' '}
                  <span className="text-slate-200">{plan.nearestHospital}</span>
                </div>
                <div>
                  <span className="text-slate-400">Nearest Shelter:</span>{' '}
                  <span className="text-slate-200">{plan.nearestShelter}</span>
                </div>
                <div>
                  <span className="text-slate-400">Recommended Route:</span>{' '}
                  <span className="text-[#20B99A]">{plan.recommendedRoute}</span>
                </div>
                <div className="text-[11px] text-slate-300 pt-1 border-t border-slate-800">
                  <span className="text-[#43C7D9] font-semibold">Why Recommended:</span>{' '}
                  {plan.explanation}
                </div>
                <div className="text-[11px] text-[#fde68a]">
                  <span className="font-semibold">Limitation:</span> {plan.limitation}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hospitals, Shelters & Road Accessibility */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="astra-panel rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-semibold text-white">
            Hospitals (Simulated Capacity)
          </h2>
          <div className="space-y-2 text-xs">
            {facilities.hospitals.map((h) => (
              <div key={h.id} className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3">
                <div className="font-semibold text-white">{h.name}</div>
                <div className="text-[11px] text-slate-400">
                  {h.district} · {h.distanceKm} km · {h.bedsAvailable} simulated beds
                </div>
                <div className="text-[11px] text-[#20B99A] mt-0.5">{h.accessStatus}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="astra-panel rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-semibold text-white">
            Emergency Shelters (Simulated)
          </h2>
          <div className="space-y-2 text-xs">
            {facilities.shelters.map((s) => (
              <div key={s.id} className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3">
                <div className="font-semibold text-white">{s.name}</div>
                <div className="text-[11px] text-slate-400">
                  {s.district} · {s.distanceKm} km · {formatIndianNumber(s.capacityRemaining)} capacity
                </div>
                <div className="text-[11px] text-[#43C7D9] mt-0.5">{s.status}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="astra-panel rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Route className="h-4 w-4 text-[#F2B84B]" />
            <h2 className="font-display text-base font-semibold text-white">
              Road Accessibility Status
            </h2>
          </div>
          <div className="space-y-2 text-xs">
            {facilities.roads.map((r) => (
              <div key={r.id} className="rounded-xl bg-[#101827]/80 border border-slate-700/70 p-3 space-y-1">
                <div className="font-semibold text-white">{r.corridor}</div>
                <div className="font-mono text-[10px] text-[#F2B84B]">{r.status}</div>
                <div className="text-[11px] text-slate-300">{r.guidance}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mandatory Human-in-the-Loop Approval Gate */}
      <section className="astra-panel rounded-2xl p-6 border border-[#20B99A]/35 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#20B99A]" />
            <h2 className="font-display text-lg font-bold text-white">
              Mandatory Human Review & Approval Gate
            </h2>
          </div>
          {humanApproval.updatedAtIst && (
            <span className="font-mono text-xs text-[#43C7D9]">
              Last Action: {humanApproval.updatedAtIst}
            </span>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Reviewing Coordinator Name / Role
            </label>
            <input
              type="text"
              placeholder="e.g., Duty Coordinator — Chennai Control Room (Demo)"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#101827] px-3 py-2 text-xs text-white focus:border-[#43C7D9] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Human Review Notes / Field Verification Conditions
            </label>
            <input
              type="text"
              placeholder="e.g., Approved staging at Guindy Hub; verify bridge safety before heavy convoy."
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#101827] px-3 py-2 text-xs text-white focus:border-[#43C7D9] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={poolExceeded}
            onClick={() =>
              submitHumanApproval('Approved (Simulation)', reviewerName, reviewNotes)
            }
            className="inline-flex items-center gap-2 rounded-xl bg-[#20B99A] px-4 py-2.5 text-xs font-semibold text-[#101827] hover:bg-[#34d3b3] disabled:opacity-40 transition-colors"
          >
            <CheckCircle2 className="h-4 w-4" />
            Approve Advisory Plan (Simulation)
          </button>

          <button
            type="button"
            onClick={() =>
              submitHumanApproval('Revision Requested', reviewerName, reviewNotes)
            }
            className="inline-flex items-center gap-2 rounded-xl border border-[#F2B84B]/50 bg-[#F2B84B]/10 px-4 py-2.5 text-xs font-semibold text-[#fde68a] hover:bg-[#F2B84B]/20 transition-colors"
          >
            Request Revision / Hold
          </button>
        </div>
      </section>
    </div>
  );
}
