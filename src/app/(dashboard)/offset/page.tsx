'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useApp } from '@/lib/store/AppContext';
import { 
  Globe, 
  Leaf, 
  ChevronRight, 
  Info,
  CheckCircle,
  TrendingDown,
  DollarSign
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function OffsetPage() {
  const { currentFootprint } = useApp();
  const [treesPlanted, setTreesPlanted] = useState(0);

  const annualCO2 = currentFootprint ? currentFootprint.totalAnnual : 3360;
  const targetTrees = Math.round(annualCO2 / 22); // 22kg per tree per year
  const offsetCapacity = treesPlanted * 22;
  const progressPercent = Math.min(100, Math.round((offsetCapacity / (annualCO2 || 1)) * 100));

  const offsetProjects = [
    {
      title: "Amazonian Reforestation",
      desc: "Plant native tree saplings to restore tropical canopies.",
      impact: "~22 kg CO₂/yr per tree",
      cost: "₹85 per tree",
      action: "Plant Sapling"
    },
    {
      title: "Clean Grid Wind Farms",
      desc: "Fund commercial wind turbine grid conversions.",
      impact: "~450 kg CO₂/yr saved",
      cost: "₹420 per 100 kWh",
      action: "Support Grid"
    },
    {
      title: "Public Commute Support",
      desc: "Offset emissions by sponsoring regional public buses.",
      impact: "~120 kg CO₂/yr saved",
      cost: "₹180 per ticket",
      action: "Sponsor Transit"
    }
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Carbon Neutrality</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Carbon Offset Calculator</h1>
        <p className="text-xs text-muted-gray mt-1">Simulate tree-planting thresholds and support certified offset programs.</p>
      </div>

      {/* KPI Row: Monospace Tree Counter and Offset Duration */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        
        {/* Trees needed */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border flex items-center gap-4 h-32 bg-gradient-to-br from-[#111a14]/40 to-[#111a14]/10">
          <div className="bg-primary-green/10 p-3 rounded-2xl text-primary-green shrink-0">
            <Leaf className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-muted-gray uppercase block">Offset Quota</span>
            <span className="font-mono text-3xl font-black text-foreground block mt-0.5">{targetTrees} Trees</span>
            <span className="text-[9px] text-muted-gray">Required to reach Net Zero</span>
          </div>
        </div>

        {/* Time to offset */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border flex items-center gap-4 h-32 bg-gradient-to-br from-[#111a14]/40 to-[#111a14]/10">
          <div className="bg-cyan-500/10 p-3 rounded-2xl text-cyan-500 shrink-0">
            <Globe className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-muted-gray uppercase block">Neutralize Time</span>
            <span className="font-mono text-3xl font-black text-foreground block mt-0.5">12 Months</span>
            <span className="text-[9px] text-muted-gray">Absorption forecast timeline</span>
          </div>
        </div>

        {/* Current progress */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border flex items-center gap-4 h-32 bg-gradient-to-br from-[#111a14]/40 to-[#111a14]/10 sm:col-span-2 md:col-span-1">
          <div className="bg-amber-500/10 p-3 rounded-2xl text-amber-500 shrink-0">
            <TrendingDown className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-muted-gray uppercase block">Absorbed Volume</span>
            <span className="font-mono text-3xl font-black text-primary-green block mt-0.5">{offsetCapacity} kg/yr</span>
            <span className="text-[9px] text-muted-gray">Current absorption rate</span>
          </div>
        </div>

      </div>

      {/* Main Grid: slider left, projects right */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        
        {/* Left: simulator */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
            <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
              🌳 Tree Plantation Offset Simulator
            </h3>

            {/* Slider */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-foreground/75 font-bold uppercase tracking-wider">Simulate Saplings Planted</span>
                <span className="text-primary-green font-mono text-sm">{treesPlanted} Trees</span>
              </div>
              <input
                type="range" min="0" max={Math.max(100, targetTrees * 1.5)} step="5"
                value={treesPlanted}
                onChange={(e) => setTreesPlanted(parseInt(e.target.value))}
                className="w-full h-1.5 bg-primary-green/15 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5 border-t border-card-border pt-4">
              <div className="flex justify-between text-[10px] font-bold text-muted-gray uppercase">
                <span>Neutralize Progress</span>
                <span className="text-primary-green font-mono">{progressPercent}%</span>
              </div>
              <div className="h-2.5 w-full bg-primary-green/10 dark:bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary-green rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
              </div>
            </div>

            {progressPercent >= 100 ? (
              <div className="bg-primary-green/10 border border-primary-green/20 p-4 rounded-2xl text-[10px] font-semibold text-primary-green flex items-center gap-2">
                <CheckCircle className="h-4.5 w-4.5" />
                <span>Congratulations! Your trees neutralize your annual footprint carbon outputs completely.</span>
              </div>
            ) : (
              <div className="bg-warning-amber/5 border border-warning-amber/20 p-4 rounded-2xl text-[10px] font-semibold text-warning-amber flex items-start gap-2">
                <Info className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>You require {targetTrees - treesPlanted} more trees to neutralize your annual emission loads.</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Certified programs list */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-sm border-b border-card-border pb-2 flex items-center gap-2 font-heading">
            🍃 certified programs
          </h3>
          
          <div className="space-y-4">
            {offsetProjects.map((p, idx) => (
              <div key={idx} className="glass-panel p-5 rounded-3xl border border-card-border flex flex-col justify-between h-40">
                <div>
                  <h4 className="font-bold text-xs text-foreground font-heading">{p.title}</h4>
                  <p className="text-[10px] text-muted-gray leading-normal mt-0.5 leading-relaxed">{p.desc}</p>
                </div>
                <div className="flex justify-between items-center pt-2.5 border-t border-card-border">
                  <div className="text-[9px] font-bold text-primary-green">
                    <span>{p.impact} | {p.cost}</span>
                  </div>
                  <button 
                    onClick={() => {
                      confetti({
                        particleCount: 50,
                        spread: 50,
                        colors: ['#22c55e', '#a3e635']
                      });
                      alert(`Thank you for supporting the ${p.title} offset initiative!`);
                    }}
                    className="bg-[#111a14] border border-[#1f2d22] hover:border-primary-green/30 text-white font-bold py-1.5 px-3 rounded-lg text-[9px] uppercase tracking-wider transition-all"
                  >
                    {p.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
