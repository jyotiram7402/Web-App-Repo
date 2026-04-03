'use client';

import { NetworkStats, Alert } from '@/lib/types';
import StatsCard from './StatsCard';
import NetworkChart from './NetworkChart';
import AlertTable from './AlertTable';
import ThreatMap from './ThreatMap';
import {
  Shield, AlertTriangle, Activity, Lock, Zap, Server,
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  stats: NetworkStats;
  recentAlerts: Alert[];
}

const formatBytes = (bytes: number): string => {
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`;
  if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
  return `${(bytes / 1e3).toFixed(1)} KB`;
};

const noop = async () => {};

export default function Dashboard({ stats, recentAlerts }: DashboardProps) {
  return (
    <div className="space-y-5 sm:space-y-6">

      {/* ── Stats grid ────────────────────────────────────────────────── */}
      {/* xs: 2 cols | sm: 3 cols | lg: 6 cols */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {[
          { title: 'Total Packets',   value: stats.totalPackets.toLocaleString(),       icon: <Activity className="w-5 h-5" />, color: 'blue'   as const, trend: 'Last 24h',        delay: 0   },
          { title: 'Data Volume',     value: formatBytes(stats.totalBytes),              icon: <Server className="w-5 h-5" />,   color: 'green'  as const, trend: 'Transferred',      delay: 50  },
          { title: 'Active Conns',    value: stats.activeConnections.toString(),         icon: <Zap className="w-5 h-5" />,      color: 'yellow' as const, trend: 'Live now',         delay: 100 },
          { title: 'Blocked',         value: stats.blockedAttempts.toString(),           icon: <Lock className="w-5 h-5" />,     color: 'red'    as const, trend: 'Attempts',         delay: 150, trendDir: 'down' as const },
          { title: 'Alerts Today',    value: stats.alertsToday.toString(),               icon: <AlertTriangle className="w-5 h-5" />, color: 'yellow' as const, trend: `${stats.criticalAlerts} critical`, delay: 200, trendDir: stats.criticalAlerts > 0 ? 'up' as const : 'neutral' as const },
          { title: 'Threat Score',    value: stats.criticalAlerts > 3 ? 'HIGH' : stats.criticalAlerts > 0 ? 'MED' : 'LOW', icon: <Shield className="w-5 h-5" />, color: stats.criticalAlerts > 3 ? 'red' as const : stats.criticalAlerts > 0 ? 'yellow' as const : 'green' as const, trend: 'Risk level', delay: 250 },
        ].map((card) => (
          <StatsCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
            trend={card.trend}
            trendDirection={card.trendDir}
            animationDelay={card.delay}
          />
        ))}
      </div>

      {/* ── Charts row ────────────────────────────────────────────────── */}
      {/* Stack on mobile/tablet, 3-col on lg */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">

        {/* Traffic area chart — full width on mobile, 2/3 on lg */}
        <div className="lg:col-span-2 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <NetworkChart data={stats.trafficData} />
        </div>

        {/* Protocol donut */}
        <div className="card animate-fade-up" style={{ animationDelay: '150ms' }}>
          <h3 className="section-title mb-1">
            <Activity className="w-4 h-4 text-primary-400" />
            Protocol Mix
          </h3>
          <p className="text-dark-500 text-xs mb-3">Traffic by protocol type</p>

          {/* On mobile, put donut + legend side-by-side */}
          <div className="flex flex-col xs:flex-row xs:items-center lg:flex-col gap-4">
            <div className="xs:w-40 lg:w-full">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={stats.protocolDistribution}
                    cx="50%" cy="50%"
                    innerRadius={45} outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                    animationBegin={200}
                    animationDuration={600}
                  >
                    {stats.protocolDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                    formatter={(v) => [`${v}%`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex-1 grid grid-cols-2 xs:grid-cols-1 lg:grid-cols-2 gap-x-3 gap-y-2">
              {stats.protocolDistribution.map((p) => (
                <div key={p.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                  <span className="text-xs text-dark-400 flex-1">{p.name}</span>
                  <span className="text-xs text-white font-semibold tabular-nums">{p.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Severity breakdown ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-up" style={{ animationDelay: '200ms' }}>
        {stats.severityBreakdown.map((s) => (
          <div
            key={s.name}
            className="bg-dark-800/60 border border-dark-700/50 rounded-2xl px-4 py-3
              hover:border-dark-600/70 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="text-xs font-semibold text-dark-400 group-hover:text-dark-300 transition-colors">{s.name}</span>
            </div>
            <p className="text-2xl font-bold text-white tabular-nums">{s.count}</p>
            <div className="mt-2 w-full bg-dark-700 rounded-full h-1">
              <div
                className="h-1 rounded-full transition-all duration-700"
                style={{
                  width: `${(s.count / Math.max(...stats.severityBreakdown.map(x => x.count), 1)) * 100}%`,
                  backgroundColor: s.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ── Threat Map ────────────────────────────────────────────────── */}
      {stats.topAttackers.length > 0 && (
        <div className="animate-fade-up" style={{ animationDelay: '250ms' }}>
          <ThreatMap attackers={stats.topAttackers} />
        </div>
      )}

      {/* ── Recent Alerts ─────────────────────────────────────────────── */}
      <div className="animate-fade-up" style={{ animationDelay: '300ms' }}>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h2 className="section-title">
            <AlertTriangle className="w-4 h-4 text-yellow-400" />
            Recent Security Alerts
          </h2>
          <a
            href="/alerts"
            className="text-primary-400 hover:text-primary-300 text-xs font-medium
              flex items-center gap-1 transition-colors duration-200 group"
          >
            View all
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
          </a>
        </div>
        <AlertTable
          alerts={recentAlerts}
          loading={false}
          onResolve={noop}
          onDelete={noop}
        />
      </div>
    </div>
  );
}
