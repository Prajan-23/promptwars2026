import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { ShieldAlert } from 'lucide-react';
import { useAstraVoxData } from '../../context/AstraVoxDataContext';

const BAR_COLORS = {
  'Severe Damage': '#E84B4B',
  'Moderate Damage': '#F2B84B',
  'Minor Damage': '#43C7D9',
  'No Visible Damage': '#20B99A',
  Unknown: '#94A3B8'
};

export default function SeverityChart() {
  const { damageDistribution } = useAstraVoxData();

  return (
    <div className="astra-panel rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-[#E84B4B]" />
            <h2 className="font-display text-lg font-semibold text-white">
              Damage Severity Distribution
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Preliminary simulated zone grading (not verified ground inspection)
          </p>
        </div>
        <span className="rounded bg-[#101827] border border-slate-700 px-2 py-0.5 font-mono text-[10px] text-[#F2B84B]">
          DEMO DATA
        </span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={damageDistribution} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="category"
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              interval={0}
              angle={-12}
              textAnchor="end"
              height={46}
            />
            <YAxis allowDecimals={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#101827',
                border: '1px solid rgba(67,199,217,0.35)',
                borderRadius: '10px',
                color: '#f8fafc',
                fontSize: '12px'
              }}
            />
            <Bar dataKey="count" name="Affected Zones (Demo)" radius={[6, 6, 0, 0]}>
              {damageDistribution.map((entry) => (
                <Cell key={entry.category} fill={BAR_COLORS[entry.category] || '#43C7D9'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
