'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/lib/store/AppContext';
import { useTheme } from '@/lib/store/ThemeContext';
import {
  Leaf,
  LayoutDashboard,
  Calculator,
  BrainCircuit,
  Camera,
  FileText,
  Compass,
  Trophy,
  Award,
  Globe,
  MapPin,
  LineChart,
  TrendingUp,
  MessageSquare,
  LogOut,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useApp();
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);

  // Sync collapsed state to layout padding using CSS variables
  useEffect(() => {
    const root = window.document.documentElement;
    if (collapsed) {
      root.style.setProperty('--sidebar-width', '80px');
    } else {
      root.style.setProperty('--sidebar-width', '256px');
    }
  }, [collapsed]);

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Calculator', href: '/calculator', icon: Calculator },
    { label: 'AI Advisor', href: '/advisor', icon: BrainCircuit },
    { label: 'Image Analyzer', href: '/image-analyzer', icon: Camera },
    { label: 'Bill Analyzer', href: '/bill-analyzer', icon: FileText },
    { label: 'Travel Predictor', href: '/travel-predictor', icon: Compass },
    { label: 'Challenges', href: '/challenges', icon: Trophy },
    { label: 'Leaderboard', href: '/leaderboard', icon: Award },
    { label: 'Carbon Offset', href: '/offset', icon: Globe },
    { label: 'Nearby Green', href: '/nearby', icon: MapPin },
    { label: 'Progress', href: '/progress', icon: LineChart },
    { label: 'Forecast', href: '/forecast', icon: TrendingUp },
    { label: 'AI Chatbot', href: '/chatbot', icon: MessageSquare },
  ];

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (!user) return null;

  return (
    <aside 
      className={`fixed top-6 left-6 bottom-6 z-30 flex flex-col justify-between py-5 px-3 rounded-3xl border border-card-border floating-sidebar transition-all duration-300 hidden md:flex ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-col gap-4 overflow-y-auto max-h-[85vh] pr-0.5">
        
        {/* Header Logo Area */}
        <div className="flex items-center justify-between px-2.5">
          <div className="flex items-center gap-2">
            <div className="bg-primary-green p-2 rounded-xl flex items-center justify-center text-white shadow-md shadow-primary-green/10 pulse-glow">
              <Leaf className="h-4.5 w-4.5" />
            </div>
            {!collapsed && (
              <span className="text-md font-black tracking-tight text-primary-green font-heading">
                EcoLens <span className="font-light text-foreground">AI</span>
              </span>
            )}
          </div>

          {/* Collapse toggle button */}
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded-lg border border-card-border hover:bg-primary-green/10 text-muted-gray hover:text-primary-green transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* User Card */}
        <div className="bg-primary-green/5 dark:bg-white/[0.01] border border-card-border rounded-2xl p-3 flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <img 
              src={user.photoURL} 
              alt={user.displayName}
              className="h-9 w-9 rounded-xl object-cover border border-primary-green/15"
            />
            {!collapsed && (
              <div className="overflow-hidden">
                <h4 className="text-xs font-bold truncate text-foreground font-heading">{user.displayName}</h4>
                <span className="text-[8px] bg-primary-green text-white font-black px-1.5 py-0.5 rounded-full inline-block mt-0.5 uppercase tracking-wider scale-90 origin-left">
                  {user.level}
                </span>
              </div>
            )}
          </div>

          {!collapsed && (
            <div className="space-y-1 border-t border-card-border pt-2">
              <div className="flex justify-between text-[8px] font-bold text-foreground/50">
                <span className="flex items-center gap-0.5"><Zap className="h-2.5 w-2.5 text-accent-lime" /> {user.xp} XP</span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-150 ${
                  isActive 
                    ? 'bg-primary-green text-white shadow-lg shadow-primary-green/15' 
                    : 'text-foreground/75 hover:bg-primary-green/10 hover:text-primary-green'
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                {!collapsed && <span className="font-heading truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Controls Footer */}
      <div className="flex flex-col gap-2 px-1 border-t border-card-border pt-4">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="flex items-center justify-between text-xs font-bold text-foreground/70 hover:text-primary-green py-1 px-2 rounded-lg transition-colors text-left"
        >
          <span className="flex items-center gap-3">
            {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-accent-lime" /> : <Moon className="h-4.5 w-4.5 text-primary-green" />}
            {!collapsed && 'Theme'}
          </span>
          {!collapsed && <span className="text-[8px] opacity-40 capitalize">{theme}</span>}
        </button>

        {/* Logout button */}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 text-xs font-bold text-danger-red hover:bg-danger-red/10 py-2.5 px-3 rounded-xl transition-all text-left"
        >
          <LogOut className="h-4.5 w-4.5 shrink-0" />
          {!collapsed && <span className="font-heading">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
