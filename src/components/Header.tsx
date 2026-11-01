'use client';

import React, { useState } from 'react';
import { UserProfile } from '../types';
import { sounds } from '../lib/audio';
import { Flame, Zap, Volume2, VolumeX, Shield, Trophy, Gift, BookOpen } from 'lucide-react';

interface HeaderProps {
  profile: UserProfile;
  currentTab: 'learn' | 'leaderboard' | 'rewards' | 'parent';
  onSelectTab: (tab: 'learn' | 'leaderboard' | 'rewards' | 'parent') => void;
  onSwitchProfile: (id: 'child_2' | 'child_5') => void;
  onRequestParentMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  currentTab,
  onSelectTab,
  onSwitchProfile,
  onRequestParentMode,
}) => {
  const [soundOn, setSoundOn] = useState(sounds.isSoundEnabled());

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    sounds.setSoundEnabled(next);
    if (next) sounds.playClick();
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-slate-100 shadow-sm transition-all">
      {/* Top utility row */}
      <div className="max-w-2xl mx-auto px-4 pt-3 pb-2 flex items-center justify-between gap-2">
        {/* Profile Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl">
          <button
            onClick={() => {
              sounds.playClick();
              onSwitchProfile('child_2');
            }}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
              profile.id === 'child_2'
                ? 'bg-amber-400 text-slate-900 shadow-sm scale-102'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="text-sm">⚽</span> Matyáš (2.)
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              onSwitchProfile('child_5');
            }}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
              profile.id === 'child_5'
                ? 'bg-sky-500 text-white shadow-sm scale-102'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="text-sm">🌟</span> Adélka (5.)
          </button>
        </div>

        {/* Stats: Streak & XP */}
        <div className="flex items-center gap-2">
          {/* Streak */}
          <div className="flex items-center gap-1 bg-orange-50 border border-orange-200 text-orange-600 px-2.5 py-1 rounded-xl text-xs font-black">
            <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
            <span>{profile.streak}</span>
          </div>

          {/* XP */}
          <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-600 px-2.5 py-1 rounded-xl text-xs font-black">
            <Zap className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>{profile.xp} XP</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Přepnout zvuk"
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
          </button>

          {/* Parent Mode Lock */}
          <button
            onClick={onRequestParentMode}
            title="Rodičovská zóna"
            className="p-1.5 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
          >
            <Shield className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <nav className="max-w-2xl mx-auto px-4 flex items-center justify-around border-t border-slate-100 pt-1">
        <button
          onClick={() => {
            sounds.playClick();
            onSelectTab('learn');
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-black border-b-2 transition-all ${
            currentTab === 'learn'
              ? 'border-brand-green text-brand-greenDark'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Procvičování</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            onSelectTab('leaderboard');
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-black border-b-2 transition-all ${
            currentTab === 'leaderboard'
              ? 'border-brand-blue text-brand-blueDark'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Žebříček</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            onSelectTab('rewards');
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-black border-b-2 transition-all ${
            currentTab === 'rewards'
              ? 'border-brand-yellow text-brand-yellowDark'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Gift className="w-4 h-4" />
          <span>Odměny</span>
        </button>
      </nav>
    </header>
  );
};
