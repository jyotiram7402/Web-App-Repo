'use client';

import { useEffect, useState } from 'react';
import Dashboard from '@/components/Dashboard';
import { networkApi, alertsApi } from '@/lib/api';
import { NetworkStats, Alert } from '@/lib/types';
import { Shield, RefreshCw, Zap, WifiOff } from 'lucide-react';

export default function HomePage() {
  const [stats, setStats] = useState<NetworkStats | null>(null);
  const [recentAlerts, setRecentAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  const fetchData = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const [statsData, alertsData] = await Promise.all([
        networkApi.getStats(),
        alertsApi.getAll(1, 10),
      ]);
      setStats(statsData);
      setRecentAlerts(alertsData.data);
      setLastRefresh(new Date());
    } catch {
      setError('Cannot reach backend — showing demo data.');
      setStats(getDemoStats());
      setRecentAlerts(getDemoAlerts());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
    const id = setInterval(() => fetchData(), 30000);
    return () => clearInterval(id);
  }, []);

  /* ── Loading screen ─────────────────────────────────────────────────── */
  if (loading && !stats) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh] gap-6 animate-fade-in">
        <div className="relative">
          <div className="w-20 h-20 rounded-3xl bg-primary-600/10 border border-primary-700/30 flex items-center justify-center animate-float">
            <Shield className="w-10 h-10 text-primary-400" />
          </div>
          <div className="absolute -inset-2 rounded-3xl border border-primary-500/20 animate-ping-slow" />
          <Zap className="absolute -top-1 -right-1 w-5 h-5 text-yellow-400 animate-bounce" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-white font-semibold text-lg">Initializing AI-IDS</p>
          <p className="text-dark-400 text-sm">Connecting to backend services...</p>
        </div>
        {/* Loading bar */}
        <div className="w-48 h-1 bg-dark-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary-600 to-blue-400 rounded-full animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-6 page-enter">

      {/* ── Page header ─────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-primary-400 flex-shrink-0" />
            Security Dashboard
          </h1>
          <p className="text-dark-400 text-sm mt-1 hidden xs:block">
            Real-time AI-powered network intrusion monitoring
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Last refresh */}
          <span className="text-dark-600 text-xs hidden sm:inline-block">
            Updated {lastRefresh.toLocaleTimeString()}
          </span>
          {/* Refresh button */}
          <button
            onClick={() => fetchData(true)}
            disabled={refreshing}
            className="btn btn-secondary btn-md"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            <span className="hidden xs:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* ── Error banner ─────────────────────────────────────────────── */}
      {error && (
        <div className="flex items-start gap-3 bg-yellow-900/10 border border-yellow-700/30 rounded-2xl p-4 animate-fade-down text-sm">
          <WifiOff className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-yellow-400 font-medium">Backend Offline</p>
            <p className="text-yellow-600 text-xs mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* ── Live indicator ────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 animate-fade-up" style={{ animationDelay: '50ms' }}>
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <span className="text-green-400 text-xs font-semibold">Live — Monitoring Network Traffic</span>
        <span className="text-dark-600 text-xs hidden sm:inline">
          · Auto-refresh every 30s
        </span>
      </div>

      {/* ── Dashboard ────────────────────────────────────────────────── */}
      {stats && <Dashboard stats={stats} recentAlerts={recentAlerts} />}
    </div>
  );
}

/* ── Demo data helpers ──────────────────────────────────────────────────── */
function getDemoStats(): NetworkStats {
  const now = new Date();
  const trafficData = Array.from({ length: 24 }, (_, i) => {
    const d = new Date(now.getTime() - (23 - i) * 3600000);
    return {
      time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      inbound: Math.floor(Math.random() * 800) + 200,
      outbound: Math.floor(Math.random() * 600) + 100,
      blocked: Math.floor(Math.random() * 50),
    };
  });
  return {
    totalPackets: 1_482_391,
    totalBytes: 9_834_561_024,
    activeConnections: 342,
    blockedAttempts: 89,
    alertsToday: 24,
    criticalAlerts: 3,
    trafficData,
    protocolDistribution: [
      { name: 'TCP', value: 68, color: '#3b82f6' },
      { name: 'UDP', value: 22, color: '#22c55e' },
      { name: 'ICMP', value: 7,  color: '#f59e0b' },
      { name: 'Other', value: 3, color: '#64748b' },
    ],
    severityBreakdown: [
      { name: 'LOW',      count: 12, color: '#22c55e' },
      { name: 'MEDIUM',   count: 6,  color: '#f59e0b' },
      { name: 'HIGH',     count: 3,  color: '#ef4444' },
      { name: 'CRITICAL', count: 3,  color: '#7c3aed' },
    ],
    topAttackers: [
      { ip: '192.168.1.105', count: 34, lastSeen: new Date().toISOString(), country: 'Unknown' },
      { ip: '10.0.0.23',     count: 21, lastSeen: new Date().toISOString(), country: 'Unknown' },
      { ip: '172.16.0.8',    count: 15, lastSeen: new Date().toISOString(), country: 'Unknown' },
    ],
  };
}

function getDemoAlerts(): Alert[] {
  const sev = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;
  const types = ['DoS', 'Probe', 'R2L', 'U2R', 'Normal'] as const;
  const statuses = ['OPEN', 'INVESTIGATING', 'RESOLVED'] as const;
  const titles = [
    'Port Scan Detected', 'Brute Force Attempt', 'SQL Injection',
    'DDoS Pattern', 'Privilege Escalation', 'Data Exfiltration',
    'Malware Beacon', 'Buffer Overflow', 'Command Injection', 'DNS Tunneling',
  ];
  return Array.from({ length: 10 }, (_, i) => ({
    _id: `demo-${i}`,
    title: titles[i % titles.length],
    description: `AI model detected ${types[i % types.length]} attack pattern with high confidence.`,
    severity: sev[i % sev.length],
    status: statuses[i % statuses.length],
    attackType: types[i % types.length],
    sourceIP: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    destinationIP: `10.0.0.${Math.floor(Math.random() * 255)}`,
    port: [22, 80, 443, 3306, 8080][i % 5],
    protocol: ['TCP', 'UDP', 'ICMP'][i % 3],
    timestamp: new Date(Date.now() - i * 3600000).toISOString(),
    confidence: 0.75 + Math.random() * 0.25,
    resolved: statuses[i % statuses.length] === 'RESOLVED',
    createdAt: new Date(Date.now() - i * 3600000).toISOString(),
    updatedAt: new Date().toISOString(),
  }));
}
