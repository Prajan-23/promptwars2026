import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, Orbit, X, LayoutDashboard, Home, Map, Camera, ShieldAlert, Bot, LifeBuoy, FileSpreadsheet } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home, activePhase: true },
  { label: 'Command Center', to: '/dashboard', icon: LayoutDashboard, activePhase: true },
  { label: 'GIS Map', to: '/map', icon: Map, activePhase: true },
  { label: 'Imagery', to: '/imagery', icon: Camera, activePhase: true },
  { label: 'Damage', to: '/damage', icon: ShieldAlert, activePhase: true },
  { label: 'AI Agents', to: '/agents', icon: Bot, activePhase: true },
  { label: 'Rescue Plan', to: '/rescue', icon: LifeBuoy, activePhase: true },
  { label: 'Reports', to: '/reports', icon: FileSpreadsheet, activePhase: true }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#43C7D9]/20 bg-[#101827]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#43C7D9]/40 bg-[#162235] shadow-glowCyan">
            <Orbit className="h-5 w-5 text-[#43C7D9] group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-wider text-white">
                ASTRAVOX
              </span>
              <span className="rounded border border-[#20B99A]/40 bg-[#20B99A]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#20B99A]">
                INDIA EDITION
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Intelligence Above. Impact Below.
            </p>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#43C7D9]/15 text-[#43C7D9] border border-[#43C7D9]/40'
                      : item.activePhase
                      ? 'text-slate-200 hover:bg-[#1D293B] hover:text-white border border-transparent'
                      : 'text-slate-400 hover:bg-[#1D293B]/60 hover:text-slate-200 border border-transparent'
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
                {!item.activePhase && (
                  <span className="font-mono text-[9px] text-slate-500">P2</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#43C7D9] px-3.5 py-2 text-xs font-semibold text-[#101827] hover:bg-[#5ed3e3] transition-colors"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Open Dashboard
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-slate-700 bg-[#162235] p-2 text-slate-200 hover:border-[#43C7D9]/50"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="xl:hidden border-t border-slate-800 bg-[#162235] px-4 py-3 space-y-1"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[#43C7D9]/15 text-[#43C7D9] border border-[#43C7D9]/35'
                      : 'text-slate-200 hover:bg-[#1D293B]'
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </span>
                {!item.activePhase && (
                  <span className="rounded bg-[#101827] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    Phase 2
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
