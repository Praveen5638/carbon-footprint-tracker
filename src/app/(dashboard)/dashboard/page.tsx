'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/store/AppContext';
import KPICard from '@/components/shared/KPICard';
import { EmissionTrendsChart, CategoryBreakdownChart } from '@/components/charts/CarbonCharts';
import { 
  Sparkles, 
  CheckCircle, 
  Leaf, 
  ChevronRight,
  TrendingDown,
  Activity,
  Flame,
  Car,
  ShoppingBag
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { 
    user, 
    footprints, 
    currentFootprint, 
    weeklyTasks, 
    toggleWeeklyTask 
  } = useApp();

  const [currentTip, setCurrentTip] = useState({
    category: 'Energy',
    title: 'Adopt Smart HVAC Schedules',
    text: 'Set your thermostat/AC to 24°C (75°F) instead of lower levels. This cuts electric cooling footprint by up to 12%!'
  });

  const tipsList = [
    {
      category: 'Energy',
      title: 'Eradicate Vampire Power Loss',
      text: 'Turn off heavy chargers, microwave ovens, and entertainment consoles at the wall switch. Vampire load accounts for nearly 10% of standard electric utility bills.'
    },
    {
      category: 'Transport',
      title: 'Optimize Daily Commutes',
      text: 'Your transport emissions represent your largest impact. Switching to public trains/metros or cycling for distances under 5km will slash carbon footprint by up to 80%.'
    },
    {
      category: 'Food',
      title: 'Transition to Plant-Based Meals',
      text: 'Dietary habits represent a key emission factor. Incorporate 3 meat-free days per week to reduce food footprint by 30-50%, favoring locally grown crops.'
    }
  ];

  const handleRefreshTip = () => {
    const nextIdx = Math.floor(Math.random() * tipsList.length);
    setCurrentTip(tipsList[nextIdx]);
  };

  const hasFootprint = footprints.length > 0;
  const todayTasks = weeklyTasks.slice(0, 3);

  // Default values if no footprint recorded yet
  const monthlyCO2 = currentFootprint ? currentFootprint.totalMonthly : 280;
  const ecoScore = currentFootprint ? currentFootprint.score : 74;
  const carbonSaved = currentFootprint ? Math.round(monthlyCO2 * 0.15) : 32;

  // Mock activity history feed
  const recentActivities = [
    { id: 'act_1', icon: <Leaf className="h-3.5 w-3.5" />, text: "Calculated carbon footprint assessment", time: "Just now" },
    { id: 'act_2', icon: <CheckCircle className="h-3.5 w-3.5" />, text: "Checked off task 'Avoid single-use plastics'", time: "2 hours ago" },
    { id: 'act_3', icon: <Sparkles className="h-3.5 w-3.5" />, text: "Uploaded utility bill PDF for vision scanning", time: "Yesterday" },
    { id: 'act_4', icon: <TrendingDown className="h-3.5 w-3.5" />, text: "Simulated 15 tree offset plantings", time: "2 days ago" },
    { id: 'act_5', icon: <CheckCircle className="h-3.5 w-3.5" />, text: "Unlocked 'Eco Beginner' achievement badge", time: "3 days ago" }
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Global Overview</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Climate Dashboard</h1>
        <p className="text-xs text-muted-gray mt-1">Real-time carbon statistics, AI diagnostics, and sustainability streaks.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Monthly Carbon" 
          value={monthlyCO2} 
          unit="kg CO₂" 
          trend="-12%" 
          positiveTrend={true} 
        />
        <KPICard 
          title="Eco Score" 
          value={ecoScore} 
          unit="/100" 
          trend="+5.4%" 
          positiveTrend={true} 
        />
        <KPICard 
          title="Active Challenges" 
          value="4" 
          unit="joined" 
          trend="Steady" 
          positiveTrend={true} 
        />
        <KPICard 
          title="Carbon Offset Savings" 
          value={carbonSaved} 
          unit="kg saved" 
          trend="+18%" 
          positiveTrend={true} 
        />
      </div>

      {/* Main Grid: charts left, AI tip right */}
      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Category Breakdown Donut */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border lg:col-span-2 flex flex-col justify-between min-h-[300px]">
          <div>
            <h3 className="font-extrabold text-sm text-foreground flex items-center gap-1.5 font-heading">
              <Leaf className="h-4.5 w-4.5 text-primary-green" /> Emission Breakdown
            </h3>
            <span className="text-[10px] text-muted-gray">Interactive category contribution to monthly footprint</span>
          </div>

          <div className="flex-grow mt-4 flex items-center">
            {hasFootprint ? (
              <CategoryBreakdownChart breakdown={currentFootprint!} />
            ) : (
              <CategoryBreakdownChart breakdown={{ transport: 100, energy: 120, food: 60, water: 20, shopping: 30 }} />
            )}
          </div>
        </div>

        {/* AI Tip of the Day */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border bg-gradient-to-br from-[#111a14] to-[#0d1511] text-white flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[9px] bg-primary-green/20 text-accent-lime font-black px-2.5 py-1 rounded-lg border border-primary-green/30 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> AI Tip of the Day
              </span>
              <span className="text-[9px] text-muted-gray uppercase font-bold tracking-wider">{currentTip.category}</span>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-black text-sm font-heading">{currentTip.title}</h4>
              <p className="text-xs text-[#f9fafb]/80 leading-relaxed">{currentTip.text}</p>
            </div>
          </div>

          <button
            onClick={handleRefreshTip}
            className="w-full bg-[#1c2d22] border border-[#1f2d22] hover:border-primary-green/30 text-white font-bold py-3.5 rounded-xl transition-all text-xs"
          >
            Refresh Tip
          </button>
        </div>

      </div>

      {/* Bottom Row: Line Chart left, Action Plan and Activity feed right */}
      <div className="grid lg:grid-cols-3 gap-6 items-start">
        
        {/* Historical line chart */}
        <div className="glass-panel p-6 rounded-3xl border border-card-border lg:col-span-2 flex flex-col justify-between min-h-[350px]">
          <div>
            <h3 className="font-extrabold text-sm text-foreground flex items-center gap-1.5 font-heading">
              <Activity className="h-4.5 w-4.5 text-primary-green" /> Historical Trends
            </h3>
            <span className="text-[10px] text-muted-gray">Emission rates and ECO score index over last 6 months</span>
          </div>

          <div className="flex-grow mt-4 flex items-center">
            <EmissionTrendsChart history={footprints} />
          </div>
        </div>

        {/* Action Plan & Activities stack */}
        <div className="space-y-6">
          
          {/* Action items checklist */}
          <div className="glass-panel p-6 rounded-3xl border border-card-border space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-sm text-foreground font-heading">Action Plan</h3>
              <Link href="/advisor" className="text-[10px] text-primary-green hover:underline flex items-center gap-0.5 font-semibold">
                All tasks <ChevronRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="space-y-2.5">
              {todayTasks.map((t) => (
                <div 
                  key={t.id}
                  onClick={() => toggleWeeklyTask(t.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    t.completed 
                      ? 'bg-primary-green/5 border-primary-green/30 line-through text-foreground/45'
                      : 'border-card-border hover:bg-primary-green/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-0.5 rounded-md ${t.completed ? 'bg-primary-green text-white' : 'border border-primary-green/30 w-4 h-4'}`}>
                      {t.completed && <CheckCircle className="h-3.5 w-3.5" />}
                    </div>
                    <span className="text-xs font-semibold">{t.task}</span>
                  </div>
                  <span className="text-[9px] bg-accent-lime/10 text-accent-lime font-black px-2 py-0.5 rounded-full shrink-0">
                    +{t.xp} XP
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity feed */}
          <div className="glass-panel p-6 rounded-3xl border border-card-border space-y-4">
            <h3 className="font-extrabold text-sm text-foreground font-heading">Recent Activity</h3>
            <div className="space-y-3.5">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex gap-3 items-start text-xs">
                  <div className="bg-primary-green/10 text-primary-green p-1.5 rounded-lg shrink-0 mt-0.5">
                    {act.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground/80 leading-normal">{act.text}</p>
                    <span className="text-[9px] text-muted-gray">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
