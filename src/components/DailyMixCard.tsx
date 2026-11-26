'use client';

import React from 'react';
import { Lesson, UserProfile } from '../types';
import { Zap, Play, Sparkles } from 'lucide-react';
import { sounds } from '../lib/audio';

interface DailyMixCardProps {
  profile: UserProfile;
  lessons: Lesson[];
  onStartLesson: (lesson: Lesson) => void;
}

export const DailyMixCard: React.FC<DailyMixCardProps> = ({
  profile,
  lessons,
  onStartLesson,
}) => {
  const handleLaunchMix = () => {
    sounds.playClick();

    // 1. Filter lessons for child's grade
    const gradeLessons = lessons.filter((l) => l.grade === profile.grade);

    // 2. Prefer exercises from completed lessons, fallback to all grade lessons
    const completedGradeLessons = gradeLessons.filter((l) =>
      profile.completedLessonIds.includes(l.id)
    );

    const poolLessons =
      completedGradeLessons.length >= 2 ? completedGradeLessons : gradeLessons;

    const allExercises = poolLessons.flatMap((l) => l.exercises);

    if (allExercises.length === 0) return;

    // 3. Shuffle exercises and pick 5
    const shuffled = [...allExercises].sort(() => 0.5 - Math.random());
    const pickedExercises = shuffled.slice(0, 5);

    const dailyMixLesson: Lesson = {
      id: `daily_mix_${Date.now()}`,
      subjectId: 'matematika',
      grade: profile.grade,
      title: '⚡ Bleskový denní mix',
      description: '5 náhodných otázek z probrané látky pro udržení denní řady!',
      xpReward: 30,
      exercises: pickedExercises,
    };

    onStartLesson(dailyMixLesson);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-4 text-white shadow-lg border-2 border-amber-300/40">
      {/* Background decorative circles */}
      <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10 blur-xl pointer-events-none" />
      <div className="absolute -left-4 -top-4 w-20 h-20 rounded-full bg-yellow-300/20 blur-lg pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 border border-white/30 shadow-inner">
            <Zap className="w-7 h-7 text-yellow-200 fill-yellow-300 animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black tracking-tight text-white drop-shadow-sm">
                Bleskový denní trénink
              </h2>
              <span className="inline-flex items-center gap-1 bg-yellow-300/30 text-yellow-100 text-[10px] font-black px-2 py-0.5 rounded-full border border-yellow-200/30">
                <Sparkles className="w-2.5 h-2.5" /> +30 XP
              </span>
            </div>
            <p className="text-xs text-amber-100 font-semibold mt-0.5 max-w-sm">
              5 náhodných otázek z probrané látky pro zopakování a udržení tvé denní řady!
            </p>
          </div>
        </div>

        <button
          onClick={handleLaunchMix}
          className="self-stretch sm:self-auto px-5 py-3 rounded-2xl bg-white text-orange-600 font-black text-xs uppercase tracking-wider shadow-md hover:bg-amber-50 active:scale-95 transition-all flex items-center justify-center gap-2 shrink-0 border-b-4 border-orange-200"
        >
          <Play className="w-4 h-4 fill-orange-600" />
          Spustit mix
        </button>
      </div>
    </div>
  );
};
