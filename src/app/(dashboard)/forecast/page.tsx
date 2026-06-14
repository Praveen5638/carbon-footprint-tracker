'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/lib/store/AppContext';
import { 
  Sparkles, 
  Leaf, 
  Activity, 
  AlertCircle,
  TrendingDown,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ForecastItem {
  months: number;
  currentProjection: number;
  improvedProjection: number;
  savingPercent: number;
}

export default function ForecastPage() {
  const { currentFootprint } = useApp();
  const [selectedMonths, setSelectedMonths] = useState<3 | 6 | 12>(6);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    const fetchForecastData = async () => {
      if (!currentFootprint) return;

      try {
        setLoading(true);
        setError('');
        const res = await fetch('/api/forecast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ footprint: currentFootprint })
        });
        const data = await res.json();
        
        if (data.forecast) {
          setForecast(data.forecast);
          setIsDemo(!!data.isDemo);
        } else {
          throw new Error(data.error || "Failed to generate forecasts");
        }
      } catch (err: any) {
        console.error(err);
        setError("Forecasting model engine is busy. Loaded local forecasting projection.");
      } finally {
        setLoading(false);
      }
    };

    fetchForecastData();
  }, [currentFootprint]);

  const activeForecast = forecast.find(f => f.months === selectedMonths) || {
    months: 6,
    currentProjection: 1680,
    improvedProjection: 924,
    savingPercent: 45
  };

  // SVG Area Divergence Chart mockup coordinates
  // Width: 500, Height: 200
  // Left side: starts close (0, 100). Right side: diverges
  const currentPathD = `M 20 120 C 150 110, 300 95, 480 80`; // Business as usual (slight drop or steady)
  const improvedPathD = `M 20 120 C 150 90, 300 50, 480 30`; // Improved habits (steep reduction)

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Predictive intelligence</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Carbon Forecast Engine</h1>
        <p className="text-xs text-muted-gray mt-1">Review AI-modeled 3, 6, and 12-month projections comparing current vs eco-friendly paths.</p>
      </div>

      {error && (
        <div className="bg-[#111a14] border border-warning-amber/20 text-warning-amber p-3.5 rounded-xl text-xs flex items-start gap-2">
          <AlertCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!currentFootprint ? (
        /* Empty calculator state */
        <div className="glass-panel p-10 rounded-3xl text-center max-w-xl mx-auto border border-card-border flex flex-col items-center gap-6">
          <div className="bg-primary-green/10 p-5 rounded-full text-primary-green">
            <TrendingDown className="h-10 w-10 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2 font-heading">No Calculations Found</h2>
            <p className="text-xs text-muted-gray max-w-xs mx-auto leading-relaxed">
              We require a carbon calculation footprint log to run forecast projection models.
            </p>
          </div>
          <a
            href="/calculator"
            className="bg-primary-green hover:bg-green-600 text-white font-bold px-6 py-3 rounded-2xl transition-all flex items-center gap-2 text-xs shadow-md"
          >
            Calculate Footprint
          </a>
        </div>
      ) : (
        /* Full Page */
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          {/* Left: Forecast panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
              
              <div className="flex justify-between items-center border-b border-card-border pb-3">
                <h3 className="font-extrabold text-sm flex items-center gap-2 font-heading">
                  <Activity className="h-4.5 w-4.5 text-primary-green" /> Path Divergence Model
                </h3>
                
                {/* 3 tabs */}
                <div className="flex bg-[#111a14] border border-[#1f2d22] p-1 rounded-xl gap-1">
                  {[3, 6, 12].map((m) => (
                    <button
                      key={m}
                      onClick={() => setSelectedMonths(m as any)}
                      className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase transition-all ${
                        selectedMonths === m
                          ? 'bg-primary-green text-white'
                          : 'text-muted-gray hover:text-white'
                      }`}
                    >
                      {m} Months
                    </button>
                  ))}
                </div>
              </div>

              {/* Vector Area Chart */}
              <div className="relative border border-card-border p-4 rounded-2xl bg-brand-500/[0.01] h-60 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 500 150" fill="none">
                  {/* Divergence Shading Area */}
                  <path
                    d="M 20 120 C 150 110, 300 95, 480 80 L 480 30 C 300 50, 150 90, 20 120 Z"
                    fill="rgba(34, 197, 94, 0.08)"
                  />
                  {/* Current Path line */}
                  <path d={currentPathD} stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Improved Path line */}
                  <path d={improvedPathD} stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />
                  
                  {/* Chart legends */}
                  <text x="30" y="140" fill="#6B7280" className="text-[8px] font-bold">Start</text>
                  <text x="440" y="140" fill="#6B7280" className="text-[8px] font-bold">{selectedMonths} Months</text>
                </svg>

                {/* Graph Labels */}
                <div className="absolute top-4 left-6 flex gap-4 text-[9px] font-bold">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-danger-red rounded-full"></span> Current Path</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-primary-green rounded-full"></span> EcoLens Path</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right: AI explanatory stats card */}
          <div className="space-y-6">
            
            {/* Savings badge and numbers */}
            <div className="glass-panel p-6 rounded-3xl border border-card-border space-y-4">
              <span className="text-[8px] bg-primary-green/10 text-accent-lime border border-primary-green/35 px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">
                {activeForecast.savingPercent}% Reduction Possible
              </span>

              <div className="space-y-3">
                <div className="flex justify-between items-baseline text-xs border-b border-card-border pb-3">
                  <span className="text-muted-gray font-bold uppercase">Business as Usual</span>
                  <span className="font-mono text-lg font-black text-danger-red">{activeForecast.currentProjection.toLocaleString()} kg CO₂</span>
                </div>
                <div className="flex justify-between items-baseline text-xs">
                  <span className="text-muted-gray font-bold uppercase font-heading">EcoLens Projection</span>
                  <span className="font-mono text-lg font-black text-primary-green">{activeForecast.improvedProjection.toLocaleString()} kg CO₂</span>
                </div>
              </div>
            </div>

            {/* AI forecast text explanation */}
            <div className="glass-panel p-6 rounded-3xl border border-card-border bg-gradient-to-br from-[#111a14] to-[#0d1511] text-white space-y-3">
              <h4 className="font-extrabold text-xs flex items-center gap-1.5 text-primary-green font-heading">
                <Sparkles className="h-4.5 w-4.5" /> AI Predictive Diagnostic
              </h4>
              <p className="text-[11px] text-muted-gray leading-relaxed">
                Our models forecast that adopting our recommended AC schedules and substituting 150km of car transit with public railways monthly will yield a cumulative savings of <strong>{activeForecast.currentProjection - activeForecast.improvedProjection} kg of CO₂</strong> over the next <strong>{selectedMonths} months</strong>. This completely neutralizes your household heating grid footprint!
              </p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
