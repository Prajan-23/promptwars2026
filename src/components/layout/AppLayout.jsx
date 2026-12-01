import React from 'react';
import DemoWarningBanner from './DemoWarningBanner';
import Navbar from './Navbar';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#101827] text-slate-100 astra-grid-bg">
      <DemoWarningBanner />
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-800/80 bg-[#101827]/95 py-6 px-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            <span className="font-display font-semibold text-white">ASTRAVOX — India Edition</span>{' '}
            · Independent Student Disaster Intelligence Prototype (No Official ISRO Affiliation)
          </div>
          <div className="font-mono text-[11px] text-[#F2B84B]">
            Decision-Support Prototype · All figures are DEMO DATA
          </div>
        </div>
      </footer>
    </div>
  );
}
