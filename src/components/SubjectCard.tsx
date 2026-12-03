'use client';

import React from 'react';
import { Lesson, SubjectMeta } from '../types';
import { sounds } from '../lib/audio';
import {
  Calculator,
  Languages,
  BookHeart,
  Sprout,
  MapPin,
  Trees,
  Binary,
  BookOpen,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Play,
} from 'lucide-react';

interface SubjectCardProps {
  subject: SubjectMeta;
  lessons: Lesson[];
  completedLessonIds: string[];
  onStartLesson: (lesson: Lesson) => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  subject,
  lessons,
  completedLessonIds,
  onStartLesson,
}) => {
  const getIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-white' };
    switch (name) {
      case 'Calculator':
        return <Calculator {...props} />;
      case 'Languages':
        return <Languages {...props} />;
      case 'BookHeart':
        return <BookHeart {...props} />;
      case 'Sprout':
        return <Sprout {...props} />;
      case 'MapPin':
        return <MapPin {...props} />;
      case 'Trees':
        return <Trees {...props} />;
      case 'Binary':
        return <Binary {...props} />;
      case 'Cpu':
        return <Cpu {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'BookOpen':
      default:
        return <BookOpen {...props} />;
    }
  };

  const subjectCompletedCount = lessons.filter((l) => completedLessonIds.includes(l.id)).length;
  const progressPercent = lessons.length > 0 ? Math.round((subjectCompletedCount / lessons.length) * 100) : 0;

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3.5">
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-md shrink-0`}
        >
          {getIcon(subject.iconName)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-900 text-lg leading-tight truncate">{subject.name}</h3>
            <span className="text-xs font-bold text-slate-400">
              {subjectCompletedCount}/{lessons.length} hotovo
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium truncate">{subject.description}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${subject.color} transition-all duration-500`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Lesson List */}
      <div className="space-y-2 pt-1">
        {lessons.length === 0 ? (
          <p className="text-xs text-slate-400 italic py-2 text-center">Zatím žádné lekce</p>
        ) : (
          lessons.map((lesson) => {
            const isDone = completedLessonIds.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className={`p-3 rounded-2xl border-2 flex items-center justify-between gap-3 transition-all ${
                  isDone
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-800 truncate">{lesson.title}</span>
                    {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                  </div>
                  <span className="text-xs text-slate-400 font-semibold block truncate">
                    {lesson.exercises.length} úloh • +{lesson.xpReward} XP
                  </span>
                </div>

                <button
                  onClick={() => {
                    sounds.playClick();
                    onStartLesson(lesson);
                  }}
                  className={`px-3.5 py-2 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all active:translate-y-0.5 ${
                    isDone
                      ? 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-brand-green text-white hover:bg-brand-greenDark shadow-[0_2px_0_0_#46A302]'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isDone ? 'Opakovat' : 'Start'}</span>
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
