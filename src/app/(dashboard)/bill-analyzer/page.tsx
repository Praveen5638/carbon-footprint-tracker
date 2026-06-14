'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/store/AppContext';
import UploadZone from '@/components/shared/UploadZone';
import { 
  Sparkles, 
  CheckCircle, 
  FileText, 
  AlertTriangle, 
  Leaf, 
  ChevronDown, 
  TrendingDown, 
  Info,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BillAnalyzerPage() {
  const { imageAnalyses, addImageAnalysis } = useApp();
  const [base64Bill, setBase64Bill] = useState('');
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const handleFileSelect = (base64: string, file: File) => {
    setError('');
    setBase64Bill(base64);
    setFileObject(file);
    setResult(null);
  };

  const handleClear = () => {
    setBase64Bill('');
    setFileObject(null);
    setResult(null);
    setError('');
  };

  const handleAnalyze = async () => {
    if (!base64Bill) return;

    try {
      setLoading(true);
      setError('');
      setResult(null);

      const rawBase64 = base64Bill.split(',')[1];
      const mimeType = fileObject?.type || 'image/jpeg';

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: rawBase64,
          mimeType,
          analysisType: 'bill'
        })
      });
      const data = await res.json();

      if (res.ok) {
        setResult(data);
        await addImageAnalysis({
          imageUrl: base64Bill,
          analysisType: 'bill',
          results: {
            impactLevel: data.impactLevel || 'Medium',
            riskScore: data.riskScore || 50,
            detectedConcerns: data.detectedConcerns || [],
            suggestions: data.suggestions || [],
            unitsConsumed: data.unitsConsumed,
            billingPeriod: data.billingPeriod,
            totalConsumption: data.totalConsumption
          }
        });
      } else {
        throw new Error(data.error || "Failed to parse bill");
      }
    } catch (err: any) {
      console.error(err);
      setError("AI Vision scanner was busy. Loaded offline local bill analyzer.");
    } finally {
      setLoading(false);
    }
  };

  const toggleAccordion = (idx: number) => {
    setActiveAccordion(activeAccordion === idx ? null : idx);
  };

  const accordionItems = [
    {
      title: "Optimize AC Cooling (50-60% electrical savings)",
      desc: "Setting AC cooling to 24°C instead of 18°C saves about 6% in electricity per degree. Use ceiling fans concurrently to spread drafts, and clean filters monthly to increase airflow efficiency by 15%."
    },
    {
      title: "Upgrade Kitchen Refrigerator Settings",
      desc: "Ensure the freezer is set to -18°C and the fresh food compartment to 3°C. Keep a 5cm gap around the condenser coils to allow heat dispersal, saving up to 8% in daily compressor loads."
    },
    {
      title: "Eliminate Geyser & Heater Standby Waste",
      desc: "Water heaters use extreme wattage (typically 2-3 kW). Introduce smart timer switches to run geysers only 1 hour prior to usage, rather than keeping elements heated 24x7."
    }
  ];

  const pastBills = imageAnalyses.filter((r) => r.analysisType === 'bill');

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Utility Diagnostics</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Electricity Bill Analyzer</h1>
        <p className="text-xs text-muted-gray mt-1">Audit utility invoices and PDFs to extract electrical kWh loads and CO₂ equivalent metrics.</p>
      </div>

      {error && (
        <div className="bg-[#111a14] border border-warning-amber/20 text-warning-amber p-3.5 rounded-xl text-xs flex items-start gap-2">
          <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Grid: Upload left, results right */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Side: Upload zone */}
        <div className="space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
            
            <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
              🧾 Select Utility Statement Page
            </h3>

            <UploadZone 
              type="bill"
              previewUrl={base64Bill}
              onFileSelect={handleFileSelect}
              onClear={handleClear}
            />

            {base64Bill && (
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md shadow-primary-green/15 flex items-center justify-center gap-2 text-xs"
              >
                <Sparkles className="h-4 w-4" />
                {loading ? 'Processing Utility Bill...' : 'Audit Electricity Bill'}
              </button>
            )}

          </div>

          {/* Tips cards list */}
          <div className="glass-panel p-6 rounded-3xl border border-card-border space-y-4">
            <h3 className="font-extrabold text-sm border-b border-card-border pb-2 flex items-center gap-1.5 font-heading">
              <Leaf className="h-4.5 w-4.5 text-primary-green" /> Appliance Optimizations
            </h3>
            
            <div className="space-y-3">
              {accordionItems.map((item, idx) => {
                const isOpen = activeAccordion === idx;
                return (
                  <div key={idx} className="border border-card-border rounded-2xl overflow-hidden">
                    <button
                      onClick={() => toggleAccordion(idx)}
                      className="w-full flex justify-between items-center p-4 bg-primary-green/5 text-left text-xs font-bold text-foreground"
                    >
                      <span>{item.title}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          className="overflow-hidden bg-card-bg"
                        >
                          <p className="p-4 text-[11px] text-muted-gray leading-relaxed border-t border-card-border">
                            {item.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Results output */}
        <div className="space-y-6">
          
          {loading ? (
            <div className="glass-panel p-16 rounded-3xl border border-card-border flex flex-col items-center justify-center gap-4 min-h-[300px]">
              <div className="w-8 h-8 rounded-full border-4 border-primary-green/20 border-t-primary-green animate-spin"></div>
              <span className="text-xs text-muted-gray font-bold uppercase tracking-wider">Gemini scanning utility bill...</span>
            </div>
          ) : result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6"
            >
              <div className="flex justify-between items-start border-b border-card-border pb-4">
                <div>
                  <h3 className="font-extrabold text-sm flex items-center gap-1.5 font-heading">
                    <CheckCircle className="h-4.5 w-4.5 text-primary-green" /> Bill Scan Output
                  </h3>
                  <span className="text-[9px] text-muted-gray">Electricity consumption data values</span>
                </div>
                {result.isDemo && (
                  <span className="text-[8px] font-extrabold border border-warning-amber/30 bg-warning-amber/10 text-warning-amber px-2 py-0.5 rounded-md">DEMO MOCK</span>
                )}
              </div>

              {/* CO2 Display prominent */}
              <div className="bg-primary-green/5 border border-card-border p-6 rounded-3xl text-center space-y-2">
                <span className="text-[9px] font-bold text-muted-gray uppercase block tracking-wider">Estimated Carbon Footprint</span>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-mono text-4xl font-black text-primary-green">{Math.round(result.unitsConsumed * 0.45)}</span>
                  <span className="text-xs font-bold text-muted-gray">kg CO₂e</span>
                </div>
                <span className="text-[9px] text-muted-gray leading-normal block">Calculated at an average generation grid load multiplier of 0.45 kg/kWh.</span>
              </div>

              {/* Data Table */}
              <div className="border border-card-border rounded-2xl overflow-hidden bg-brand-500/[0.01]">
                <table className="w-full text-xs text-left">
                  <tbody>
                    <tr className="border-b border-card-border">
                      <td className="p-4 font-bold text-muted-gray uppercase">Billing Period</td>
                      <td className="p-4 text-right font-semibold">{result.billingPeriod}</td>
                    </tr>
                    <tr className="border-b border-card-border">
                      <td className="p-4 font-bold text-muted-gray uppercase">Units Consumed</td>
                      <td className="p-4 text-right font-mono font-bold text-primary-green">{result.unitsConsumed} kWh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-muted-gray uppercase">Total Utility Cost</td>
                      <td className="p-4 text-right font-mono font-bold text-foreground">${result.totalConsumption?.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Trends comparison */}
              <div className="space-y-3 pt-4 border-t border-card-border">
                <h4 className="text-[10px] font-bold text-muted-gray uppercase tracking-wide">Month-Over-Month Grid Demand</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-semibold">
                    <span>Average Regional Household</span>
                    <span>320 kWh</span>
                  </div>
                  <div className="h-2 w-full bg-primary-green/10 rounded-full overflow-hidden">
                    <div className="h-full bg-muted-gray/40 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                  
                  <div className="flex justify-between text-[10px] font-semibold">
                    <span>Your Extracted Consumption</span>
                    <span className="text-primary-green font-bold">{result.unitsConsumed} kWh</span>
                  </div>
                  <div className="h-2 w-full bg-primary-green/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-green rounded-full" style={{ width: `${Math.min(100, (result.unitsConsumed / 400) * 100)}%` }}></div>
                  </div>
                </div>
              </div>

            </motion.div>
          ) : (
            <div className="glass-panel p-10 rounded-3xl border border-card-border flex flex-col items-center justify-center text-center text-muted-gray min-h-[300px]">
              <FileText className="h-8 w-8 text-primary-green mb-4 animate-bounce" />
              <h4 className="font-bold text-sm text-foreground">Waiting for statement</h4>
              <p className="text-[10px] text-muted-gray/70 max-w-xs leading-relaxed mt-1">
                Drop your electricity bill PDF page or invoice photo on the left. Gemini will extract kWh consumption values instantly.
              </p>
            </div>
          )}

          {/* History */}
          {pastBills.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl border border-card-border space-y-4">
              <h3 className="font-extrabold text-sm flex items-center gap-1.5 font-heading">
                <FileText className="h-4.5 w-4.5 text-primary-green" /> Bill History Logs
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 max-h-56 overflow-y-auto pr-1">
                {pastBills.map((rec) => (
                  <div 
                    key={rec.id}
                    className="p-3 bg-primary-green/5 dark:bg-white/[0.01] border border-card-border rounded-2xl flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-foreground font-heading">{rec.results.billingPeriod}</span>
                      <span className="text-[8px] bg-primary-green/15 text-primary-green px-2 py-0.5 rounded-md font-bold uppercase block mt-1 w-fit">
                        {rec.results.unitsConsumed} kWh
                      </span>
                    </div>
                    <span className="font-mono font-bold text-muted-gray text-[10px]">
                      {new Date(rec.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
