import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { LifeBuoy } from 'lucide-react';
import { useAstraVoxData } from '../../context/AstraVoxDataContext';

export default function ResourceChart() {
  const { resources } = useAstraVoxData();

  return (
    <div className="astra-panel rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <LifeBuoy className="h-4 w-4 text-[#20B99A]" />
            <h2 className="font-display text-lg font-semibold text-white">
              Resource Availability Overview
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Available standby units vs. simulated active deployment
          </p>
        </div>
        <span className="rounded bg-[#101827] border border-slate-700 px-2 py-0.5 font-mono text-[10px] text-[#F2B84B]">
          DEMO DATA
        </span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={resources} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis allowDecimals={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#101827',
                border: '1px solid rgba(32,185,154,0.35)',
                borderRadius: '10px',
                color: '#f8fafc',
                fontSize: '12px'
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px', color: '#cbd5e1' }} />
            <Bar dataKey="available" name="Available (Demo)" fill="#20B99A" radius={[6, 6, 0, 0]} />
            <Bar dataKey="deployed" name="Deployed (Demo)" fill="#43C7D9" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
