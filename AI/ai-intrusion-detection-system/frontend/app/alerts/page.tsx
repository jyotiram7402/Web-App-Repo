'use client';

import { useEffect, useState, useCallback } from 'react';
import AlertTable from '@/components/AlertTable';
import { alertsApi } from '@/lib/api';
import { Alert, SeverityLevel } from '@/lib/types';
import {
  Bell, Filter, Search, RefreshCw,
  AlertTriangle, CheckCircle, XCircle, Clock,
  ChevronLeft, ChevronRight, SlidersHorizontal, X,
} from 'lucide-react';

const SEV_OPTIONS: Array<{ label: string; value: SeverityLevel | '' }> = [
  { label: 'All', value: '' },
  { label: 'Critical', value: 'CRITICAL' },
  { label: 'High',     value: 'HIGH' },
  { label: 'Medium',   value: 'MEDIUM' },
  { label: 'Low',      value: 'LOW' },
];

const STATUS_OPTIONS = ['ALL', 'OPEN', 'INVESTIGATING', 'RESOLVED', 'FALSE_POSITIVE'];

const STATUS_META = [
  { key: 'OPEN',          label: 'Open',           icon: AlertTriangle, color: 'text-red-400',    bg: 'bg-red-900/20 border-red-800/40'    },
  { key: 'INVESTIGATING', label: 'Investigating',   icon: Clock,         color: 'text-yellow-400', bg: 'bg-yellow-900/20 border-yellow-800/40'},
  { key: 'RESOLVED',      label: 'Resolved',        icon: CheckCircle,   color: 'text-green-400',  bg: 'bg-green-900/20 border-green-800/40' },
  { key: 'FALSE_POSITIVE',label: 'False +',         icon: XCircle,       color: 'text-dark-400',   bg: 'bg-dark-800 border-dark-700'         },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalAlerts, setTotalAlerts] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [severity, setSeverity] = useState<SeverityLevel | ''>('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await alertsApi.getAll(page, 20, severity || undefined);
      setAlerts(res.data);
      setTotalAlerts(res.total);
      setTotalPages(res.totalPages);
    } catch {
      const demo = generateDemoAlerts();
      setAlerts(demo);
      setTotalAlerts(50);
      setTotalPages(3);
    } finally {
      setLoading(false);
    }
  }, [page, severity, refreshKey]);

  useEffect(() => { fetchAlerts(); }, [fetchAlerts]);

  const handleResolve = async (id: string) => {
    try {
      await alertsApi.resolve(id);
      setAlerts(prev => prev.map(a =>
        a._id === id ? { ...a, status: 'RESOLVED', resolved: true } : a
      ));
    } catch { /* silent */ }
  };

  const handleDelete = async (id: string) => {
    try {
      await alertsApi.remove(id);
      setAlerts(prev => prev.filter(a => a._id !== id));
      setTotalAlerts(t => t - 1);
    } catch { /* silent */ }
  };

  const filtered = alerts.filter(a => {
    const matchStatus = statusFilter === 'ALL' || a.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      a.sourceIP.includes(q) ||
      a.destinationIP.includes(q) ||
      a.title.toLowerCase().includes(q) ||
      a.attackType.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const statusCounts: Record<string, number> = {
    OPEN:          alerts.filter(a => a.status === 'OPEN').length,
    INVESTIGATING: alerts.filter(a => a.status === 'INVESTIGATING').length,
    RESOLVED:      alerts.filter(a => a.status === 'RESOLVED').length,
    FALSE_POSITIVE:alerts.filter(a => a.status === 'FALSE_POSITIVE').length,
  };

  const activeFilters = (severity ? 1 : 0) + (statusFilter !== 'ALL' ? 1 : 0) + (search ? 1 : 0);

  return (
    <div className="space-y-5 sm:space-y-6 page-enter">

      {/* ── Header ──────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <Bell className="w-6 h-6 sm:w-7 sm:h-7 text-primary-400 flex-shrink-0" />
            Security Alerts
          </h1>
          <p className="text-dark-400 text-sm mt-1 hidden xs:block">
            {totalAlerts.toLocaleString()} total alerts detected by the AI system
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn btn-secondary btn-md sm:hidden relative ${showFilters ? 'border-primary-600/60 text-primary-400' : ''}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFilters > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {activeFilters}
              </span>
            )}
          </button>
          <button
            onClick={() => setRefreshKey(k => k + 1)}
            className="btn btn-secondary btn-md"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden xs:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* ── Status summary cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-up" style={{ animationDelay: '50ms' }}>
        {STATUS_META.map(({ key, label, icon: Icon, color, bg }, i) => (
          <button
            key={key}
            onClick={() => setStatusFilter(statusFilter === key ? 'ALL' : key)}
            className={`card border text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${bg}
              ${statusFilter === key ? 'ring-1 ring-primary-500/40' : ''}`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className={`flex items-center gap-1.5 ${color} text-xs font-semibold`}>
              <Icon className="w-3.5 h-3.5" />
              {label}
            </div>
            <p className="text-2xl font-bold text-white mt-1.5 tabular-nums">
              {statusCounts[key] ?? 0}
            </p>
          </button>
        ))}
      </div>

      {/* ── Filters panel ────────────────────────────────────────────── */}
      {/* Mobile: collapsible | Desktop: always shown */}
      <div className={`card space-y-4 animate-fade-up transition-all duration-300 ${showFilters || 'hidden sm:block'}`}
           style={{ animationDelay: '100ms' }}>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by IP, title, attack type..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-10 pr-10"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Severity + Status filters */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">

          {/* Severity pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="w-3.5 h-3.5 text-dark-600 flex-shrink-0" />
            {SEV_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => { setSeverity(opt.value); setPage(1); }}
                className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all duration-150 ${
                  severity === opt.value
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/30'
                    : 'bg-dark-800 text-dark-400 hover:text-white border border-dark-700 hover:border-dark-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="hidden sm:block w-px h-5 bg-dark-700 flex-shrink-0" />

          {/* Status pills — scrollable on very small screens */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
            {STATUS_OPTIONS.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`text-xs px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all duration-150 flex-shrink-0 ${
                  statusFilter === s
                    ? 'bg-dark-600 text-white border border-dark-500'
                    : 'bg-dark-800/60 text-dark-500 hover:text-dark-300 border border-dark-700/60'
                }`}
              >
                {s === 'FALSE_POSITIVE' ? 'False +'
                  : s === 'ALL' ? 'All Status'
                  : s.charAt(0) + s.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilters > 0 && (
          <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-dark-700/40">
            <span className="text-xs text-dark-500">Active:</span>
            {severity && (
              <span className="flex items-center gap-1 text-xs bg-primary-900/30 text-primary-400 border border-primary-800/40 px-2 py-0.5 rounded-full">
                {severity}
                <button onClick={() => setSeverity('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {statusFilter !== 'ALL' && (
              <span className="flex items-center gap-1 text-xs bg-dark-700 text-dark-300 border border-dark-600 px-2 py-0.5 rounded-full">
                {statusFilter.replace('_', ' ')}
                <button onClick={() => setStatusFilter('ALL')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {search && (
              <span className="flex items-center gap-1 text-xs bg-dark-700 text-dark-300 border border-dark-600 px-2 py-0.5 rounded-full max-w-[160px]">
                <span className="truncate">"{search}"</span>
                <button onClick={() => setSearch('')}><X className="w-3 h-3 flex-shrink-0" /></button>
              </span>
            )}
            <button
              onClick={() => { setSeverity(''); setStatusFilter('ALL'); setSearch(''); }}
              className="text-xs text-dark-600 hover:text-dark-400 underline transition-colors"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* ── Results count ─────────────────────────────────────────────── */}
      {!loading && (
        <p className="text-dark-500 text-xs animate-fade-in">
          Showing <span className="text-white font-semibold">{filtered.length}</span> of{' '}
          <span className="text-white font-semibold">{totalAlerts}</span> alerts
        </p>
      )}

      {/* ── Table ─────────────────────────────────────────────────────── */}
      <div className="animate-fade-up" style={{ animationDelay: '150ms' }}>
        <AlertTable
          alerts={filtered}
          loading={loading}
          onResolve={handleResolve}
          onDelete={handleDelete}
        />
      </div>

      {/* ── Pagination ────────────────────────────────────────────────── */}
      {totalPages > 1 && !loading && (
        <div className="flex items-center justify-between animate-fade-up">
          <p className="text-dark-500 text-xs">
            Page <span className="text-white">{page}</span> of <span className="text-white">{totalPages}</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn btn-secondary btn-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden xs:inline">Prev</span>
            </button>

            {/* Page numbers — up to 5 visible */}
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all duration-150 ${
                      p === page
                        ? 'bg-primary-600 text-white'
                        : 'text-dark-400 hover:text-white hover:bg-dark-700'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn btn-secondary btn-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className="hidden xs:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Demo data ────────────────────────────────────────────────────────────── */
function generateDemoAlerts(): Alert[] {
  const sev = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const;
  const types = ['DoS', 'Probe', 'R2L', 'U2R'] as const;
  const statuses = ['OPEN', 'INVESTIGATING', 'RESOLVED', 'FALSE_POSITIVE'] as const;
  const titles = [
    'Port Scan Detected', 'Brute Force Login Attempt', 'SQL Injection Attempt',
    'DDoS Attack Pattern', 'Privilege Escalation Attempt', 'Malware Communication',
    'Unauthorized Access Attempt', 'Buffer Overflow Attempt',
    'Suspicious Data Exfiltration', 'Command Injection Detected',
  ];
  return Array.from({ length: 20 }, (_, i) => ({
    _id: `demo-alert-${i}`,
    title: titles[i % titles.length],
    description: `AI model detected anomalous network behavior matching ${types[i % types.length]} attack pattern with ${(75 + Math.random() * 25).toFixed(1)}% confidence.`,
    severity: sev[i % sev.length],
    status: statuses[i % statuses.length],
    attackType: types[i % types.length],
    sourceIP: `${10 + (i % 220)}.${i % 256}.${(i * 7) % 256}.${(i * 13) % 256}`,
    destinationIP: `192.168.1.${(i * 3) % 256}`,
    port: [21, 22, 23, 25, 53, 80, 443, 3306, 5432, 8080][i % 10],
    protocol: ['TCP', 'UDP', 'ICMP'][i % 3],
    timestamp: new Date(Date.now() - i * 1800000).toISOString(),
    confidence: 0.75 + Math.random() * 0.25,
    resolved: statuses[i % statuses.length] === 'RESOLVED',
    createdAt: new Date(Date.now() - i * 1800000).toISOString(),
    updatedAt: new Date().toISOString(),
  }));
}
