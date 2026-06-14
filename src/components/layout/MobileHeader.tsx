'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/lib/store/AppContext';
import { useTheme } from '@/lib/store/ThemeContext';
import { 
  Menu, 
  X, 
  Leaf, 
  LayoutDashboard, 
  Calculator, 
  BrainCircuit, 
  Camera, 
  Compass, 
  Trophy, 
  Globe, 
  MapPin, 
  LogOut, 
  Sun, 
  Moon 
} from 'lucide-react';

export default function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useApp();
  const { theme, toggleTheme } = useTheme();

  if (!user) return null;

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Footprint Calculator', href: '/calculator', icon: Calculator },
    { label: 'AI Advisor & Plan', href: '/advisor', icon: BrainCircuit },
    { label: 'AI Image Analyzer', href: '/analyzer', icon: Camera },
    { label: 'Travel Carbon Predictor', href: '/travel', icon: Compass },
    { label: 'Challenges & Leaderboard', href: '/gamification', icon: Trophy },
    { label: 'Carbon Offset', href: '/offset', icon: Globe },
    { label: 'Green Initiatives', href: '/initiatives', icon: MapPin },
  ];

  const handleLogout = async () => {
    setIsOpen(false);
    await logout();
    router.push('/');
  };

  // Find the active tab title
  const activeItem = navItems.find(item => item.href === pathname);
  const pageTitle = activeItem ? activeItem.label : 'EcoLens AI';

  return (
    <div className="md:hidden">
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-40 glass-panel border-b border-brand-500/10 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-lg border border-brand-500/20 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          
          <span className="text-sm font-bold text-brand-600 dark:text-brand-500">
            {pageTitle}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="p-1.5 rounded-lg border border-brand-500/20"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-accent-gold" /> : <Moon className="h-4 w-4 text-brand-600" />}
          </button>
          <img 
            src={user.photoURL} 
            alt={user.displayName}
            className="h-8 w-8 rounded-lg object-cover border border-brand-500/20"
          />
        </div>
      </header>

      {/* Menu Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 flex">
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Drawer Panel */}
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-background border-r border-brand-500/15 py-6 px-4">
            <div className="flex items-center gap-2 px-3 mb-8">
              <Leaf className="h-5 w-5 text-brand-500" />
              <span className="text-md font-extrabold text-brand-600 dark:text-brand-500">EcoLens AI</span>
            </div>

            <nav className="flex-1 flex flex-col gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-semibold transition-all ${
                      isActive 
                        ? 'bg-brand-600 text-white shadow-md' 
                        : 'text-foreground/75 hover:bg-brand-500/10 hover:text-brand-600'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-brand-500/10 pt-4 mt-auto">
              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 text-xs font-semibold text-accent-orange hover:bg-accent-orange/10 w-full py-3 px-3.5 rounded-xl transition-all text-left"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
