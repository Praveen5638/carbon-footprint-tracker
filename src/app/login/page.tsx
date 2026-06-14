'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store/AppContext';
import { Leaf, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loadingState, setLoadingState] = useState(false);
  const router = useRouter();
  const { user, login, loginWithGoogle, isFirebaseActive } = useApp();

  // Redirect if logged in
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      setLoadingState(true);
      await login(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoadingState(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    try {
      setLoadingState(true);
      await loginWithGoogle();
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Google Sign-In failed.');
    } finally {
      setLoadingState(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 font-sans bg-[#0a0f0d] text-white">
      
      {/* Left Pane: Branded Animation Area */}
      <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-[#0c1c16] via-[#08130e] to-[#040806] border-r border-[#1f2d22] relative overflow-hidden">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary-green" />
          <span className="text-lg font-black tracking-tight text-white font-heading">
            EcoLens <span className="font-light text-[#a3e635]">AI</span>
          </span>
        </div>

        {/* Conic Ring (Signature Branded Element) */}
        <div className="flex flex-col items-center justify-center gap-6 my-auto">
          <div className="relative w-64 h-64 flex items-center justify-center carbon-pulse-container">
            <div className="absolute inset-0 carbon-pulse-ring rounded-full" />
            <div className="absolute inset-4 bg-[#0a0f0d] rounded-full flex flex-col items-center justify-center p-6 text-center z-10">
              <Leaf className="h-8 w-8 text-primary-green mb-2" />
              <span className="text-[10px] font-bold text-muted-gray uppercase tracking-widest">Earth Carbon Index</span>
              <span className="font-mono text-4xl font-black text-accent-lime tracking-tight mt-1">94</span>
            </div>
          </div>
          <div className="text-center max-w-sm space-y-2">
            <h2 className="text-xl font-bold font-heading">Carbon Neutral by Design</h2>
            <p className="text-xs text-muted-gray leading-relaxed">
              Track carbon footprints, complete active tasks, offset emissions, and run automated AI diagnostics from utility bills and photos.
            </p>
          </div>
        </div>

        <div className="text-xs text-muted-gray/40">
          &copy; 2026 EcoLens AI. All rights reserved.
        </div>
      </div>

      {/* Right Pane: Sign In Form */}
      <div className="flex items-center justify-center p-8 sm:p-12 bg-[#0a0f0d]">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-6"
        >
          <div className="space-y-1">
            <h2 className="text-2xl font-black tracking-tight font-heading">Welcome Back</h2>
            <p className="text-xs text-muted-gray">Sign in to manage your sustainability index</p>
          </div>

          {error && (
            <div className="bg-danger-red/10 border border-danger-red/30 text-danger-red p-3.5 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="h-4.5 w-4.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Google SSO button */}
          <button
            onClick={handleGoogleSignIn}
            className="w-full bg-[#111a14] border border-[#1f2d22] hover:border-primary-green/30 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2.5 text-xs shadow-md"
          >
            <svg className="h-4.5 w-4.5 fill-current text-white" viewBox="0 0 24 24">
              <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.71 0 3.275.61 4.5 1.625l2.437-2.437C17.312 1.696 14.933 1 12.24 1 6.582 1 2 5.582 2 11.24s4.582 10.24 10.24 10.24c5.795 0 10.254-4.074 10.254-10.24 0-.575-.06-1.14-.175-1.685H12.24z"/>
            </svg>
            Sign In with Google
          </button>

          {/* Divider */}
          <div className="relative my-6 text-center">
            <hr className="border-[#1f2d22]" />
            <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 px-3 text-[10px] uppercase font-bold tracking-wider text-muted-gray bg-[#0a0f0d]">
              or continue with email
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Field */}
            <div className="relative border border-[#1f2d22] rounded-xl bg-[#111a14] focus-within:border-primary-green transition-colors">
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                className="peer w-full bg-transparent px-4 py-3.5 text-xs font-semibold focus:outline-hidden placeholder-transparent text-white pt-5"
              />
              <label 
                htmlFor="email"
                className="absolute left-4 top-1 text-muted-gray text-[10px] font-bold uppercase tracking-wider transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-normal peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-primary-green"
              >
                Email Address
              </label>
            </div>

            {/* Password Field */}
            <div className="relative border border-[#1f2d22] rounded-xl bg-[#111a14] focus-within:border-primary-green transition-colors">
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                className="peer w-full bg-transparent px-4 py-3.5 text-xs font-semibold focus:outline-hidden placeholder-transparent text-white pt-5"
              />
              <label 
                htmlFor="password"
                className="absolute left-4 top-1 text-muted-gray text-[10px] font-bold uppercase tracking-wider transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-normal peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-primary-green"
              >
                Password
              </label>
            </div>

            <div className="flex justify-between items-center text-[10px] font-bold">
              <span className="text-muted-gray flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="accent-primary-green" /> Remember me
              </span>
              <a href="#" className="text-primary-green hover:underline">Forgot Password?</a>
            </div>

            <button
              type="submit"
              disabled={loadingState}
              className="w-full bg-primary-green hover:bg-green-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-primary-green/20 disabled:opacity-55 mt-2 flex items-center justify-center gap-2 text-xs"
            >
              {loadingState ? 'Signing In...' : 'Sign In'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="text-center text-xs text-muted-gray mt-6">
            Don't have an account?{' '}
            <Link href="/register" className="text-primary-green font-bold hover:underline">
              Create account
            </Link>
          </p>

          {!isFirebaseActive && (
            <div className="mt-4 border border-warning-amber/25 bg-warning-amber/5 text-warning-amber p-2.5 rounded-xl text-[10px] text-center font-medium">
              Demo Session Active: Any values will log you in locally.
            </div>
          )}
        </motion.div>
      </div>

    </div>
  );
}
