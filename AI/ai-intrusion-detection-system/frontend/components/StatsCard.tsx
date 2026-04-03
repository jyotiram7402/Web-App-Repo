'use client';

import { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  color: 'blue' | 'green' | 'red' | 'yellow' | 'purple';
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  subtitle?: string;
  animationDelay?: number; // ms
}

const colorMap = {
  blue: {
    icon: 'text-blue-400',
    bg: 'bg-blue-900/20',
    border: 'border-blue-800/30',
    ring: 'hover:border-blue-700/50 hover:shadow-blue-900/20',
    bar: 'bg-blue-500',
  },
  green: {
    icon: 'text-green-400',
    bg: 'bg-green-900/20',
    border: 'border-green-800/30',
    ring: 'hover:border-green-700/50 hover:shadow-green-900/20',
    bar: 'bg-green-500',
  },
  red: {
    icon: 'text-red-400',
    bg: 'bg-red-900/20',
    border: 'border-red-800/30',
    ring: 'hover:border-red-700/50 hover:shadow-red-900/20',
    bar: 'bg-red-500',
  },
  yellow: {
    icon: 'text-yellow-400',
    bg: 'bg-yellow-900/20',
    border: 'border-yellow-800/30',
    ring: 'hover:border-yellow-700/50 hover:shadow-yellow-900/20',
    bar: 'bg-yellow-500',
  },
  purple: {
    icon: 'text-purple-400',
    bg: 'bg-purple-900/20',
    border: 'border-purple-800/30',
    ring: 'hover:border-purple-700/50 hover:shadow-purple-900/20',
    bar: 'bg-purple-500',
  },
};

export default function StatsCard({
  title,
  value,
  icon,
  color,
  trend,
  trendDirection = 'neutral',
  subtitle,
  animationDelay = 0,
}: StatsCardProps) {
  const c = colorMap[color];

  const TrendIcon =
    trendDirection === 'up' ? TrendingUp :
    trendDirection === 'down' ? TrendingDown : Minus;

  const trendColor =
    trendDirection === 'up' ? 'text-green-400' :
    trendDirection === 'down' ? 'text-red-400' : 'text-dark-500';

  return (
    <div
      className={`
        group relative overflow-hidden rounded-2xl p-4 sm:p-5
        bg-dark-800/80 border backdrop-blur-sm
        shadow-lg hover:shadow-xl hover:-translate-y-0.5
        transition-all duration-250 cursor-default animate-fade-up
        ${c.border} ${c.ring}
      `}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Background glow orb */}
      <div
        className={`absolute -top-4 -right-4 w-20 h-20 rounded-full blur-2xl opacity-20 transition-opacity duration-300 group-hover:opacity-40 ${c.bg}`}
      />

      {/* Top row */}
      <div className="relative flex items-start justify-between gap-2">
        <p className="text-dark-400 text-xs font-semibold uppercase tracking-wider leading-tight">
          {title}
        </p>
        <div
          className={`flex-shrink-0 p-2 rounded-xl ${c.bg} ${c.icon}
            transition-transform duration-200 group-hover:scale-110`}
        >
          {icon}
        </div>
      </div>

      {/* Value */}
      <div className="relative mt-3">
        <p className="text-xl sm:text-2xl font-bold text-white tabular-nums leading-none tracking-tight">
          {value}
        </p>
        {subtitle && (
          <p className="text-dark-500 text-xs mt-1 truncate">{subtitle}</p>
        )}
      </div>

      {/* Trend */}
      {trend && (
        <div className={`relative flex items-center gap-1 mt-2.5 ${trendColor}`}>
          <TrendIcon className="w-3 h-3 flex-shrink-0" />
          <span className="text-xs font-medium truncate">{trend}</span>
        </div>
      )}

      {/* Bottom accent bar */}
      <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${c.bar} opacity-0 group-hover:opacity-60 transition-opacity duration-300 rounded-b-2xl`} />
    </div>
  );
}
