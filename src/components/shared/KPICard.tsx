'use client';

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend: string;
  positiveTrend: boolean; // if true, green trend. if false, red trend.
}

export default function KPICard({ title, value, unit, trend, positiveTrend }: KPICardProps) {
  // Sparkline SVG path mock (slight random curves)
  const sparklinePath = positiveTrend
    ? "M5 25 Q 25 10, 45 18 T 85 5" // Upward trend
    : "M5 5 Q 25 18, 45 10 T 85 25"; // Downward trend

  const trendColor = positiveTrend ? 'text-primary-green' : 'text-danger-red';
  const TrendIcon = positiveTrend ? TrendingDown : TrendingUp; // For carbon, down is positive!

  return (
    <div className="glass-panel p-6 rounded-3xl border border-card-border card-hover flex flex-col justify-between h-36">
      
      {/* Title */}
      <div className="flex justify-between items-start">
        <span className="text-xs font-bold text-muted-gray uppercase tracking-wider">{title}</span>
        <div className="w-16 h-8 shrink-0">
          <svg className="w-full h-full" viewBox="0 0 90 30" fill="none">
            <path
              d={sparklinePath}
              stroke={positiveTrend ? '#22C55E' : '#EF4444'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Value */}
      <div className="flex items-baseline gap-1.5 mt-2">
        <span className="font-mono text-3xl font-black tracking-tight text-foreground">{value}</span>
        {unit && <span className="text-xs text-muted-gray font-bold">{unit}</span>}
      </div>

      {/* Trend Indicator */}
      <div className="flex items-center gap-1 text-[10px] font-bold mt-1">
        <span className={`flex items-center gap-0.5 ${trendColor}`}>
          <TrendIcon className="h-3.5 w-3.5" />
          {trend}
        </span>
        <span className="text-muted-gray font-medium">vs last month</span>
      </div>

    </div>
  );
}
