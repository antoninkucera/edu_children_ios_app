'use client';

import React, { useState } from 'react';
import { RewardItem, UserProfile } from '../types';
import { sounds } from '../lib/audio';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, CheckCircle2, Zap, Gamepad2, IceCream, Moon, Film } from 'lucide-react';

interface RewardsViewProps {
  profile: UserProfile;
  onClaimReward: (rewardId: string) => { success: boolean; message: string; profile?: UserProfile };
}

export const RewardsView: React.FC<RewardsViewProps> = ({ profile, onClaimReward }) => {
  const [claimNotification, setClaimNotification] = useState<string | null>(null);

  const getRewardIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-amber-500' };
    switch (name) {
      case 'Gamepad2':
        return <Gamepad2 {...props} />;
      case 'IceCream':
        return <IceCream {...props} />;
      case 'Moon':
        return <Moon {...props} />;
      case 'Film':
        return <Film {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  const handleClaim = (reward: RewardItem) => {
    sounds.playClick();
    const res = onClaimReward(reward.id);
    if (res.success) {
      sounds.playComplete();
      confetti({ particleCount: 70, spread: 60 });
      setClaimNotification(res.message);
      setTimeout(() => setClaimNotification(null), 5000);
    } else {
      sounds.playIncorrect();
      alert(res.message);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-lg space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-amber-100">
            Dostupný zůstatek na odměny
          </span>
          <Gift className="w-6 h-6 text-white/80" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-black">{profile.xp}</span>
          <span className="text-xl font-bold text-amber-100">XP bodů</span>
        </div>
        <p className="text-xs text-amber-100 font-medium">
          Pilně procvičuj úkoly do školy a proměň své úsilí za super reálné odměny!
        </p>
      </div>

      {/* Claim Notification Toast */}
      {claimNotification && (
        <div className="p-4 bg-emerald-50 border-2 border-emerald-300 text-emerald-800 rounded-2xl font-bold text-sm flex items-center gap-3 animate-fade-in shadow-md">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
          <span>{claimNotification}</span>
        </div>
      )}

      {/* Rewards List */}
      <div className="space-y-3">
        <h3 className="font-black text-slate-900 text-lg">Katalog odměn</h3>

        {profile.rewards.map((reward) => {
          const canAfford = profile.xp >= reward.costXp;
          return (
            <div
              key={reward.id}
              className={`p-4 rounded-3xl border-2 flex items-center justify-between gap-3 transition-all ${
                reward.claimed
                  ? 'bg-slate-50 border-slate-200 opacity-70'
                  : canAfford
                  ? 'bg-white border-amber-300 shadow-md shadow-amber-50'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                  {getRewardIcon(reward.icon)}
                </div>
                <div className="min-w-0">
                  <h4 className="font-black text-slate-800 text-sm leading-snug">{reward.title}</h4>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 mt-0.5">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>{reward.costXp} XP</span>
                  </div>
                  {reward.claimed && (
                    <span className="text-[10px] text-emerald-600 font-black uppercase tracking-wider block mt-1">
                      ✓ Uplatněno – ukaž rodičům
                    </span>
                  )}
                </div>
              </div>

              {!reward.claimed && (
                <button
                  disabled={!canAfford}
                  onClick={() => handleClaim(reward)}
                  className={`px-4 py-2.5 rounded-xl font-black text-xs shrink-0 transition-all active:translate-y-0.5 ${
                    canAfford
                      ? 'bg-amber-400 hover:bg-amber-500 text-slate-900 shadow-[0_3px_0_0_#d97706]'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {canAfford ? 'Odemknout' : 'Málo XP'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
