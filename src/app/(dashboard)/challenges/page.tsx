'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/store/AppContext';
import { 
  Trophy, 
  Award, 
  Zap, 
  CheckCircle, 
  Lock, 
  Leaf, 
  Star,
  Compass,
  Activity,
  Flame,
  User,
  ShieldAlert
} from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function ChallengesPage() {
  const { user, challenges, toggleChallenge, badges } = useApp();
  
  // Track joined status of challenges (local state representation)
  const [joinedChallenges, setJoinedChallenges] = useState<Record<string, boolean>>({
    ch_1: true,
    ch_3: true
  });

  if (!user) return null;

  // Level thresholds
  let nextLevelXP = 300;
  let currentLevelBase = 0;
  if (user.level === 'Green Warrior') {
    currentLevelBase = 300;
    nextLevelXP = 800;
  } else if (user.level === 'Climate Hero') {
    currentLevelBase = 800;
    nextLevelXP = 2000;
  }

  const xpProgress = Math.min(100, Math.max(0, ((user.xp - currentLevelBase) / (nextLevelXP - currentLevelBase)) * 100));

  const allBadgesList = [
    { id: 'first_login', name: 'Eco Pioneer', desc: 'Welcome aboard the sustainability platform.', icon: Leaf },
    { id: 'footprint_master', name: 'Assess Master', desc: 'Completed your first carbon calculation.', icon: Trophy },
    { id: 'plastic_free', name: 'Plastic Free', desc: 'Completed the No Plastic Day challenge.', icon: Star },
    { id: 'commute_champion', name: 'Commute Champ', desc: 'Completed the Green Commute challenge.', icon: Compass },
    { id: 'warrior_level', name: 'Green Warrior', desc: 'Accumulated over 300 XP in sustainability.', icon: Award },
    { id: 'hero_level', name: 'Climate Hero', desc: 'Accumulated over 800 XP in sustainability.', icon: Zap }
  ];

  const handleJoinLeave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setJoinedChallenges(prev => {
      const nextState = !prev[id];
      if (nextState) {
        // Fire confetti on joining
        confetti({
          particleCount: 40,
          spread: 40,
          colors: ['#22c55e', '#a3e635']
        });
      }
      return { ...prev, [id]: nextState };
    });
  };

  const handleChallengeComplete = (id: string, completed: boolean) => {
    toggleChallenge(id);
    if (!completed) {
      confetti({
        particleCount: 80,
        spread: 60,
        colors: ['#a3e635', '#22c55e']
      });
    }
  };

  const getCategoryColor = (cat: string) => {
    if (cat === 'Energy') return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
    if (cat === 'Transport') return 'bg-primary-green/10 text-primary-green border-primary-green/20';
    return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Rewards & Achievements</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Eco Challenges</h1>
        <p className="text-xs text-muted-gray mt-1">Conquer eco challenges, earn XP rewards, and unlock achievement badges.</p>
      </div>

      {/* Progress Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border grid md:grid-cols-3 gap-6 items-center">
        <div className="flex items-center gap-4 md:col-span-2">
          <img 
            src={user.photoURL} 
            alt={user.displayName}
            className="h-14 w-14 rounded-2xl object-cover border border-primary-green/15"
          />
          <div className="space-y-1">
            <h2 className="text-lg font-bold font-heading">{user.displayName}</h2>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] bg-primary-green/15 text-primary-green border border-primary-green/25 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {user.level}
              </span>
              <span className="text-[10px] bg-accent-lime/10 text-accent-lime border border-accent-lime/20 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-0.5">
                <Zap className="h-3.5 w-3.5 fill-current" /> {user.xp} XP Accumulated
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 border-t md:border-t-0 md:border-l border-card-border pt-4 md:pt-0 md:pl-6">
          <div className="flex justify-between text-[9px] font-bold text-muted-gray uppercase">
            <span>Next Level Milestone</span>
            <span>{user.xp} / {nextLevelXP} XP</span>
          </div>
          <div className="h-2.5 w-full bg-primary-green/10 dark:bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-primary-green rounded-full" style={{ width: `${xpProgress}%` }}></div>
          </div>
        </div>
      </div>

      {/* Challenges & Badges Grid layout */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Side: Challenges list */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-extrabold text-sm border-b border-card-border pb-2 flex items-center gap-2 font-heading">
            🏆 Active Eco Challenges
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {challenges.map((ch) => {
              const isJoined = !!joinedChallenges[ch.id];
              return (
                <div 
                  key={ch.id}
                  onClick={() => handleChallengeComplete(ch.id, ch.completed)}
                  className={`p-5 rounded-3xl border cursor-pointer transition-all flex flex-col justify-between h-48 ${
                    ch.completed 
                      ? 'bg-primary-green/5 border-primary-green/35 line-through text-foreground/45'
                      : 'glass-panel border-card-border hover:border-primary-green/35'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className={`text-[9px] font-bold border px-2 py-0.5 rounded-md uppercase ${getCategoryColor(ch.category)}`}>
                        {ch.category}
                      </span>
                      <span className="text-[9px] bg-accent-lime/10 text-accent-lime font-bold px-2 py-0.5 rounded-full">
                        +{ch.xp} XP
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-foreground font-heading">{ch.title}</h4>
                    <p className="text-[10px] text-muted-gray leading-normal leading-relaxed truncate-2-lines">{ch.description}</p>
                  </div>

                  <div className="flex gap-2.5 items-center justify-between border-t border-card-border pt-3 mt-2">
                    <span className="text-[9px] text-muted-gray font-bold uppercase">Duration: Weekly</span>
                    
                    {!ch.completed && (
                      <button
                        onClick={(e) => handleJoinLeave(ch.id, e)}
                        className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-lg border transition-all ${
                          isJoined 
                            ? 'bg-[#111a14] border-[#1f2d22] text-white hover:border-danger-red/30 hover:text-danger-red'
                            : 'bg-primary-green border-primary-green text-white hover:bg-green-600'
                        }`}
                      >
                        {isJoined ? 'Leave' : 'Join'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Badges Achievements grid */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-6">
          <div>
            <h3 className="font-extrabold text-sm flex items-center gap-1.5 font-heading">
              <Award className="h-4.5 w-4.5 text-primary-green" /> Achievements
            </h3>
            <span className="text-[10px] text-muted-gray">Badges earned by completing sustainability goals</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {allBadgesList.map((badge) => {
              const isUnlocked = badges.includes(badge.id);
              const IconComp = badge.icon;

              return (
                <div 
                  key={badge.id}
                  className={`p-4 border rounded-2xl text-center flex flex-col items-center justify-center h-36 badge-card transition-all ${
                    isUnlocked 
                      ? 'border-primary-green/20 bg-primary-green/5' 
                      : 'border-card-border opacity-40 grayscale'
                  }`}
                >
                  <div className="badge-inner w-full h-full flex flex-col items-center justify-center relative">
                    <div className={`p-2 rounded-full mb-2 ${isUnlocked ? 'bg-primary-green text-white' : 'bg-muted-gray/10 text-muted-gray'}`}>
                      {isUnlocked ? <IconComp className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                    </div>
                    <h4 className="text-[10px] font-bold text-foreground truncate max-w-full font-heading">{badge.name}</h4>
                    <p className="text-[8px] text-muted-gray mt-1 leading-normal leading-relaxed">{badge.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
