'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, TooltipProps,
} from 'recharts';
import { TrafficDataPoint } from '@/lib/types';
import { Activity, TrendingUp } from 'lucide-react';

interface NetworkChartProps {
  data: TrafficDataPoint[];
}

function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-800 border border-dark-600/80 rounded-2xl p-3 shadow-2xl text-xs min-w-[160px] animate-scale-in">
      <p className="text-dark-400 font-medium mb-2.5 border-b border-dark-700 pb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 mb-1.5 last:mb-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
            <span className="text-dark-400 capitalize">{entry.name}</span>
          </div>
          <span className="text-white font-semibold tabular-nums">
            {Number(entry.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function NetworkChart({ data }: NetworkChartProps) {
  const display = data.slice(-12);
  const totalBlocked = display.reduce((s, d) => s + d.blocked, 0);
  const peakInbound = Math.max(...display.map(d => d.inbound));

  return (
    <div className="card h-full">
      {/* Header */}
      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="section-title">
            <Activity className="w-4 h-4 text-primary-400" />
            Network Traffic
          </h3>
          <p className="text-dark-500 text-xs mt-0.5">Last 12 hours — packets/sec</p>
        </div>
        <div className="flex items-center gap-3 xs:gap-4 flex-wrap">
          {[
            { label: 'Inbound', color: '#3b82f6', dash: false },
            { label: 'Outbound', color: '#22c55e', dash: false },
            { label: 'Blocked', color: '#ef4444', dash: true },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5 text-xs text-dark-400">
              <svg width="16" height="6">
                {item.dash
                  ? <line x1="0" y1="3" x2="16" y2="3" stroke={item.color} strokeWidth="1.5" strokeDasharray="3 2" />
                  : <line x1="0" y1="3" x2="16" y2="3" stroke={item.color} strokeWidth="2" />}
              </svg>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-dark-900/60 rounded-xl px-3 py-2 flex items-center gap-2">
          <TrendingUp className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
          <div>
            <p className="text-[10px] text-dark-500">Peak Inbound</p>
            <p className="text-xs font-semibold text-white tabular-nums">{peakInbound.toLocaleString()}/s</p>
          </div>
        </div>
        <div className="bg-dark-900/60 rounded-xl px-3 py-2 flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500/30 flex items-center justify-center flex-shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
          </div>
          <div>
            <p className="text-[10px] text-dark-500">Blocked (12h)</p>
            <p className="text-xs font-semibold text-red-400 tabular-nums">{totalBlocked.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={display} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
          <defs>
            {[
              { id: 'inbound', color: '#3b82f6' },
              { id: 'outbound', color: '#22c55e' },
              { id: 'blocked', color: '#ef4444' },
            ].map(({ id, color }) => (
              <linearGradient key={id} id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

          <XAxis
            dataKey="time"
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)}
          />

          <Tooltip content={<CustomTooltip />} />

          <Area type="monotone" dataKey="inbound"  stroke="#3b82f6" strokeWidth={2} fill="url(#grad-inbound)"  name="Inbound"  dot={false} activeDot={{ r: 4, fill: '#3b82f6', strokeWidth: 0 }} />
          <Area type="monotone" dataKey="outbound" stroke="#22c55e" strokeWidth={2} fill="url(#grad-outbound)" name="Outbound" dot={false} activeDot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }} />
          <Area type="monotone" dataKey="blocked"  stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4 2" fill="url(#grad-blocked)"  name="Blocked"  dot={false} activeDot={{ r: 4, fill: '#ef4444', strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
