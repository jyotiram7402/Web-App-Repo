'use client';

import { Alert, SeverityLevel } from '@/lib/types';
import {
  CheckCircle, Trash2, AlertTriangle, ChevronDown,
  ChevronUp, Loader2, ShieldOff, Wifi, Globe,
} from 'lucide-react';
import { useState } from 'react';

interface AlertTableProps {
  alerts: Alert[];
  loading: boolean;
  onResolve: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

/* ── Badge helpers ────────────────────────────────────────────────────────── */
function SeverityBadge({ severity }: { severity: SeverityLevel }) {
  const map: Record<SeverityLevel, string> = {
    LOW: 'badge-low',
    MEDIUM: 'badge-medium',
    HIGH: 'badge-high',
    CRITICAL: 'badge-critical',
  };
  return <span className={map[severity]}>{severity}</span>;
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    OPEN:          'bg-red-900/30    text-red-400    border-red-700/40',
    INVESTIGATING: 'bg-yellow-900/30 text-yellow-400 border-yellow-700/40',
    RESOLVED:      'bg-green-900/30  text-green-400  border-green-700/40',
    FALSE_POSITIVE:'bg-dark-700      text-dark-400   border-dark-600',
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${map[status] ?? map.OPEN}`}>
      {status.replace('_', ' ')}
    </span>
  );
}

/* ── Skeleton rows ────────────────────────────────────────────────────────── */
function SkeletonRows() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <tr key={i}>
          {Array.from({ length: 10 }).map((__, j) => (
            <td key={j} className="px-4 py-3">
              <div className="skeleton h-4 rounded" style={{ width: `${60 + (j * 13) % 40}%`, animationDelay: `${i * 80}ms` }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/* ── Mobile skeleton ──────────────────────────────────────────────────────── */
function MobileSkeletonCards() {
  return (
    <div className="space-y-3 p-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="alert-mobile-card space-y-3" style={{ animationDelay: `${i * 80}ms` }}>
          <div className="flex gap-2">
            <div className="skeleton h-5 w-20 rounded-full" />
            <div className="skeleton h-5 w-24 rounded-full" />
          </div>
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="grid grid-cols-2 gap-2">
            <div className="skeleton h-3 w-full rounded" />
            <div className="skeleton h-3 w-full rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Empty state ──────────────────────────────────────────────────────────── */
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-4 text-center animate-fade-up">
      <div className="w-16 h-16 rounded-2xl bg-green-900/20 border border-green-800/30 flex items-center justify-center mb-4">
        <CheckCircle className="w-8 h-8 text-green-500" />
      </div>
      <p className="text-dark-200 font-semibold text-lg">All clear</p>
      <p className="text-dark-500 text-sm mt-1 max-w-xs">
        No alerts match your current filters. Network looks healthy.
      </p>
    </div>
  );
}

/* ── Mobile Alert Card ────────────────────────────────────────────────────── */
function MobileAlertCard({
  alert,
  onResolve,
  onDelete,
  actionId,
}: {
  alert: Alert;
  onResolve: (id: string) => void;
  onDelete: (id: string) => void;
  actionId: string | null;
}) {
  const [expanded, setExpanded] = useState(false);
  const busy = actionId === alert._id;

  const sevBorderMap: Record<SeverityLevel, string> = {
    LOW:      'border-l-green-500',
    MEDIUM:   'border-l-yellow-500',
    HIGH:     'border-l-red-500',
    CRITICAL: 'border-l-purple-500',
  };

  return (
    <div
      className={`
        relative rounded-2xl bg-dark-800/70 border border-dark-700/50 border-l-2
        ${sevBorderMap[alert.severity]} backdrop-blur-sm
        transition-all duration-200 hover:border-dark-600/70 animate-fade-up overflow-hidden
      `}
    >
      {/* Card header */}
      <button
        className="w-full text-left p-4 flex items-start gap-3 focus:outline-none"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        {/* Severity icon */}
        <div className="flex-shrink-0 mt-0.5">
          {alert.severity === 'CRITICAL' || alert.severity === 'HIGH' ? (
            <AlertTriangle className="w-4 h-4 text-red-400" />
          ) : (
            <ShieldOff className="w-4 h-4 text-dark-500" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          {/* Badges row */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            <SeverityBadge severity={alert.severity} />
            <StatusBadge status={alert.status} />
            <span className="text-xs bg-dark-700/80 text-dark-300 px-2 py-0.5 rounded-full font-mono border border-dark-600/50">
              {alert.attackType}
            </span>
          </div>

          {/* Title */}
          <p className="text-white text-sm font-semibold leading-snug line-clamp-2">
            {alert.title}
          </p>

          {/* IPs row */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
            <span className="flex items-center gap-1.5 text-xs">
              <Globe className="w-3 h-3 text-dark-500 flex-shrink-0" />
              <span className="font-mono text-primary-400">{alert.sourceIP}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs">
              <Wifi className="w-3 h-3 text-dark-500 flex-shrink-0" />
              <span className="font-mono text-dark-400">{alert.protocol}:{alert.port}</span>
            </span>
          </div>
        </div>

        {/* Expand toggle */}
        <div className="flex-shrink-0 text-dark-600">
          {expanded
            ? <ChevronUp className="w-4 h-4" />
            : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-dark-700/40 pt-3 animate-fade-down">
          <p className="text-dark-400 text-xs leading-relaxed">{alert.description}</p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <p className="text-dark-600 uppercase tracking-wider mb-0.5 text-[10px]">Destination</p>
              <p className="font-mono text-dark-300">{alert.destinationIP}</p>
            </div>
            <div>
              <p className="text-dark-600 uppercase tracking-wider mb-0.5 text-[10px]">Confidence</p>
              <div className="flex items-center gap-1.5">
                <div className="flex-1 bg-dark-700 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full bg-primary-500 transition-all duration-500"
                    style={{ width: `${alert.confidence * 100}%` }}
                  />
                </div>
                <span className="text-dark-300 font-medium">
                  {(alert.confidence * 100).toFixed(0)}%
                </span>
              </div>
            </div>
            <div>
              <p className="text-dark-600 uppercase tracking-wider mb-0.5 text-[10px]">Detected</p>
              <p className="text-dark-300">
                {new Date(alert.timestamp).toLocaleDateString('en-US', {
                  month: 'short', day: 'numeric',
                })}
                {' '}
                {new Date(alert.timestamp).toLocaleTimeString('en-US', {
                  hour: '2-digit', minute: '2-digit',
                })}
              </p>
            </div>
            {alert.resolvedAt && (
              <div>
                <p className="text-dark-600 uppercase tracking-wider mb-0.5 text-[10px]">Resolved</p>
                <p className="text-green-400">{new Date(alert.resolvedAt).toLocaleTimeString()}</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            {alert.status !== 'RESOLVED' && (
              <button
                onClick={() => onResolve(alert._id)}
                disabled={busy}
                className="btn btn-sm flex-1 bg-green-900/20 hover:bg-green-900/40 text-green-400 border border-green-800/40 rounded-xl disabled:opacity-50"
              >
                {busy
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : <CheckCircle className="w-3.5 h-3.5" />}
                Resolve
              </button>
            )}
            <button
              onClick={() => onDelete(alert._id)}
              disabled={busy}
              className="btn btn-sm flex-1 bg-red-900/20 hover:bg-red-900/40 text-red-400 border border-red-800/40 rounded-xl disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main component ──────────────────────────────────────────────────────── */
export default function AlertTable({ alerts, loading, onResolve, onDelete }: AlertTableProps) {
  const [actionId, setActionId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleResolve = async (id: string) => {
    setActionId(id);
    await onResolve(id);
    setActionId(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this alert?')) return;
    setActionId(id);
    await onDelete(id);
    setActionId(null);
  };

  /* ── Loading ─────────────────────────────────────────────────────────── */
  if (loading) {
    return (
      <div className="card p-0 overflow-hidden">
        {/* Mobile skeletons */}
        <div className="sm:hidden">
          <MobileSkeletonCards />
        </div>
        {/* Desktop skeletons */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full">
            <tbody><SkeletonRows /></tbody>
          </table>
        </div>
      </div>
    );
  }

  /* ── Empty ───────────────────────────────────────────────────────────── */
  if (alerts.length === 0) {
    return (
      <div className="card overflow-hidden">
        <EmptyState />
      </div>
    );
  }

  return (
    <div className="card p-0 overflow-hidden">

      {/* ══ MOBILE: card list (< sm) ════════════════════════════════════ */}
      <div className="sm:hidden divide-y divide-dark-800/60">
        <div className="px-4 py-2.5 bg-dark-800/40 flex items-center justify-between">
          <span className="text-xs text-dark-500 font-medium">{alerts.length} alerts</span>
          <span className="text-xs text-dark-600">Tap to expand</span>
        </div>
        <div className="p-3 space-y-2.5 max-h-[70vh] overflow-y-auto scrollbar-hide">
          {alerts.map((alert, i) => (
            <div key={alert._id} style={{ animationDelay: `${i * 40}ms` }}>
              <MobileAlertCard
                alert={alert}
                onResolve={handleResolve}
                onDelete={handleDelete}
                actionId={actionId}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ══ DESKTOP: table (≥ sm) ═══════════════════════════════════════ */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-dark-700/60 bg-dark-800/50">
              <th className="table-header text-left">Alert</th>
              <th className="table-header text-left">Severity</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-left">Type</th>
              <th className="table-header text-left">Source IP</th>
              <th className="table-header text-left">Dest IP</th>
              <th className="table-header text-left">Port</th>
              <th className="table-header text-left">Conf.</th>
              <th className="table-header text-left">Time</th>
              <th className="table-header text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-800/40">
            {alerts.map((alert, i) => (
              <>
                <tr
                  key={alert._id}
                  className="table-row animate-fade-up"
                  style={{ animationDelay: `${i * 30}ms` }}
                  onClick={() => setExpanded(expanded === alert._id ? null : alert._id)}
                >
                  {/* Title */}
                  <td className="table-cell max-w-[180px] lg:max-w-[220px]">
                    <div className="flex items-center gap-1.5">
                      {(alert.severity === 'CRITICAL' || alert.severity === 'HIGH') && (
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                      )}
                      <span className="truncate text-white text-xs font-medium">{alert.title}</span>
                    </div>
                  </td>
                  {/* Severity */}
                  <td className="table-cell whitespace-nowrap">
                    <SeverityBadge severity={alert.severity} />
                  </td>
                  {/* Status */}
                  <td className="table-cell whitespace-nowrap">
                    <StatusBadge status={alert.status} />
                  </td>
                  {/* Attack type */}
                  <td className="table-cell">
                    <span className="text-xs bg-dark-700/70 text-dark-300 px-2 py-0.5 rounded-lg font-mono border border-dark-600/40 whitespace-nowrap">
                      {alert.attackType}
                    </span>
                  </td>
                  {/* Source IP */}
                  <td className="table-cell">
                    <span className="font-mono text-xs text-primary-400 whitespace-nowrap">{alert.sourceIP}</span>
                  </td>
                  {/* Dest IP */}
                  <td className="table-cell">
                    <span className="font-mono text-xs text-dark-400 whitespace-nowrap">{alert.destinationIP}</span>
                  </td>
                  {/* Port */}
                  <td className="table-cell">
                    <span className="font-mono text-xs text-dark-300">{alert.port}</span>
                  </td>
                  {/* Confidence */}
                  <td className="table-cell">
                    <div className="flex items-center gap-1.5 min-w-[70px]">
                      <div className="flex-1 bg-dark-700 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-primary-500 transition-all duration-700"
                          style={{ width: `${alert.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-dark-400 w-7 text-right tabular-nums">
                        {(alert.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  {/* Time */}
                  <td className="table-cell whitespace-nowrap text-dark-500 text-xs">
                    {new Date(alert.timestamp).toLocaleString('en-US', {
                      month: 'short', day: 'numeric',
                      hour: '2-digit', minute: '2-digit',
                    })}
                  </td>
                  {/* Actions */}
                  <td className="table-cell" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center justify-center gap-1">
                      {alert.status !== 'RESOLVED' && (
                        <button
                          onClick={() => handleResolve(alert._id)}
                          disabled={actionId === alert._id}
                          className="p-1.5 rounded-lg hover:bg-green-900/30 text-dark-500 hover:text-green-400 transition-colors disabled:opacity-50"
                          title="Resolve"
                        >
                          {actionId === alert._id
                            ? <Loader2 className="w-4 h-4 animate-spin" />
                            : <CheckCircle className="w-4 h-4" />}
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(alert._id)}
                        disabled={actionId === alert._id}
                        className="p-1.5 rounded-lg hover:bg-red-900/30 text-dark-600 hover:text-red-400 transition-colors disabled:opacity-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setExpanded(expanded === alert._id ? null : alert._id)}
                        className="p-1.5 rounded-lg hover:bg-dark-700 text-dark-600 hover:text-dark-300 transition-colors"
                        title="Expand"
                      >
                        {expanded === alert._id
                          ? <ChevronUp className="w-4 h-4" />
                          : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Expanded detail row */}
                {expanded === alert._id && (
                  <tr key={`${alert._id}-exp`} className="bg-dark-800/30 animate-fade-down">
                    <td colSpan={10} className="px-5 py-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-dark-500 text-xs font-semibold uppercase tracking-wider mb-1.5">Description</p>
                          <p className="text-dark-300 text-xs leading-relaxed">{alert.description}</p>
                        </div>
                        <div>
                          <p className="text-dark-500 text-xs font-semibold uppercase tracking-wider mb-1.5">Connection</p>
                          <div className="space-y-1 font-mono text-xs">
                            <p><span className="text-dark-600">Protocol:</span> <span className="text-white">{alert.protocol}</span></p>
                            <p><span className="text-dark-600">Source:</span> <span className="text-primary-400">{alert.sourceIP}:{alert.port}</span></p>
                            <p><span className="text-dark-600">Target:</span> <span className="text-dark-300">{alert.destinationIP}</span></p>
                          </div>
                        </div>
                        <div>
                          <p className="text-dark-500 text-xs font-semibold uppercase tracking-wider mb-1.5">Timestamps</p>
                          <div className="space-y-1 text-xs">
                            <p><span className="text-dark-600">Detected:</span> <span className="text-white">{new Date(alert.timestamp).toLocaleString()}</span></p>
                            {alert.resolvedAt && (
                              <p><span className="text-dark-600">Resolved:</span> <span className="text-green-400">{new Date(alert.resolvedAt).toLocaleString()}</span></p>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
