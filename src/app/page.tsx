'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/store/AppContext';
import { useTheme } from '@/lib/store/ThemeContext';
import EmissionRing from '@/components/shared/EmissionRing';
import { 
  Leaf, 
  ArrowRight, 
  Moon, 
  Sun, 
  TrendingDown, 
  Activity, 
  Globe, 
  Award,
  Users,
  Compass,
  AlertTriangle,
  Zap,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const { user } = useApp();
  const { theme, toggleTheme } = useTheme();

  const stats = [
    { value: "4.7 Tons", label: "Average Individual Footprint", desc: "Annual greenhouse gas output per global citizen." },
    { value: "78%", label: "Unawareness Rate", desc: "Citizens who do not actively measure their daily carbon impact." },
    { value: "1.5°C", label: "Climate Tipping Point", desc: "Maximum temperature rise threshold to prevent extreme climate events." }
  ];

  const features = [
    {
      icon: <TrendingDown className="h-6 w-6 text-primary-green" />,
      title: "Smart Footprint Calculator",
      desc: "Adjust sliders to track and categorize emissions from private/public transport, electric grids, and food habits in 3 minutes."
    },
    {
      icon: <Globe className="h-6 w-6 text-primary-green" />,
      title: "Gemini Vision Analyzer",
      desc: "Upload photos of electronics, plastic waste, or transit spots to analyze their carbon index, or scan electricity bill PDFs."
    },
    {
      icon: <Award className="h-6 w-6 text-primary-green" />,
      title: "AI Sustainability Advisor",
      desc: "Personalized lifestyle suggestions, weekly checkbox checklists, and difficulty badges generated directly via Gemini."
    },
    {
      icon: <Compass className="h-6 w-6 text-primary-green" />,
      title: "Travel Carbon Predictor",
      desc: "Compare emissions and costs between flights, cars, buses, and trains with visual comparison bar charts."
    },
    {
      icon: <Activity className="h-6 w-6 text-primary-green" />,
      title: "Nearby Green Initiatives",
      desc: "Pinpoint tree-planting drives, parks, and recycling hubs near you, centered dynamically on a Google Map."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary-green" />,
      title: "Eco Challenges & Gamification",
      desc: "Earn XP points, complete tasks, unlock level badges (Eco Beginner to Climate Hero), and climb community rankings."
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-[#0a0f0d] to-[#040806] text-white flex flex-col font-sans relative overflow-hidden">
      
      {/* Background Animated Particle Field (Subtle Green CO2 Molecules) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-1/10 left-1/4 w-1.5 h-1.5 bg-accent-lime rounded-full blur-xs animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute top-1/3 left-2/3 w-2 h-2 bg-primary-green rounded-full blur-xs animate-ping" style={{ animationDuration: '5s' }}></div>
        <div className="absolute top-3/4 left-1/5 w-1.5 h-1.5 bg-accent-lime rounded-full blur-xs animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-2/3 left-4/5 w-2 h-2 bg-primary-green rounded-full blur-xs animate-ping" style={{ animationDuration: '6s' }}></div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-[#1f2d22] px-6 py-4 flex items-center justify-between bg-[#0a0f0d]/90">
        <div className="flex items-center gap-2">
          <div className="bg-primary-green p-2 rounded-xl flex items-center justify-center text-white shadow-md shadow-primary-green/20 pulse-glow">
            <Leaf className="h-5 w-5" />
          </div>
          <span className="text-xl font-black tracking-tight text-white font-heading">
            EcoLens <span className="font-light text-[#a3e635]">AI</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-xl border border-[#1f2d22] hover:bg-primary-green/10 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5 text-accent-lime" /> : <Moon className="h-5 w-5 text-primary-green" />}
          </button>

          {user ? (
            <Link 
              href="/dashboard" 
              className="bg-primary-green text-white hover:bg-green-600 font-bold px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 text-xs shadow-md shadow-primary-green/15"
            >
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link 
                href="/login" 
                className="text-xs font-semibold text-[#f9fafb] hover:text-primary-green px-3 py-2 transition-colors"
              >
                Sign In
              </Link>
              <Link 
                href="/register" 
                className="bg-primary-green text-white hover:bg-green-600 font-bold px-5 py-2.5 rounded-xl transition-all text-xs shadow-md"
              >
                Get Started Free
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center flex-grow">
        
        {/* Left Info Column */}
        <div className="space-y-6 text-left">
          <div className="inline-flex items-center gap-2 bg-[#1f2d22] border border-primary-green/30 text-accent-lime px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Zap className="h-3.5 w-3.5 fill-current" /> Intelligent Climate Technology
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none font-heading">
            Your Carbon Footprint Has a Number. <br />
            <span className="bg-linear-to-r from-primary-green to-accent-lime bg-clip-text text-transparent">
              Now It Has a Solution.
            </span>
          </h1>

          <p className="text-md sm:text-lg text-muted-gray leading-relaxed max-w-lg">
            AI-powered sustainability platform that helps you measure, reduce, and offset your carbon impact — one smart decision at a time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link 
              href={user ? "/dashboard" : "/register"}
              className="bg-primary-green hover:bg-green-600 text-white font-bold text-sm px-8 py-4 rounded-2xl transition-all shadow-lg shadow-primary-green/25 flex items-center justify-center gap-2"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a 
              href="#features"
              className="px-8 py-4 rounded-2xl border border-[#1f2d22] hover:bg-[#111a14] transition-all text-xs font-bold text-center flex items-center justify-center"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Right Conic-gradient Circle (Signature Brand Element) */}
        <div className="flex justify-center items-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center carbon-pulse-container">
            {/* The Conic-gradient Ring */}
            <div className="absolute inset-0 carbon-pulse-ring rounded-full" />
            {/* Inner Content */}
            <div className="absolute inset-4 bg-[#0a0f0d] rounded-full flex flex-col items-center justify-center z-10 p-6 text-center">
              <Leaf className="h-10 w-10 text-primary-green mb-3 animate-pulse" />
              <h3 className="font-heading font-black text-xl tracking-tight">Eco Score</h3>
              <span className="font-mono text-5xl font-black text-accent-lime tracking-tight mt-1">94</span>
              <span className="text-[10px] bg-primary-green/20 text-accent-lime border border-primary-green/30 px-3 py-0.5 rounded-full mt-2 font-bold uppercase tracking-wider">
                Grade A+
              </span>
            </div>
          </div>
        </div>

      </section>

      {/* Problem Section */}
      <section id="problem" className="py-24 border-y border-[#1f2d22] bg-[#111a14]/30 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-primary-green text-xs font-bold uppercase tracking-widest">The Challenge</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-heading">Managing the invisible impact</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="glass-panel p-8 rounded-3xl border border-[#1f2d22] bg-[#111a14]/40 flex flex-col justify-between h-48"
              >
                <div>
                  <span className="font-mono text-4xl sm:text-5xl font-black tracking-tighter text-accent-lime block mb-2">
                    {stat.value}
                  </span>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide mb-1 font-heading">{stat.label}</h4>
                </div>
                <p className="text-[11px] text-muted-gray leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-2">
          <span className="text-primary-green text-xs font-bold uppercase tracking-widest">Platform Capabilities</span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-heading">AI-Powered Carbon Infrastructure</h2>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-8 rounded-3xl border border-[#1f2d22] bg-[#111a14]/30 card-hover flex flex-col justify-between h-64"
            >
              <div className="bg-primary-green/10 p-3 rounded-2xl w-fit mb-4 text-primary-green">
                {feat.icon}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white mb-2 font-heading">{feat.title}</h3>
                <p className="text-[11px] text-muted-gray leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof Testimonials */}
      <section className="py-24 border-t border-[#1f2d22] bg-[#111a14]/20 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-primary-green text-xs font-bold uppercase tracking-widest">Testimonials</span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-heading">Vouched for by Eco Pioneers</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="glass-panel p-8 rounded-3xl bg-[#111a14]/40 border border-[#1f2d22] flex flex-col justify-between h-56">
              <p className="text-[11px] text-[#f9fafb]/80 italic leading-relaxed">
                "EcoLens completely changed my travel patterns. I used the Travel Carbon Predictor to compare flights vs trains for my weekend trips. The visual cost and carbon graphs were eye-opening. I've cut my transport footprint by 40%!"
              </p>
              <div className="flex items-center gap-3">
                <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100" alt="Sarah" />
                <div>
                  <h4 className="text-[10px] font-bold">Sarah Jenkins</h4>
                  <span className="text-[8px] text-primary-green font-bold uppercase tracking-widest">Green Warrior</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl bg-[#111a14]/40 border border-[#1f2d22] flex flex-col justify-between h-56">
              <p className="text-[11px] text-[#f9fafb]/80 italic leading-relaxed">
                "The Bill Analyzer extracted my consumption directly from my utility PDFs. It diagnosed that my AC usage accounted for 55% of my emissions and recommended smart schedules. Simple, automated, and incredibly effective."
              </p>
              <div className="flex items-center gap-3">
                <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100" alt="David" />
                <div>
                  <h4 className="text-[10px] font-bold">David Chen</h4>
                  <span className="text-[8px] text-[#a3e635] font-bold uppercase tracking-widest">Climate Hero</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl bg-[#111a14]/40 border border-[#1f2d22] flex flex-col justify-between h-56">
              <p className="text-[11px] text-[#f9fafb]/80 italic leading-relaxed">
                "Uploading a photo of garbage or old electronics and getting an environmental risk score along with reduction steps is pure magic. Gemini Vision is super accurate. EcoLens turns carbon reduction into an engaging game."
              </p>
              <div className="flex items-center gap-3">
                <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" alt="Rebecca" />
                <div>
                  <h4 className="text-[10px] font-bold">Rebecca Gomez</h4>
                  <span className="text-[8px] text-muted-gray font-bold uppercase tracking-widest">Eco Beginner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1f2d22] bg-[#0a0f0d] px-6 py-12 text-sm text-muted-gray">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4 font-bold text-white font-heading">
              <Leaf className="h-5 w-5 text-primary-green" /> EcoLens AI
            </div>
            <p className="text-[11px] text-muted-gray/70 leading-relaxed max-w-xs">
              Intelligent sustainability analytics and gamified green habits engine. Powered by Gemini 2.5 Flash.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-white font-heading text-xs">Features</h4>
            <ul className="space-y-2 text-[11px]">
              <li><Link href="/login" className="hover:text-primary-green transition-colors">Carbon Calculator</Link></li>
              <li><Link href="/login" className="hover:text-primary-green transition-colors">AI Advisor</Link></li>
              <li><Link href="/login" className="hover:text-primary-green transition-colors">Travel Predictor</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-white font-heading text-xs">Partners</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#" className="hover:text-primary-green">OneTreePlanted</a></li>
              <li><a href="#" className="hover:text-primary-green">Gold Standard Offset</a></li>
              <li><a href="#" className="hover:text-primary-green">SolarAid Coalition</a></li>
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4">
            <h4 className="font-bold text-white font-heading text-xs">Certification</h4>
            <span className="text-[9px] bg-primary-green/10 text-accent-lime border border-primary-green/35 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
              Carbon Neutral by Design
            </span>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center text-[10px] text-muted-gray/50 border-t border-[#1f2d22] pt-6">
          <span>&copy; 2026 EcoLens AI Inc. All rights reserved.</span>
          <div className="flex gap-4 mt-4 sm:mt-0 font-semibold">
            <a href="#" className="hover:text-primary-green">Privacy Policy</a>
            <a href="#" className="hover:text-primary-green">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
