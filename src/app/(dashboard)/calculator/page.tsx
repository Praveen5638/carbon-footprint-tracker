'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/store/AppContext';
import { CalculatorInputs, calculateEmissions } from '@/lib/emissions';
import EmissionRing from '@/components/shared/EmissionRing';
import { 
  Car, 
  Flame, 
  ShoppingBag, 
  Save, 
  RefreshCw, 
  Leaf, 
  ChevronRight,
  Info,
  CheckCircle,
  Truck,
  Plane,
  Train,
  Wind
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function CalculatorPage() {
  const { currentFootprint, saveCalculatorInputs } = useApp();
  const [step, setStep] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  // Core wizard inputs state
  const [carKm, setCarKm] = useState(100);
  const [bikeKm, setBikeKm] = useState(50);
  const [busKm, setBusKm] = useState(20);
  const [metroKm, setMetroKm] = useState(40);
  const [trainKm, setTrainKm] = useState(0);
  const [flightKm, setFlightKm] = useState(0);
  const [selectedMode, setSelectedMode] = useState<'car' | 'bike' | 'bus' | 'metro' | 'train' | 'flight'>('car');

  // Fuel Type
  const [fuelType, setFuelType] = useState<'Petrol' | 'Diesel' | 'EV' | 'CNG'>('Petrol');

  // Energy Step
  const [electricityBillRupees, setElectricityBillRupees] = useState(2000);
  const [acHoursPerDay, setAcHoursPerDay] = useState(4);
  const [acMonthsPerYear, setAcMonthsPerYear] = useState(6);
  const [appliances, setAppliances] = useState({
    geyser: true,
    washingMachine: true,
    refrigerator: true,
    oven: false
  });

  // Lifestyle Step
  const [foodHabit, setFoodHabit] = useState<'vegan' | 'vegetarian' | 'mediumMeat' | 'heavyMeat'>('vegetarian');
  const [waterLiters, setWaterLiters] = useState(150);
  const [shoppingFreq, setShoppingFreq] = useState<'Never' | 'Sometimes' | 'Often' | 'Daily'>('Sometimes');

  // Result state
  const [calculatedBreakdown, setCalculatedBreakdown] = useState<any>(null);

  // Calculate live conversion rates
  // Rupees to kWh: ₹8 per unit average
  const calculatedKwh = Math.round(electricityBillRupees / 8);

  const getDistanceForMode = () => {
    if (selectedMode === 'car') return carKm;
    if (selectedMode === 'bike') return bikeKm;
    if (selectedMode === 'bus') return busKm;
    if (selectedMode === 'metro') return metroKm;
    if (selectedMode === 'train') return trainKm;
    return flightKm;
  };

  const handleDistanceChange = (value: number) => {
    if (selectedMode === 'car') setCarKm(value);
    else if (selectedMode === 'bike') setBikeKm(value);
    else if (selectedMode === 'bus') setBusKm(value);
    else if (selectedMode === 'metro') setMetroKm(value);
    else if (selectedMode === 'train') setTrainKm(value);
    else setFlightKm(value);
  };

  // Run calculation formula
  const computeFinalScore = () => {
    // Convert weekly travel km to monthly (km * 4.3)
    const travelMultiplier = 4.3;
    const inputs: CalculatorInputs = {
      carKm: carKm * travelMultiplier,
      bikeKm: bikeKm * travelMultiplier,
      busKm: busKm * travelMultiplier,
      metroKm: metroKm * travelMultiplier,
      trainKm: trainKm * travelMultiplier,
      flightKm: flightKm * travelMultiplier,
      electricityKwh: calculatedKwh,
      // AC Hours per day adjusted for months per year
      acHoursPerDay: Math.round((acHoursPerDay * acMonthsPerYear) / 12),
      // Appliances hours mapping
      applianceHoursPerDay: Object.values(appliances).filter(Boolean).length * 1.5,
      foodHabit,
      waterUsageLitersPerDay: waterLiters,
      shoppingHabit: shoppingFreq === 'Never' || shoppingFreq === 'Sometimes' ? 'minimalist' : shoppingFreq === 'Often' ? 'moderate' : 'heavy'
    };

    const result = calculateEmissions(inputs);
    setCalculatedBreakdown({ ...result, inputs });
  };

  const handleNextStep = () => {
    if (step === 3) {
      computeFinalScore();
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handleSaveResult = async () => {
    if (!calculatedBreakdown) return;
    try {
      setIsSaving(true);
      await saveCalculatorInputs(calculatedBreakdown.inputs);

      // Fire confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#a3e635', '#2563eb', '#fbbf24']
      });

      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Assessment Wizard</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Carbon Calculator</h1>
        <p className="text-xs text-muted-gray mt-1">Provide your weekly travel and energy metrics to compile your Sustainability score.</p>
      </div>

      {success && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary-green/10 border border-primary-green/30 text-primary-green p-4 rounded-2xl text-xs font-bold flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4.5 w-4.5" />
            <span>Success! Emissions assessment saved to profile history (+30 XP claimed).</span>
          </div>
        </motion.div>
      )}

      {/* Progress Tracker Header */}
      {step <= 3 && (
        <div className="space-y-2 max-w-xl">
          <div className="flex justify-between text-[10px] font-bold text-muted-gray uppercase">
            <span>Progress Step {step} of 3</span>
            <span>{Math.round((step / 3) * 100)}% Complete</span>
          </div>
          <div className="h-2 w-full bg-primary-green/10 dark:bg-[#111a14] rounded-full overflow-hidden">
            <div className="h-full bg-primary-green transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }}></div>
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* Step 1: Transport */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6"
            >
              <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
                🚗 Step 1: Transport & Mobility
              </h3>

              {/* Mode Select Buttons */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-foreground/75 uppercase tracking-wide">Select travel mode</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {[
                    { id: 'car', icon: Car, label: 'Car' },
                    { id: 'bike', icon: Wind, label: 'Bike' },
                    { id: 'bus', icon: Truck, label: 'Bus' },
                    { id: 'metro', icon: Train, label: 'Metro' },
                    { id: 'train', icon: Train, label: 'Train' },
                    { id: 'flight', icon: Plane, label: 'Flight' }
                  ].map((mode) => {
                    const Icon = mode.icon;
                    const isSelected = selectedMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        onClick={() => setSelectedMode(mode.id as any)}
                        type="button"
                        className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all ${
                          isSelected
                            ? 'bg-primary-green border-primary-green text-white shadow-md'
                            : 'border-card-border hover:bg-primary-green/10 text-foreground/80'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="text-[10px] font-bold uppercase">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Distance Slider */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-foreground/75 uppercase tracking-wider font-bold">Weekly Distance ({selectedMode})</span>
                  <span className="text-primary-green font-mono text-sm">{getDistanceForMode()} km/week</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={selectedMode === 'flight' ? '5000' : '1000'}
                  step={selectedMode === 'flight' ? '100' : '10'}
                  value={getDistanceForMode()}
                  onChange={(e) => handleDistanceChange(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-primary-green/15 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Fuel Type if car */}
              {selectedMode === 'car' && (
                <div className="space-y-2.5 pt-2">
                  <label className="block text-xs font-bold text-foreground/75 uppercase tracking-wider">Fuel Type</label>
                  <div className="grid grid-cols-4 gap-3">
                    {['Petrol', 'Diesel', 'EV', 'CNG'].map((fuel) => (
                      <button
                        key={fuel}
                        onClick={() => setFuelType(fuel as any)}
                        type="button"
                        className={`py-3 rounded-xl border text-xs font-bold uppercase transition-all ${
                          fuelType === fuel
                            ? 'bg-primary-green border-primary-green text-white shadow-xs'
                            : 'border-card-border hover:bg-primary-green/10 text-foreground/80'
                        }`}
                      >
                        {fuel}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-end pt-4 border-t border-card-border">
                <button
                  onClick={handleNextStep}
                  className="bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 px-8 rounded-2xl text-xs transition-all flex items-center gap-2"
                >
                  Next: Energy
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Energy */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6"
            >
              <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
                ⚡ Step 2: Household Energy
              </h3>

              {/* Electricity Bill */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-foreground/75 font-bold uppercase tracking-wider flex items-center gap-1">Monthly Power Bill (₹)</span>
                  <span className="text-primary-green font-mono text-sm">~{calculatedKwh} kWh/mo</span>
                </div>
                <input
                  type="number"
                  value={electricityBillRupees}
                  onChange={(e) => setElectricityBillRupees(parseInt(e.target.value) || 0)}
                  className="w-full bg-brand-500/[0.03] border border-card-border rounded-2xl py-3.5 px-4 text-xs font-semibold focus:outline-hidden focus:border-primary-green transition-colors"
                />
                <span className="text-[10px] text-muted-gray leading-normal block mt-1">Converts automatically to kWh units based on a regional average rate of ₹8/unit.</span>
              </div>

              {/* AC usage sliders */}
              <div className="grid sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-foreground/75 font-bold">AC Daily Hours</span>
                    <span className="text-primary-green font-mono">{acHoursPerDay} hrs/day</span>
                  </div>
                  <input
                    type="range" min="0" max="24" step="1"
                    value={acHoursPerDay}
                    onChange={(e) => setAcHoursPerDay(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-primary-green/15 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-foreground/75 font-bold">AC Months per Year</span>
                    <span className="text-primary-green font-mono">{acMonthsPerYear} mo/yr</span>
                  </div>
                  <input
                    type="range" min="0" max="12" step="1"
                    value={acMonthsPerYear}
                    onChange={(e) => setAcMonthsPerYear(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-primary-green/15 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Appliances Checklist */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold text-foreground/75 uppercase tracking-wider">Heavy Home Appliances in use</label>
                <div className="grid grid-cols-2 gap-3.5">
                  {[
                    { id: 'geyser', label: 'Geyser / Water Heater' },
                    { id: 'washingMachine', label: 'Washing Machine' },
                    { id: 'refrigerator', label: 'Refrigerator (24x7)' },
                    { id: 'oven', label: 'Oven / Microwave' }
                  ].map((app) => (
                    <label 
                      key={app.id}
                      className="flex items-center gap-3 p-3.5 border border-card-border rounded-xl cursor-pointer hover:bg-primary-green/5 transition-colors text-xs font-semibold"
                    >
                      <input
                        type="checkbox"
                        checked={(appliances as any)[app.id]}
                        onChange={(e) => setAppliances({ ...appliances, [app.id]: e.target.checked })}
                        className="accent-primary-green h-4 w-4 rounded-sm"
                      />
                      <span>{app.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between pt-4 border-t border-card-border">
                <button
                  onClick={handlePrevStep}
                  className="border border-card-border hover:bg-primary-green/10 text-foreground px-6 py-3 rounded-2xl text-xs font-bold transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleNextStep}
                  className="bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 px-8 rounded-2xl text-xs transition-all flex items-center gap-2"
                >
                  Next: Lifestyle
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Lifestyle */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6"
            >
              <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
                🥗 Step 3: Lifestyle & Diet
              </h3>

              {/* Diet selection */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-foreground/75 uppercase tracking-wide">Nutrition Habits</label>
                <select
                  value={foodHabit}
                  onChange={(e) => setFoodHabit(e.target.value as any)}
                  className="w-full bg-brand-500/[0.03] border border-card-border rounded-2xl py-3.5 px-4 text-xs font-semibold focus:outline-hidden focus:border-primary-green transition-colors"
                >
                  <option value="vegan">Vegan (strictly plants)</option>
                  <option value="vegetarian">Vegetarian (no meat, consumes dairy)</option>
                  <option value="mediumMeat">Moderate Non-Veg (occasional poultry/fish)</option>
                  <option value="heavyMeat">Heavy Meat Eater (daily beef/mutton/chicken)</option>
                </select>
              </div>

              {/* Water usage */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-foreground/75 font-bold">Daily Water consumption estimate</span>
                  <span className="text-primary-green font-mono">{waterLiters} Liters/day</span>
                </div>
                <input
                  type="range" min="30" max="400" step="10"
                  value={waterLiters}
                  onChange={(e) => setWaterLiters(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-primary-green/15 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Online shopping frequency */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-foreground/75 uppercase tracking-wide">Online shopping frequency</label>
                <div className="grid grid-cols-4 gap-3">
                  {['Never', 'Sometimes', 'Often', 'Daily'].map((freq) => (
                    <button
                      key={freq}
                      onClick={() => setShoppingFreq(freq as any)}
                      type="button"
                      className={`py-3.5 rounded-xl border text-xs font-bold uppercase transition-all ${
                        shoppingFreq === freq
                          ? 'bg-primary-green border-primary-green text-white shadow-xs'
                          : 'border-card-border hover:bg-primary-green/10 text-foreground/80'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between pt-4 border-t border-card-border">
                <button
                  onClick={handlePrevStep}
                  className="border border-card-border hover:bg-primary-green/10 text-foreground px-6 py-3 rounded-2xl text-xs font-bold transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleNextStep}
                  className="bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 px-8 rounded-2xl text-xs transition-all flex items-center gap-2"
                >
                  Calculate Projections
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Results Display */}
          {step === 4 && calculatedBreakdown && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6"
            >
              
              <div className="text-center pb-4 border-b border-card-border">
                <h3 className="font-extrabold text-sm text-foreground uppercase tracking-widest font-heading mb-6">Emissions Audit Report</h3>
                
                {/* Signature Brand Element: Large score ring */}
                <div className="my-6">
                  <EmissionRing score={calculatedBreakdown.score} size="lg" />
                </div>

                <div className="flex justify-center items-baseline gap-2 mt-4">
                  <span className="text-muted-gray text-xs font-bold uppercase">Estimated Footprint:</span>
                  <span className="font-mono text-3xl font-black text-foreground">{calculatedBreakdown.totalMonthly}</span>
                  <span className="text-xs text-muted-gray font-bold">kg CO₂e/mo</span>
                </div>
              </div>

              {/* Categories progress bars */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-extrabold text-muted-gray uppercase tracking-wider">Category Breakdown</h4>
                
                {/* Transport */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-foreground/80">
                    <span className="flex items-center gap-1"><Car className="h-4 w-4 text-primary-green" /> Transport</span>
                    <span className="font-mono">{calculatedBreakdown.transport} kg CO₂</span>
                  </div>
                  <div className="h-2 w-full bg-primary-green/10 dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-green" style={{ width: `${Math.min(100, (calculatedBreakdown.transport / (calculatedBreakdown.totalMonthly || 1)) * 100)}%` }}></div>
                  </div>
                </div>

                {/* Energy */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-foreground/80">
                    <span className="flex items-center gap-1"><Flame className="h-4 w-4 text-cyan-500" /> Energy</span>
                    <span className="font-mono">{calculatedBreakdown.energy} kg CO₂</span>
                  </div>
                  <div className="h-2 w-full bg-primary-green/10 dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500" style={{ width: `${Math.min(100, (calculatedBreakdown.energy / (calculatedBreakdown.totalMonthly || 1)) * 100)}%` }}></div>
                  </div>
                </div>

                {/* Lifestyle */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-foreground/80">
                    <span className="flex items-center gap-1"><ShoppingBag className="h-4 w-4 text-amber-500" /> Lifestyle</span>
                    <span className="font-mono">{calculatedBreakdown.food + calculatedBreakdown.water + calculatedBreakdown.shopping} kg CO₂</span>
                  </div>
                  <div className="h-2 w-full bg-primary-green/10 dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: `${Math.min(100, ((calculatedBreakdown.food + calculatedBreakdown.water + calculatedBreakdown.shopping) / (calculatedBreakdown.totalMonthly || 1)) * 100)}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Navigation footer */}
              <div className="flex gap-4 border-t border-card-border pt-6 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3.5 border border-card-border hover:bg-primary-green/10 rounded-2xl text-xs font-bold transition-all text-foreground/80"
                >
                  Recalculate
                </button>
                <Link
                  href="/advisor"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#111a14] border border-[#1f2d22] hover:border-primary-green/30 text-white font-bold py-3.5 px-4 rounded-2xl text-xs transition-all text-center"
                >
                  Get AI Recommendations
                </Link>
                <button
                  onClick={handleSaveResult}
                  disabled={isSaving}
                  className="flex-1 bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 px-4 rounded-2xl text-xs transition-all shadow-md shadow-primary-green/15"
                >
                  {isSaving ? 'Saving...' : 'Save to Profile'}
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
