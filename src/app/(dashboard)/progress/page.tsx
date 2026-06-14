'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/store/AppContext';
import { EmissionTrendsChart } from '@/components/charts/CarbonCharts';
import { 
  LineChart, 
  Leaf, 
  Award, 
  Flame, 
  TrendingDown, 
  Calendar,
  CheckCircle,
  Activity,
  Milestone
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProgressPage() {
  const { footprints, user } = useApp();
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'year'>('month');

  if (!user) return null;

  // Mock milestones history
  const milestones = [
    { date: "June 2026", title: "Joined Green Commute Challenge", desc: "Logged over 150km on public transit.", icon: Leaf },
    { date: "May 2026", title: "Reached Green Warrior Rank", desc: "Accumulated 300+ sustainability XP.", icon: Award },
    { date: "April 2026", title: "First Footprint Calculation", desc: "Completed the core emissions assessment.", icon: Activity }
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Analytics Timeline</span>
          <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Progress Tracking</h1>
          <p className="text-xs text-muted-gray mt-1">Review your carbon reduction milestones and sustainability achievements.</p>
        </div>

        {/* Timeframe toggle */}
        <div className="flex bg-[#111a14] border border-[#1f2d22] p-1 rounded-xl gap-1 self-start">
          {[
            { id: 'week', label: 'Week' },
            { id: 'month', label: 'Month' },
            { id: 'year', label: 'Year' }
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setTimeframe(opt.id as any)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                timeframe === opt.id
                  ? 'bg-primary-green text-white shadow-xs'
                  : 'text-muted-gray hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid sm:grid-cols-3 gap-6">
        
        {/* Total saved */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border flex items-center gap-4 h-32">
          <div className="bg-primary-green/10 p-3 rounded-2xl text-primary-green shrink-0">
            <TrendingDown className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-muted-gray uppercase block">Total Saved</span>
            <span className="font-mono text-3xl font-black text-foreground block mt-0.5">250 kg</span>
            <span className="text-[9px] text-muted-gray">Cumulative CO₂ reduction</span>
          </div>
        </div>

        {/* Best week */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border flex items-center gap-4 h-32">
          <div className="bg-cyan-500/10 p-3 rounded-2xl text-cyan-500 shrink-0">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-muted-gray uppercase block">Best Month</span>
            <span className="font-mono text-3xl font-black text-foreground block mt-0.5">45 kg saved</span>
            <span className="text-[9px] text-muted-gray">May 2026 assessment</span>
          </div>
        </div>

        {/* Streak */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border flex items-center gap-4 h-32">
          <div className="bg-danger-red/10 p-3 rounded-2xl text-danger-red shrink-0 animate-pulse">
            <Flame className="h-6 w-6 fill-current" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-muted-gray uppercase block">Checklist Streak</span>
            <span className="font-mono text-3xl font-black text-foreground block mt-0.5">14 Days</span>
            <span className="text-[9px] text-muted-gray">Consecutive checklist items</span>
          </div>
        </div>

      </div>

      {/* Line Chart & Timeline splits */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        
        {/* Graph */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border lg:col-span-2 space-y-6">
          <div>
            <h3 className="font-extrabold text-sm text-foreground flex items-center gap-1.5 font-heading">
              <LineChart className="h-4.5 w-4.5 text-primary-green" /> Emission Reduction History
            </h3>
            <span className="text-[10px] text-muted-gray">Line metrics of carbon output changes</span>
          </div>

          <div className="h-72 flex items-center">
            <EmissionTrendsChart history={footprints} />
          </div>
        </div>

        {/* Timeline milestones */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
          <div>
            <h3 className="font-extrabold text-sm flex items-center gap-1.5 font-heading">
              <Milestone className="h-4.5 w-4.5 text-primary-green" /> Milestone Timeline
            </h3>
            <span className="text-[10px] text-muted-gray">Your history of ecological milestones</span>
          </div>

          <div className="space-y-6 relative border-l border-card-border pl-6 ml-2 pt-2">
            {milestones.map((mil, idx) => {
              const Icon = mil.icon;
              return (
                <div key={idx} className="relative space-y-1">
                  {/* Dot icon */}
                  <span className="absolute -left-9 top-0 bg-primary-green text-white p-1 rounded-full border border-card-bg">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  
                  <span className="text-[8px] font-black uppercase text-primary-green block">{mil.date}</span>
                  <h4 className="font-bold text-xs text-foreground font-heading">{mil.title}</h4>
                  <p className="text-[10px] text-muted-gray leading-normal leading-relaxed">{mil.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
