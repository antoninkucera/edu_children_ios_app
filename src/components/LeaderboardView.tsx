'use client';

import React, { useState } from 'react';
import { UserProfile } from '../types';
import { sounds } from '../lib/audio';
import confetti from 'canvas-confetti';
import { Trophy, Flame, Award, Heart, Sparkles } from 'lucide-react';

interface LeaderboardViewProps {
  profiles: Record<string, UserProfile>;
  currentProfileId: string;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ profiles, currentProfileId }) => {
  const [cheered, setCheered] = useState(false);

  const sortedProfiles = Object.values(profiles).sort((a, b) => b.xp - a.xp);
  const leader = sortedProfiles[0];
  const second = sortedProfiles[1];

  const handleCheer = () => {
    sounds.playCorrect();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    setCheered(true);
    setTimeout(() => setCheered(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div className="text-center space-y-1">
        <div className="inline-flex p-3 bg-amber-100 rounded-3xl text-amber-600 mb-2">
          <Trophy className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900">Sourozenecký souboj</h2>
        <p className="text-xs text-slate-500 font-bold">Kdo tento týden nasbírá více XP za učení?</p>
      </div>

      {/* Podium Cards */}
      <div className="grid grid-cols-2 gap-3.5">
        {sortedProfiles.map((p, index) => {
          const isFirst = index === 0;
          const isCurrent = p.id === currentProfileId;
          return (
            <div
              key={p.id}
              className={`p-4 rounded-3xl border-2 text-center relative transition-all ${
                isFirst
                  ? 'bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-md shadow-amber-100'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              {/* Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span
                  className={`px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm flex items-center gap-1 ${
                    isFirst ? 'bg-amber-400 text-slate-900' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isFirst ? '👑 1. Místo' : '🥈 2. Místo'}
                </span>
              </div>

              {/* Avatar */}
              <div className="text-4xl mt-3 mb-1 transform hover:scale-110 transition-transform">
                {p.avatar}
              </div>

              <h3 className="font-black text-slate-900 text-sm truncate">{p.name}</h3>
              <p className="text-xs text-slate-400 font-bold mb-3">{p.grade}. třída</p>

              {/* Stats */}
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <div className="bg-amber-50 rounded-xl py-1.5 px-2">
                  <span className="text-xs text-slate-500 font-semibold block">Celkem</span>
                  <span className="font-black text-amber-600 text-lg">{p.xp} XP</span>
                </div>

                <div className="flex items-center justify-center gap-1 text-xs font-bold text-orange-600">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>{p.streak} dny řada</span>
                </div>
              </div>

              {isCurrent && (
                <div className="mt-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md">
                    To jsi ty
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sibling friendly cheer button */}
      <div className="bg-indigo-50 border-2 border-indigo-200 rounded-3xl p-5 text-center space-y-3">
        <Sparkles className="w-6 h-6 text-indigo-500 mx-auto" />
        <h4 className="font-black text-slate-900 text-sm">Fandíme si navzájem!</h4>
        <p className="text-xs text-slate-600 font-medium">
          Každá splněná lekce posune nejen tebe, ale pomáhá i tvému sourozenci v motivaci.
        </p>

        <button
          onClick={handleCheer}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:translate-y-0.5 text-white font-black text-xs rounded-xl shadow-[0_3px_0_0_#4338ca] flex items-center justify-center gap-1.5 mx-auto transition-all"
        >
          <Heart className={`w-4 h-4 ${cheered ? 'fill-current text-rose-300' : ''}`} />
          <span>{cheered ? 'Posláno! 🎉' : 'Poslat sourozenci podporu'}</span>
        </button>
      </div>

      {/* Weekly Progress Comparison Bar */}
      {leader && second && (
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-3">
          <h4 className="font-black text-slate-900 text-sm flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-green" />
            <span>Porovnání celkových XP</span>
          </h4>

          {/* Bar comparison */}
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                <span>{leader.name}</span>
                <span>{leader.xp} XP</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full w-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                <span>{second.name}</span>
                <span>{second.xp} XP</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${leader.xp > 0 ? Math.min(100, Math.round((second.xp / leader.xp) * 100)) : 50}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
