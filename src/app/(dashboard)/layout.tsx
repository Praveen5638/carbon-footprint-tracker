'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store/AppContext';
import Sidebar from '@/components/layout/Sidebar';
import MobileHeader from '@/components/layout/MobileHeader';
import { Leaf } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="bg-primary-green/10 p-4 rounded-3xl animate-bounce">
            <Leaf className="h-10 w-10 text-primary-green animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <span className="text-xs font-semibold text-primary-green uppercase tracking-widest">
            EcoLens AI Loading...
          </span>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Let the useEffect redirect handle this
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      {/* Mobile Header Nav */}
      <MobileHeader />

      <div className="flex flex-1 relative min-h-screen">
        {/* Collapsible Left Sidebar */}
        <Sidebar />

        {/* Main Content Area - Padding shifts smoothly based on --sidebar-width variable */}
        <main 
          className="flex-1 flex flex-col min-w-0 min-h-screen py-2 md:py-6 pr-0 md:pr-6"
          style={{ 
            paddingLeft: 'var(--sidebar-width, 256px)', 
            transition: 'padding-left 300ms cubic-bezier(0.4, 0, 0.2, 1)' 
          }}
        >
          <div className="w-full max-w-[1280px] mx-auto px-4 py-4 md:py-0 flex-grow page-enter">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
