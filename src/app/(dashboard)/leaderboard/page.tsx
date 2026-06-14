'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/store/AppContext';
import { 
  Trophy, 
  Award, 
  ChevronUp, 
  ChevronDown, 
  Minus,
  Search,
  Calendar,
  Layers
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LeaderboardPage() {
  const { leaderboard, user } = useApp();
  const [filterPeriod, setFilterPeriod] = useState<'week' | 'month' | 'allTime'>('month');

  if (!user) return null;

  // Podium Positions mapping (1st = center, 2nd = left, 3rd = right)
  const podiumUsers = [
    leaderboard.find(u => u.rank === 2), // 2nd Place
    leaderboard.find(u => u.rank === 1), // 1st Place
    leaderboard.find(u => u.rank === 3), // 3rd Place
  ].filter(Boolean) as typeof leaderboard;

  // Remaining users list
  const tableUsers = leaderboard.filter(u => u.rank > 3);

  // My ranking card metadata
  const myLeaderboardStats = leaderboard.find(u => u.userId === user.uid) || {
    rank: 6,
    displayName: user.displayName,
    photoURL: user.photoURL,
    score: 82,
    xp: user.xp
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Global Standings</span>
          <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Eco Leaderboard</h1>
          <p className="text-xs text-muted-gray mt-1">Compete with climate pioneers globally based on ECO scores and weekly accomplishments.</p>
        </div>

        {/* Filter controls */}
        <div className="flex bg-[#111a14] border border-[#1f2d22] p-1 rounded-xl gap-1 self-start">
          {[
            { id: 'week', label: 'This Week' },
            { id: 'month', label: 'This Month' },
            { id: 'allTime', label: 'All Time' }
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFilterPeriod(opt.id as any)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                filterPeriod === opt.id
                  ? 'bg-primary-green text-white shadow-xs'
                  : 'text-muted-gray hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Podium Layout */}
      <div className="glass-panel p-8 rounded-3xl border border-card-border flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-tr from-[#111a14]/20 via-[#111a14]/60 to-[#111a14]/20">
        
        <div className="flex flex-col sm:flex-row items-end justify-center gap-6 sm:gap-12 w-full max-w-2xl py-6">
          
          {podiumUsers.map((item, idx) => {
            const isFirst = item.rank === 1;
            const isSecond = item.rank === 2;
            const isThird = item.rank === 3;

            // Height scaling for podium positions
            let podiumHeight = 'h-36';
            let crownColor = 'text-slate-300';
            if (isFirst) {
              podiumHeight = 'h-48';
              crownColor = 'text-accent-lime';
            } else if (isThird) {
              podiumHeight = 'h-28';
              crownColor = 'text-[#b45309]'; // Bronze
            }

            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={item.userId}
                className={`flex flex-col items-center w-36 ${
                  isFirst ? 'order-1 sm:order-2 z-10' : isSecond ? 'order-2 sm:order-1' : 'order-3'
                }`}
              >
                {/* User photo */}
                <div className="relative mb-3 flex flex-col items-center">
                  {isFirst && (
                    <Trophy className="h-6 w-6 text-accent-lime absolute -top-5 fill-current animate-bounce" />
                  )}
                  <img 
                    src={item.photoURL} 
                    alt={item.displayName}
                    className={`rounded-2xl object-cover ${
                      isFirst ? 'w-16 h-16 border-2 border-accent-lime shadow-lg' : 'w-12 h-12 border border-card-border'
                    }`}
                  />
                  <span className={`absolute -bottom-2 font-mono font-black text-xs px-2 py-0.5 rounded-full ${
                    isFirst ? 'bg-accent-lime text-[#0a0f0d]' : 'bg-[#111a14] text-muted-gray border border-card-border'
                  }`}>
                    #{item.rank}
                  </span>
                </div>

                {/* Details */}
                <div className="text-center w-full overflow-hidden mb-2">
                  <h4 className="text-xs font-bold truncate text-foreground font-heading">{item.displayName}</h4>
                  <span className="font-mono text-xs text-primary-green font-bold">{item.score} Score</span>
                </div>

                {/* Podium Stand */}
                <div className={`w-full bg-primary-green/10 border-t border-card-border rounded-t-2xl flex flex-col items-center justify-center gap-1.5 ${podiumHeight}`}>
                  <span className="font-mono text-sm font-black text-muted-gray">{item.xp} XP</span>
                </div>

              </motion.div>
            );
          })}
          
        </div>

      </div>

      {/* Leaderboard Ranks Table */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-card-border space-y-4">
        <h3 className="font-extrabold text-sm border-b border-card-border pb-3 flex items-center gap-2 font-heading">
          <Layers className="h-4.5 w-4.5 text-primary-green" /> Leaderboard Standing
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-card-border text-[9px] font-bold text-muted-gray uppercase tracking-wider">
                <th className="p-3">Rank</th>
                <th className="p-3">User</th>
                <th className="p-3 text-right">Eco Score</th>
                <th className="p-3 text-right">XP Points</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {tableUsers.map((item) => (
                <tr key={item.userId} className="border-b border-card-border last:border-0 hover:bg-primary-green/[0.02] transition-colors">
                  <td className="p-3 font-mono font-bold text-muted-gray">#{item.rank}</td>
                  <td className="p-3 font-bold flex items-center gap-2.5">
                    <img src={item.photoURL} alt={item.displayName} className="h-8 w-8 rounded-xl object-cover" />
                    <span className="text-foreground">{item.displayName}</span>
                  </td>
                  <td className="p-3 text-right font-mono font-bold text-primary-green">{item.score}</td>
                  <td className="p-3 text-right font-mono font-bold text-foreground">{item.xp} XP</td>
                  <td className="p-3 text-right">
                    <ChevronUp className="h-4 w-4 text-primary-green shrink-0 ml-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sticky My Rank card at bottom */}
      <div className="sticky bottom-6 z-20">
        <div className="glass-panel p-4 rounded-2xl border-2 border-primary-green bg-primary-green/10 flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-mono font-black text-sm text-primary-green w-8">
              #{myLeaderboardStats.rank}
            </span>
            <img 
              src={myLeaderboardStats.photoURL} 
              alt="My Avatar"
              className="h-9 w-9 rounded-xl object-cover border border-primary-green/30"
            />
            <div className="truncate">
              <h4 className="text-xs font-bold truncate text-foreground font-heading">
                {myLeaderboardStats.displayName} <span className="text-[9px] font-black text-primary-green uppercase ml-1">(Your Rank)</span>
              </h4>
              <span className="text-[9px] text-muted-gray font-semibold">Eco Score: {myLeaderboardStats.score} / 100</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] bg-primary-green text-white font-black px-2.5 py-1 rounded-lg">
              {myLeaderboardStats.xp} XP
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
