'use client';

import { AttackerInfo } from '@/lib/types';
import { MapPin, AlertTriangle, Clock, Shield } from 'lucide-react';

interface ThreatMapProps {
  attackers: AttackerInfo[];
}

const THREAT_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16'];
const THREAT_LABELS = ['CRITICAL', 'HIGH', 'HIGH', 'MEDIUM', 'MEDIUM'];

export default function ThreatMap({ attackers }: ThreatMapProps) {
  const maxCount = Math.max(...attackers.map(a => a.count), 1);

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="section-title">
          <MapPin className="w-4 h-4 text-red-400" />
          Threat Intelligence
        </h3>
        <div className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-slow" />
          <span className="text-dark-500">{attackers.length} active sources</span>
        </div>
      </div>

      {/* Visual map + list — stack on mobile, side-by-side on lg */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* ── SVG Threat Map ─────────────────────────────────────────── */}
        <div className="relative flex-shrink-0 w-full lg:w-80 xl:w-96
          bg-dark-900/60 rounded-2xl border border-dark-700/40 overflow-hidden"
          style={{ minHeight: '200px', height: '220px' }}
        >
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none" viewBox="0 0 400 200">
            {[50, 100, 150].map(y => <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#3b82f6" strokeWidth="0.5" />)}
            {[80, 160, 240, 320].map(x => <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#3b82f6" strokeWidth="0.5" />)}
          </svg>

          {/* Connection lines + threat dots */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
            {attackers.map((attacker, i) => {
              const parts = attacker.ip.split('.').map(Number);
              const x = 20 + ((parts[0] * 3 + parts[2] * 2) % 360);
              const y = 20 + ((parts[1] * 2 + parts[3]) % 160);
              const r = 4 + (attacker.count / maxCount) * 10;

              return (
                <g key={i}>
                  {/* Dashed line to center (protected network) */}
                  <line
                    x1={x} y1={y} x2="200" y2="100"
                    stroke={THREAT_COLORS[i % THREAT_COLORS.length]}
                    strokeWidth="0.8"
                    strokeDasharray="4 3"
                    opacity="0.3"
                  />
                  {/* Pulsing ring */}
                  <circle
                    cx={x} cy={y} r={r + 5}
                    fill="none"
                    stroke={THREAT_COLORS[i % THREAT_COLORS.length]}
                    strokeWidth="1"
                    opacity="0.3"
                    className="animate-ping-slow"
                    style={{ animationDelay: `${i * 300}ms` }}
                  />
                  {/* Main dot */}
                  <circle
                    cx={x} cy={y} r={r}
                    fill={THREAT_COLORS[i % THREAT_COLORS.length]}
                    opacity={0.6 + (attacker.count / maxCount) * 0.4}
                  />
                </g>
              );
            })}

            {/* Protected network node */}
            <circle cx="200" cy="100" r="14" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1.5" />
            <circle cx="200" cy="100" r="7" fill="#3b82f6" opacity="0.8" />
            <circle cx="200" cy="100" r="4" fill="#93c5fd" />
            <circle cx="200" cy="100" r="22" fill="none" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.4" className="animate-spin-slow" />
          </svg>

          {/* Legend overlay */}
          <div className="absolute top-2 left-2 flex items-center gap-3 text-[10px]">
            <div className="flex items-center gap-1 bg-dark-900/80 rounded-lg px-2 py-1">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-dark-400">Threats</span>
            </div>
            <div className="flex items-center gap-1 bg-dark-900/80 rounded-lg px-2 py-1">
              <Shield className="w-2.5 h-2.5 text-blue-400" />
              <span className="text-dark-400">Network</span>
            </div>
          </div>
        </div>

        {/* ── Attacker list ───────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">
          {/* Mobile: 2-column compact grid | Desktop: single column list */}
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-1 gap-2">
            {attackers.map((attacker, i) => (
              <div
                key={attacker.ip}
                className="group flex items-center gap-3 p-3 rounded-xl
                  bg-dark-900/50 border border-dark-700/40 hover:border-dark-600/70
                  hover:bg-dark-800/60 transition-all duration-200 animate-fade-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Rank + color */}
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition-transform duration-200 group-hover:scale-110"
                  style={{
                    backgroundColor: `${THREAT_COLORS[i % THREAT_COLORS.length]}20`,
                    color: THREAT_COLORS[i % THREAT_COLORS.length],
                    border: `1px solid ${THREAT_COLORS[i % THREAT_COLORS.length]}40`,
                  }}
                >
                  {i + 1}
                </div>

                {/* IP + info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-xs text-primary-400 font-semibold truncate">
                      {attacker.ip}
                    </span>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0"
                      style={{
                        backgroundColor: `${THREAT_COLORS[i % THREAT_COLORS.length]}20`,
                        color: THREAT_COLORS[i % THREAT_COLORS.length],
                      }}
                    >
                      {THREAT_LABELS[i % THREAT_LABELS.length]}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-dark-700 rounded-full h-1">
                      <div
                        className="h-1 rounded-full transition-all duration-700"
                        style={{
                          width: `${(attacker.count / maxCount) * 100}%`,
                          backgroundColor: THREAT_COLORS[i % THREAT_COLORS.length],
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-white tabular-nums flex-shrink-0 w-6 text-right">
                      {attacker.count}
                    </span>
                  </div>
                </div>

                {/* Time - hidden on xs, shown on sm+ */}
                <div className="hidden sm:flex lg:flex items-center gap-1 text-dark-600 text-[10px] flex-shrink-0">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(attacker.lastSeen).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
