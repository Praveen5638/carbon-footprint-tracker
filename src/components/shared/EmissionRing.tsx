'use client';

import React from 'react';

interface EmissionRingProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export default function EmissionRing({ score, size = 'md', showLabel = true }: EmissionRingProps) {
  // Color determination based on score ranges:
  // 0-40 Red (High Impact)
  // 41-70 Amber (Moderate Impact)
  // 71-100 Green (Eco Friendly)
  const getScoreColor = (s: number) => {
    if (s >= 71) return 'text-primary-green';
    if (s >= 41) return 'text-warning-amber';
    return 'text-danger-red';
  };

  const getSizeClasses = () => {
    if (size === 'sm') return 'w-24 h-24';
    if (size === 'lg') return 'w-48 h-48';
    return 'w-36 h-36';
  };

  const getFontSize = () => {
    if (size === 'sm') return 'text-2xl';
    if (size === 'lg') return 'text-5xl';
    return 'text-3xl';
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className={`carbon-pulse-container ${getSizeClasses()}`}>
        {/* Animated Conic Ring */}
        <div className={`carbon-pulse-ring absolute inset-0`} />
        
        {/* Score content panel centered inside the ring */}
        <div className="absolute inset-2 bg-card-bg dark:bg-[#111a14] rounded-full flex flex-col items-center justify-center z-10">
          <span className={`font-mono font-black tracking-tight ${getFontSize()} ${getScoreColor(score)}`}>
            {score}
          </span>
          {showLabel && (
            <span className="text-[9px] text-muted-gray uppercase font-bold tracking-widest mt-0.5">
              Eco Score
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
