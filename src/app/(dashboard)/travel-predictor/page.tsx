'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/lib/store/AppContext';
import { 
  Compass, 
  MapPin, 
  Leaf, 
  DollarSign, 
  Clock, 
  CheckCircle,
  HelpCircle,
  HelpCircle as Shield,
  ArrowRight,
  TrendingDown,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function TravelPredictorPage() {
  const { addTravelPrediction, travelPredictions } = useApp();
  const [source, setSource] = useState('New Delhi');
  const [destination, setDestination] = useState('Mumbai');
  const [distance, setDistance] = useState(1400); // km
  const [isSaved, setIsSaved] = useState(false);

  // Hash distance lookup helper
  useEffect(() => {
    if (source.trim() && destination.trim()) {
      const hash = source.length * destination.length * 6.5;
      const calcDist = Math.min(3000, Math.max(80, Math.round(hash)));
      setDistance(calcDist);
    }
  }, [source, destination]);

  const travelModes = [
    { type: 'Train', emissions: 0.04, cost: 1.5, speed: 90 }, // emissions kg/km, cost ₹/km
    { type: 'Bus', emissions: 0.03, cost: 0.8, speed: 70 },
    { type: 'Car', emissions: 0.17, cost: 6.0, speed: 85 },
    { type: 'Flight', emissions: 0.25, cost: 4.5, speed: 700 }
  ];

  const comparisons = travelModes.map((mode) => {
    const co2 = Math.round(distance * mode.emissions);
    const costRupees = Math.round(distance * mode.cost);
    
    const timeHours = distance / mode.speed;
    const hours = Math.floor(timeHours);
    const minutes = Math.round((timeHours - hours) * 60);
    const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

    return {
      type: mode.type,
      emissions: co2,
      cost: costRupees,
      time: timeStr,
      isGreenest: mode.type === 'Bus'
    };
  });

  const greenestMode = comparisons.find(c => c.isGreenest);

  const handleSave = async () => {
    setIsSaved(true);
    await addTravelPrediction({
      source,
      destination,
      comparison: comparisons.map((c) => ({
        type: c.type,
        emissions: c.emissions,
        cost: c.cost,
        time: c.time,
        isGreenest: c.isGreenest
      }))
    });
    setTimeout(() => setIsSaved(false), 3000);
  };

  const getMapUrl = () => {
    return `https://maps.google.com/maps?q=${encodeURIComponent(source)}+to+${encodeURIComponent(destination)}&t=&z=6&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Travel carbon calculator</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Travel Predictor</h1>
        <p className="text-xs text-muted-gray mt-1">Audit carbon emissions and travel expenses for transport modes.</p>
      </div>

      {isSaved && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary-green/10 border border-primary-green/30 text-primary-green p-4 rounded-2xl text-xs font-bold flex items-center gap-2"
        >
          <CheckCircle className="h-4.5 w-4.5 text-primary-green" />
          <span>Success! Travel prediction comparative logs saved (+20 XP earned).</span>
        </motion.div>
      )}

      {/* Grid: Inputs left, Map/Comparison right */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        
        {/* Left: inputs */}
        <div className="space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
            
            <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
              🗺 Route Parameters
            </h3>

            {/* Source */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-foreground/75 uppercase tracking-wider">Source City</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-gray" />
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="e.g. New Delhi"
                  className="w-full bg-brand-500/[0.03] border border-card-border rounded-xl py-3.5 pl-10 pr-4 text-xs font-semibold focus:outline-hidden focus:border-primary-green"
                />
              </div>
            </div>

            {/* Destination */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-foreground/75 uppercase tracking-wider">Destination City</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-gray" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Mumbai"
                  className="w-full bg-brand-500/[0.03] border border-card-border rounded-xl py-3.5 pl-10 pr-4 text-xs font-semibold focus:outline-hidden focus:border-primary-green"
                />
              </div>
            </div>

            {/* Distance Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-foreground/75 font-bold uppercase tracking-wider">Estimated Distance</span>
                <span className="text-primary-green font-mono">{distance} km</span>
              </div>
              <input
                type="range" min="10" max="3000" step="50"
                value={distance}
                onChange={(e) => setDistance(parseInt(e.target.value))}
                className="w-full h-1.5 bg-primary-green/15 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-primary-green/15 text-xs"
            >
              Log Prediction Analysis
            </button>

          </div>

          {/* AI tip */}
          {greenestMode && (
            <div className="glass-panel p-6 rounded-3xl border border-card-border space-y-3">
              <h4 className="font-extrabold text-xs flex items-center gap-1.5 text-primary-green font-heading">
                <Leaf className="h-4.5 w-4.5" /> AI Route Recommendation
              </h4>
              <p className="text-[11px] text-muted-gray leading-relaxed">
                By choosing the <strong>{greenestMode.type}</strong> instead of the <strong>Flight</strong> for this route, you will save approximately <strong>{Math.round(distance * 0.22)} kg of CO₂</strong> emissions. This matches the carbon absorbed by <strong>10 fully grown trees</strong> over a whole year!
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Map & Comparison Table */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Table */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-4">
            <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
              📊 Mode Comparison Table
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-card-border text-[10px] font-bold text-muted-gray uppercase tracking-wider">
                    <th className="p-3">Mode</th>
                    <th className="p-3 text-right">Distance</th>
                    <th className="p-3 text-right">CO₂ (kg)</th>
                    <th className="p-3 text-right">Est. Cost</th>
                    <th className="p-3 text-right">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((c, idx) => (
                    <tr 
                      key={idx} 
                      className={`border-b border-card-border last:border-0 ${
                        c.isGreenest ? 'bg-primary-green/5' : ''
                      }`}
                    >
                      <td className="p-3 font-bold flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          c.type === 'Train' ? 'bg-primary-green' : c.type === 'Bus' ? 'bg-cyan-500' : c.type === 'Car' ? 'bg-amber-500' : 'bg-danger-red'
                        }`}></span>
                        {c.type}
                        {c.isGreenest && (
                          <span className="text-[8px] bg-primary-green/10 text-primary-green border border-primary-green/20 px-1.5 py-0.5 rounded-md font-bold uppercase shrink-0">GREENEST</span>
                        )}
                      </td>
                      <td className="p-3 text-right font-semibold text-muted-gray">{distance} km</td>
                      <td className="p-3 text-right font-mono font-bold text-foreground">{c.emissions} kg</td>
                      <td className="p-3 text-right font-mono font-bold text-primary-green">₹{c.cost.toLocaleString()}</td>
                      <td className="p-3 text-right font-semibold text-muted-gray">{c.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Map Embed */}
          <div className="glass-panel border border-card-border rounded-3xl overflow-hidden h-72">
            <iframe
              width="100%"
              height="100%"
              className="border-0"
              loading="lazy"
              src={getMapUrl()}
              title="Route Map"
            ></iframe>
          </div>

        </div>

      </div>

    </div>
  );
}
