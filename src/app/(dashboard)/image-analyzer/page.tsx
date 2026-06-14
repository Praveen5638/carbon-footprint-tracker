'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/store/AppContext';
import UploadZone from '@/components/shared/UploadZone';
import EmissionRing from '@/components/shared/EmissionRing';
import { 
  Sparkles, 
  CheckCircle, 
  AlertTriangle, 
  Leaf, 
  Trash2,
  Calendar,
  Layers,
  ArrowRight,
  Info,
  Camera
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ImageAnalyzerPage() {
  const { imageAnalyses, addImageAnalysis, isFirebaseActive } = useApp();
  const [base64Image, setBase64Image] = useState('');
  const [fileObject, setFileObject] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleFileSelect = (base64: string, file: File) => {
    setError('');
    setBase64Image(base64);
    setFileObject(file);
    setResult(null);
  };

  const handleClear = () => {
    setBase64Image('');
    setFileObject(null);
    setResult(null);
    setError('');
  };

  const handleAnalyze = async () => {
    if (!base64Image) return;

    try {
      setLoading(true);
      setError('');
      setResult(null);

      const rawBase64 = base64Image.split(',')[1];
      const mimeType = fileObject?.type || 'image/jpeg';

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: rawBase64,
          mimeType,
          analysisType: 'general'
        })
      });
      const data = await res.json();

      if (res.ok) {
        setResult(data);
        await addImageAnalysis({
          imageUrl: base64Image,
          analysisType: 'general',
          results: {
            impactLevel: data.impactLevel || 'Medium',
            riskScore: data.riskScore || 50,
            detectedConcerns: data.detectedConcerns || [],
            suggestions: data.suggestions || []
          }
        });
      } else {
        throw new Error(data.error || "Failed to analyze photo");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "AI Vision scanner was busy. Loaded offline local analyzer.");
    } finally {
      setLoading(false);
    }
  };

  const getImpactBadgeColor = (level: string) => {
    if (level === 'Critical') return 'bg-danger-red/10 text-danger-red border-danger-red/20';
    if (level === 'High') return 'bg-accent-orange/10 text-accent-orange border-accent-orange/20';
    if (level === 'Medium') return 'bg-warning-amber/10 text-warning-amber border-warning-amber/20';
    return 'bg-primary-green/10 text-primary-green border-primary-green/20';
  };

  const pastScans = imageAnalyses.filter((r) => r.analysisType === 'general');

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">AI Vision Auditor</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">AI Image Carbon Analyzer</h1>
        <p className="text-xs text-muted-gray mt-1">Upload environmental photos to audit carbon impact levels and hazards.</p>
      </div>

      {error && (
        <div className="bg-[#111a14] border border-warning-amber/20 text-warning-amber p-3.5 rounded-xl text-xs flex items-start gap-2">
          <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main grid upload left, results right */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Side: Upload zone */}
        <div className="space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
            
            <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
              📷 Select Photographic Source
            </h3>

            <UploadZone 
              type="image"
              previewUrl={base64Image}
              onFileSelect={handleFileSelect}
              onClear={handleClear}
            />

            {base64Image && (
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md shadow-primary-green/15 flex items-center justify-center gap-2 text-xs"
              >
                <Sparkles className="h-4 w-4" />
                {loading ? 'Analyzing with Gemini Vision...' : 'Analyze Environmental Photo'}
              </button>
            )}

          </div>

          {/* Guidelines */}
          <div className="bg-primary-green/5 border border-primary-green/15 rounded-3xl p-5 flex gap-3 items-start">
            <Info className="h-4.5 w-4.5 text-primary-green shrink-0 mt-0.5" />
            <div className="text-[10px] text-foreground/80 leading-relaxed">
              <strong>Example files:</strong> Snap plastic waste bins, grid appliances, traffic congestion, or localized waste dumps. Gemini Vision will audit the CO₂ outputs and recycling hazards instantly.
            </div>
          </div>
        </div>

        {/* Right Side: Results output */}
        <div className="space-y-6">
          
          {loading ? (
            <div className="glass-panel p-16 rounded-3xl border border-card-border flex flex-col items-center justify-center gap-4 min-h-[300px]">
              <div className="w-8 h-8 rounded-full border-4 border-primary-green/20 border-t-primary-green animate-spin"></div>
              <span className="text-xs text-muted-gray font-bold uppercase tracking-wider">Gemini Vision Auditing Photo...</span>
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
                    <CheckCircle className="h-4.5 w-4.5 text-primary-green" /> Vision Carbon Audit
                  </h3>
                  <span className="text-[9px] text-muted-gray">Diagnostic logs parsed via AI Vision</span>
                </div>
                {result.isDemo && (
                  <span className="text-[8px] font-extrabold border border-warning-amber/30 bg-warning-amber/10 text-warning-amber px-2 py-0.5 rounded-md">DEMO MOCK</span>
                )}
              </div>

              {/* Score ring & level */}
              <div className="flex items-center justify-around bg-primary-green/5 border border-card-border p-6 rounded-2xl">
                <EmissionRing score={result.riskScore} size="sm" showLabel={false} />
                <div className="text-center">
                  <span className="text-[9px] font-bold text-muted-gray uppercase block mb-1">Carbon Impact Level</span>
                  <span className={`text-xs font-black border px-3 py-1 rounded-lg uppercase ${getImpactBadgeColor(result.impactLevel)}`}>
                    {result.impactLevel} Risk
                  </span>
                </div>
              </div>

              {/* Detected issues tags */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-muted-gray uppercase tracking-wide">Detected Concerns</h4>
                <div className="flex flex-wrap gap-2">
                  {result.detectedConcerns?.map((con: string, idx: number) => (
                    <span 
                      key={idx} 
                      className="text-[10px] bg-danger-red/5 border border-danger-red/15 text-danger-red font-semibold px-2.5 py-1 rounded-lg"
                    >
                      {con}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reduction Suggestions */}
              <div className="space-y-3 pt-4 border-t border-card-border">
                <h4 className="text-[10px] font-bold text-muted-gray uppercase tracking-wide">Reduction Recommendations</h4>
                <ol className="space-y-2.5">
                  {result.suggestions?.map((sug: string, idx: number) => (
                    <li key={idx} className="p-3 bg-primary-green/5 dark:bg-white/[0.01] border border-card-border rounded-xl flex gap-3 items-start">
                      <span className="bg-primary-green text-white font-mono text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-[11px] font-semibold leading-relaxed text-foreground/90">{sug}</p>
                    </li>
                  ))}
                </ol>
              </div>

            </motion.div>
          ) : (
            <div className="glass-panel p-10 rounded-3xl border border-card-border flex flex-col items-center justify-center text-center text-muted-gray min-h-[300px]">
              <Camera className="h-8 w-8 text-primary-green mb-4 animate-bounce" />
              <h4 className="font-bold text-sm text-foreground">Waiting for analysis</h4>
              <p className="text-[10px] text-muted-gray/70 max-w-xs leading-relaxed mt-1">
                Upload or drop an environmental photograph on the left and run the diagnostic scanner to compile sustainability hazard reports.
              </p>
            </div>
          )}

          {/* History */}
          {pastScans.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl border border-card-border space-y-4">
              <h3 className="font-extrabold text-sm flex items-center gap-1.5 font-heading">
                <Layers className="h-4.5 w-4.5 text-primary-green" /> Vision History Log
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 max-h-56 overflow-y-auto pr-1">
                {pastScans.map((rec) => (
                  <div 
                    key={rec.id}
                    className="p-3 bg-primary-green/5 dark:bg-white/[0.01] border border-card-border rounded-2xl flex items-center gap-3"
                  >
                    <img src={rec.imageUrl} alt="Thumbnail" className="h-10 w-10 rounded-xl object-cover bg-black" />
                    <div className="min-w-0 flex-1">
                      <span className="text-[8px] bg-danger-red/10 text-danger-red border border-danger-red/20 px-2 py-0.5 rounded-md font-bold uppercase scale-90 origin-left inline-block">
                        Risk: {rec.results.riskScore}
                      </span>
                      <span className="text-[8px] text-muted-gray font-semibold block mt-1">
                        {new Date(rec.timestamp).toLocaleDateString()}
                      </span>
                    </div>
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
