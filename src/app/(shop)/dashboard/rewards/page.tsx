"use client";

import React from 'react';
import { Gift, Trophy, Star, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { UI_STRINGS } from '@/constants/ui';

export default function RewardsPage() {
  const data = {
    ...UI_STRINGS.dashboard,
    rewards: {
      points: "1,250",
      tier: "Gold Member",
      pointsNeeded: "750",
      history: [
        { reason: 'Order #3921 Purchase', date: 'Mar 15, 2026', points: '+125' },
        { reason: 'Bonus: Survey Completion', date: 'Feb 28, 2026', points: '+50' },
        { reason: 'Order #3842 Purchase', date: 'Feb 12, 2026', points: '+240' }
      ]
    }
  };

  const perkIcons = [<Star key="0" />, <TrendingUp key="1" />, <Users key="2" />];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2 text-black">
            {data.rewardsPage.title}
          </h1>
          <p className="text-gray-500 font-medium md:text-lg">{data.rewardsPage.subtitle}</p>
        </div>
        <div className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-6 shadow-2xl shadow-black/20">
           <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Points</p>
              <p className="text-2xl font-black">{data.rewards.points}</p>
           </div>
           <div className="w-px h-8 bg-white/20" />
           <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Tier</p>
              <p className="text-2xl font-black flex items-center gap-2 uppercase">
                 <Trophy size={20} className="text-yellow-400" /> {data.rewards.tier}
              </p>
           </div>
        </div>
      </div>

      {/* Rewards Progress */}
      <section className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-sm">
         <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black uppercase tracking-tight">{data.rewardsPage.progressTitle}</h2>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{data.rewards.pointsNeeded} {data.rewardsPage.pointsSuffix}</span>
         </div>
         <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden mb-8">
            <div className="h-full bg-linear-to-r from-black to-gray-600 rounded-full" style={{ width: '70%' }} />
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.rewardsPage.perks.map((perk: any, i: number) => (
               <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
                     {perkIcons[i % perkIcons.length]}
                  </div>
                  <div>
                     <h4 className="font-bold text-sm uppercase tracking-tight mb-1">{perk.title}</h4>
                     <p className="text-xs text-gray-500 leading-relaxed">{perk.desc}</p>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* Referral Section */}
      <section className="bg-linear-to-br from-[#121212] to-[#333] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden group">
         <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl font-black uppercase tracking-tight mb-6 leading-tight whitespace-pre-line">{data.rewardsPage.referral.title}</h2>
            <p className="text-gray-400 mb-10 text-lg leading-relaxed">{data.rewardsPage.referral.desc}</p>
            
            <div className="flex flex-col sm:flex-row gap-4">
               <div className="flex-1 bg-white/10 backdrop-blur-md rounded-full px-6 py-4 flex items-center justify-between border border-white/10">
                  <span className="font-mono font-bold tracking-widest text-sm">{data.rewardsPage.referral.code}</span>
                  <button className="text-[10px] font-black uppercase tracking-widest text-[#34d399] hover:underline transition-all">Copy</button>
               </div>
               <button className="bg-white text-black px-10 py-4 rounded-full font-black uppercase tracking-widest text-[12px] hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                  {data.rewardsPage.referral.button} <ArrowRight size={16} />
               </button>
            </div>
         </div>
         <Gift size={200} className="absolute -bottom-10 -right-10 text-white/5 group-hover:rotate-12 group-hover:scale-110 transition-all duration-700" />
      </section>

      {/* Transaction History */}
      <section className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
         <div className="px-8 py-6 border-b border-gray-50">
            <h2 className="font-black uppercase tracking-widest text-sm">{data.rewardsPage.historyTitle}</h2>
         </div>
         <div className="divide-y divide-gray-50">
            {data.rewards.history.map((item: any, i: number) => (
               <div key={i} className="px-8 py-6 flex items-center justify-between">
                  <div>
                     <p className="font-bold text-black uppercase text-sm tracking-tight mb-1">{item.reason}</p>
                     <p className="text-xs text-gray-500 font-medium">{item.date}</p>
                  </div>
                  <span className="text-lg font-black text-[#34d399] uppercase">{item.points}</span>
               </div>
            ))}
         </div>
      </section>
    </div>
  );
}
