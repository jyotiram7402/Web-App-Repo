'use client';

import { useEffect, useState } from 'react';
import { networkApi } from '@/lib/api';
import { NetworkStats } from '@/lib/types';
import NetworkChart from '@/components/NetworkChart';
import StatsCard from '@/components/StatsCard';
import ThreatMap from '@/components/ThreatMap';
import {
  Activity, AlertTriangle, Shield, TrendingUp,
  Wifi, Lock, Database, Cpu, RefreshCw,
} from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState<NetworkStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async (manual = false) => {
    if (manual) setRefreshing(true);
    try {
      const data = await networkApi.getStats();
      setStats(data);
    } catch {
      setStats(generateDemoStats());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
    const id = setInterval(() => load(), 15000);
    return () => clearInterval(id);
  }, []);

  const formatBytes = (bytes: number) => {
    if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`;
    if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
    return `${(bytes / 1e3).toFixed(1)} KB`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[55vh]">
        <div className="text-center space-y-4 animate-fade-in">
          <div className="w-14 h-14 rounded-2xl bg-dark-700/60 border border-dark-600/40 flex items-center justify-center mx-auto">
            <Cpu className="w-7 h-7 text-primary-400 animate-pulse" />
          </div>
          <p className="text-dark-400 text-sm font-medium">Loading network analytics...</p>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-5 sm:space-y-6 page-enter">

      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Activity className="w-6 h-6 sm:w-7 sm:h-7 text-primary-400 flex-shrink-0" />
            Network Analytics
          </h1>
          <p className="text-dark-400 text-sm mt-1 hidden xs:block">
            Deep-dive into traffic patterns, protocols, and threat intelligence
          </p>
        </div>
        <button onClick={() => load(true)} className="btn btn-secondary btn-md self-start sm:self-auto">
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span className="hidden xs:inline">Refresh</span>
        </button>
      </div>

      {/* ── Stats row ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: '50ms' }}>
        <StatsCard title="Total Packets"       value={stats.totalPackets.toLocaleString()}  icon={<Database className="w-5 h-5" />}  color="blue"   trend="+12% vs yesterday" trendDirection="up"      animationDelay={0}   />
        <StatsCard title="Data Transferred"    value={formatBytes(stats.totalBytes)}         icon={<Wifi className="w-5 h-5" />}      color="green"  trend="+8% vs yesterday"  trendDirection="up"      animationDelay={50}  />
        <StatsCard title="Active Connections"  value={stats.activeConnections.toString()}    icon={<TrendingUp className="w-5 h-5" />} color="yellow" trend="Live"               trendDirection="neutral" animationDelay={100} />
        <StatsCard title="Blocked Attempts"    value={stats.blockedAttempts.toString()}      icon={<Lock className="w-5 h-5" />}      color="red"    trend="Last 24h"           trendDirection="down"    animationDelay={150} />
      </div>

      {/* ── Traffic chart + sidebar ─────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        <div className="lg:col-span-2 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <NetworkChart data={stats.trafficData} />
        </div>

        <div className="space-y-4 animate-fade-up" style={{ animationDelay: '150ms' }}>
          {/* Protocol distribution */}
          <div className="card">
            <h3 className="section-title mb-4">
              <Shield className="w-4 h-4 text-primary-400" />
              Protocol Distribution
            </h3>
            <div className="space-y-3">
              {stats.protocolDistribution.map((proto) => (
                <div key={proto.name} className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: proto.color }}
                  />
                  <span className="text-xs text-dark-300 w-10 flex-shrink-0">{proto.name}</span>
                  <div className="flex-1 bg-dark-700/60 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-1.5 rounded-full transition-all duration-700"
                      style={{ width: `${proto.value}%`, backgroundColor: proto.color }}
                    />
                  </div>
                  <span className="text-xs text-dark-400 w-8 text-right tabular-nums flex-shrink-0">
                    {proto.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Severity breakdown */}
          <div className="card">
            <h3 className="section-title mb-4">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              Severity Breakdown
            </h3>
            <div className="space-y-2.5">
              {stats.severityBreakdown.map((s) => (
                <div key={s.name} className="flex items-center justify-between group">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-xs text-dark-400 group-hover:text-dark-300 transition-colors">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-dark-700/60 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full transition-all duration-700"
                        style={{
                          width: `${(s.count / Math.max(...stats.severityBreakdown.map(x => x.count), 1)) * 100}%`,
                          backgroundColor: s.color,
                        }}
                      />
                    </div>
                    <span className="text-sm font-bold text-white w-6 text-right tabular-nums">{s.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Threat Map ─────────────────────────────────────────────── */}
      <div className="animate-fade-up" style={{ animationDelay: '200ms' }}>
        <ThreatMap attackers={stats.topAttackers} />
      </div>

      {/* ── Top Attackers table ────────────────────────────────────── */}
      <div className="card animate-fade-up" style={{ animationDelay: '250ms' }}>
        <h3 className="section-title mb-4">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          Top Threat Sources
        </h3>

        {/* Mobile: stacked list */}
        <div className="sm:hidden space-y-2">
          {stats.topAttackers.map((att, i) => (
            <div key={att.ip} className="flex items-center gap-3 p-3 bg-dark-900/50 rounded-xl border border-dark-700/40 animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
              <span className="w-6 h-6 rounded-lg bg-dark-700 text-dark-400 text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="font-mono text-xs text-primary-400 font-semibold">{att.ip}</p>
                <p className="text-xs text-dark-500 mt-0.5">{att.count} attacks · {att.country}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                i === 0 ? 'badge-critical' : i < 2 ? 'badge-high' : 'badge-medium'
              }`}>
                {i === 0 ? 'CRITICAL' : i < 2 ? 'HIGH' : 'MEDIUM'}
              </span>
            </div>
          ))}
        </div>

        {/* Desktop: table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="border-b border-dark-700/50">
                <th className="table-header text-left">#</th>
                <th className="table-header text-left">Source IP</th>
                <th className="table-header text-left">Attacks</th>
                <th className="table-header text-left">Classification</th>
                <th className="table-header text-left">Last Seen</th>
                <th className="table-header text-left">Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-800/40">
              {stats.topAttackers.map((att, i) => (
                <tr key={att.ip} className="table-row animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
                  <td className="table-cell">
                    <span className="w-6 h-6 rounded-lg bg-dark-700/60 text-dark-400 text-xs font-bold inline-flex items-center justify-center">{i + 1}</span>
                  </td>
                  <td className="table-cell font-mono text-sm text-primary-400">{att.ip}</td>
                  <td className="table-cell font-semibold tabular-nums">{att.count}</td>
                  <td className="table-cell text-dark-400 text-sm">{att.country}</td>
                  <td className="table-cell text-dark-500 text-xs">
                    {new Date(att.lastSeen).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="table-cell">
                    <span className={i === 0 ? 'badge-critical' : i < 2 ? 'badge-high' : 'badge-medium'}>
                      {i === 0 ? 'CRITICAL' : i < 2 ? 'HIGH' : 'MEDIUM'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function generateDemoStats(): NetworkStats {
  const now = new Date();
  return {
    totalPackets: 2_183_947,
    totalBytes: 15_234_098_176,
    activeConnections: 487,
    blockedAttempts: 134,
    alertsToday: 37,
    criticalAlerts: 5,
    trafficData: Array.from({ length: 24 }, (_, i) => {
      const d = new Date(now.getTime() - (23 - i) * 3600000);
      return {
        time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        inbound: Math.floor(Math.random() * 1200) + 300,
        outbound: Math.floor(Math.random() * 900) + 200,
        blocked: Math.floor(Math.random() * 80) + 5,
      };
    }),
    protocolDistribution: [
      { name: 'TCP',   value: 65, color: '#3b82f6' },
      { name: 'UDP',   value: 24, color: '#22c55e' },
      { name: 'ICMP',  value: 8,  color: '#f59e0b' },
      { name: 'Other', value: 3,  color: '#64748b' },
    ],
    severityBreakdown: [
      { name: 'LOW',      count: 18, color: '#22c55e' },
      { name: 'MEDIUM',   count: 9,  color: '#f59e0b' },
      { name: 'HIGH',     count: 5,  color: '#ef4444' },
      { name: 'CRITICAL', count: 5,  color: '#7c3aed' },
    ],
    topAttackers: [
      { ip: '203.0.113.45',  count: 89, lastSeen: now.toISOString(), country: 'External' },
      { ip: '198.51.100.23', count: 56, lastSeen: now.toISOString(), country: 'External' },
      { ip: '192.0.2.178',   count: 34, lastSeen: now.toISOString(), country: 'External' },
      { ip: '10.0.0.99',     count: 28, lastSeen: now.toISOString(), country: 'Internal' },
      { ip: '172.16.254.1',  count: 19, lastSeen: now.toISOString(), country: 'Internal' },
    ],
  };
}
