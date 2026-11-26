'use client';

import React, { useState, useEffect } from 'react';
import { Lesson, UserProfile } from '../types';
import { AppStorage } from '../lib/storage';
import { SUBJECTS } from '../data/initialContent';
import { Header } from '../components/Header';
import { SubjectCard } from '../components/SubjectCard';
import { ExerciseView } from '../components/ExerciseView';
import { LeaderboardView } from '../components/LeaderboardView';
import { RewardsView } from '../components/RewardsView';
import { ParentView } from '../components/ParentView';
import { DailyMixCard } from '../components/DailyMixCard';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [profiles, setProfiles] = useState<Record<string, UserProfile>>({});
  const [activeProfileId, setActiveProfileId] = useState<'child_2' | 'child_5'>('child_2');
  const [currentTab, setCurrentTab] = useState<'learn' | 'leaderboard' | 'rewards' | 'parent'>('learn');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [allLessons, setAllLessons] = useState<Lesson[]>([]);

  const reloadData = () => {
    setProfiles(AppStorage.getProfiles());
    setActiveProfileId(AppStorage.getActiveProfileId());
    setAllLessons(AppStorage.getLessons());
  };

  useEffect(() => {
    reloadData();
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-brand-green border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const activeProfile = profiles[activeProfileId] || AppStorage.getActiveProfile();

  // Filter subjects for the child's grade
  const gradeSubjects = SUBJECTS.filter((s) => s.grade === activeProfile.grade);

  const handleSwitchProfile = (id: 'child_2' | 'child_5') => {
    AppStorage.setActiveProfileId(id);
    setActiveProfileId(id);
  };

  const handleFinishLesson = (earnedXp: number, correctCount: number, totalCount: number) => {
    if (activeLesson) {
      AppStorage.recordLessonCompletion(activeLesson.id, earnedXp, correctCount, totalCount);
      reloadData();
      setActiveLesson(null);
    }
  };

  // If currently solving a lesson, show full-screen exercise view
  if (activeLesson) {
    return (
      <ExerciseView
        lesson={activeLesson}
        onFinish={handleFinishLesson}
        onExit={() => setActiveLesson(null)}
      />
    );
  }

  // If in Parent Mode
  if (currentTab === 'parent') {
    return (
      <ParentView
        profiles={profiles}
        onClose={() => setCurrentTab('learn')}
        onRefreshData={reloadData}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Top Header */}
      <Header
        profile={activeProfile}
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onSwitchProfile={handleSwitchProfile}
        onRequestParentMode={() => setCurrentTab('parent')}
      />

      {/* Main Content Area */}
      <main className="max-w-2xl mx-auto px-4 pt-5">
        {/* TAB 1: LEARN (PROCVIČOVÁNÍ) */}
        {currentTab === 'learn' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-black text-slate-900">
                  Ahoj {activeProfile.avatar} {activeProfile.name}!
                </h1>
                <p className="text-xs text-slate-500 font-bold">Vyber si předmět a získej dnešní XP body:</p>
              </div>
            </div>

            {/* Daily Quick Mix Banner */}
            <DailyMixCard
              profile={activeProfile}
              lessons={allLessons}
              onStartLesson={(lesson) => setActiveLesson(lesson)}
            />

            <div className="grid grid-cols-1 gap-4">
              {gradeSubjects.map((subject) => {
                const subjectLessons = allLessons.filter(
                  (l) => l.subjectId === subject.id && l.grade === activeProfile.grade
                );
                return (
                  <SubjectCard
                    key={`${subject.id}_${subject.grade}`}
                    subject={subject}
                    lessons={subjectLessons}
                    completedLessonIds={activeProfile.completedLessonIds}
                    onStartLesson={(lesson) => setActiveLesson(lesson)}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: LEADERBOARD (ŽEBŘÍČEK) */}
        {currentTab === 'leaderboard' && (
          <LeaderboardView profiles={profiles} currentProfileId={activeProfileId} />
        )}

        {/* TAB 3: REWARDS (ODMĚNY) */}
        {currentTab === 'rewards' && (
          <RewardsView
            profile={activeProfile}
            onClaimReward={(id) => {
              const res = AppStorage.claimReward(id);
              reloadData();
              return res;
            }}
          />
        )}
      </main>
    </div>
  );
}
