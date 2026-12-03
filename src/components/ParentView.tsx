'use client';

import React, { useState } from 'react';
import { Grade, Lesson, MultipleChoiceExercise, SubjectId, UserProfile } from '../types';
import { AppStorage } from '../lib/storage';
import { sounds } from '../lib/audio';
import {
  Shield,
  Camera,
  PlusCircle,
  BarChart3,
  CheckCircle,
  KeyRound,
  ArrowLeft,
  Sparkles,
  Layers,
} from 'lucide-react';

interface ParentViewProps {
  profiles: Record<string, UserProfile>;
  onClose: () => void;
  onRefreshData: () => void;
}

export const ParentView: React.FC<ParentViewProps> = ({ profiles, onClose, onRefreshData }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<'stats' | 'ai-generator' | 'manual-create'>('stats');

  // AI Generator state
  const [selectedGrade, setSelectedGrade] = useState<Grade>(2);
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('matematika');
  const [topicInput, setTopicInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPreview, setGeneratedPreview] = useState<Lesson | null>(null);

  // Manual Question state
  const [manualTitle, setManualTitle] = useState('');
  const [manualQuestion, setManualQuestion] = useState('');
  const [manualOptions, setManualOptions] = useState(['', '', '', '']);
  const [manualCorrectIdx, setManualCorrectIdx] = useState(0);
  const [manualSuccessMsg, setManualSuccessMsg] = useState<string | null>(null);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (AppStorage.verifyPin(pinInput)) {
      sounds.playCorrect();
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      sounds.playIncorrect();
      setPinError(true);
      setPinInput('');
    }
  };

  // Simulated AI parsing from textbook photo or topic prompt
  const handleGenerateAI = () => {
    if (!topicInput.trim()) {
      alert('Zadejte prosím téma nebo nahrajte fotku.');
      return;
    }
    sounds.playClick();
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      sounds.playComplete();

      const newLesson: Lesson = {
        id: `ai_lesson_${Date.now()}`,
        grade: selectedGrade,
        subjectId: selectedSubject,
        title: topicInput,
        description: `AI vygenerováno pro ${selectedGrade}. třídu`,
        xpReward: 30,
        exercises: [
          {
            id: `ai_ex_1_${Date.now()}`,
            type: 'multiple_choice',
            question: `Zkušební otázka k tématu: ${topicInput}`,
            options: ['Správná možnost A', 'Chybná možnost B', 'Chybná možnost C', 'Chybná možnost D'],
            correctIndex: 0,
            explanation: 'Vysvětlení vygenerované umělou inteligencí z podkladů.',
          },
          {
            id: `ai_ex_2_${Date.now()}`,
            type: 'multiple_choice',
            question: `Druhá ověřovací úloha pro: ${topicInput}`,
            options: ['Odpověď 1', 'Správná odpověď 2', 'Odpověď 3', 'Odpověď 4'],
            correctIndex: 1,
            explanation: 'Skvělé pochopení látky.',
          },
        ],
      };

      setGeneratedPreview(newLesson);
    }, 1200);
  };

  const handleApproveAILesson = () => {
    if (!generatedPreview) return;
    AppStorage.addLesson(generatedPreview);
    sounds.playCorrect();
    alert(`Lekce "${generatedPreview.title}" byla úspěšně schválena a přidána do aplikace pro ${generatedPreview.grade}. třídu!`);
    setGeneratedPreview(null);
    setTopicInput('');
    onRefreshData();
  };

  const handleCreateManualLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle || !manualQuestion || manualOptions.some((o) => !o.trim())) {
      alert('Prosím vyplňte název, otázku i všechny 4 možnosti.');
      return;
    }

    const ex: MultipleChoiceExercise = {
      id: `manual_ex_${Date.now()}`,
      type: 'multiple_choice',
      question: manualQuestion,
      options: [...manualOptions],
      correctIndex: manualCorrectIdx,
    };

    const newLesson: Lesson = {
      id: `manual_lesson_${Date.now()}`,
      grade: selectedGrade,
      subjectId: selectedSubject,
      title: manualTitle,
      description: 'Vlastní cvičení vytvořené rodičem',
      xpReward: 25,
      exercises: [ex],
    };

    AppStorage.addLesson(newLesson);
    sounds.playCorrect();
    setManualSuccessMsg(`Lekce "${manualTitle}" byla úspěšně uložena!`);
    setManualTitle('');
    setManualQuestion('');
    setManualOptions(['', '', '', '']);
    setManualCorrectIdx(0);
    onRefreshData();
    setTimeout(() => setManualSuccessMsg(null), 4000);
  };

  // PIN Lock Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-center items-center p-6">
        <div className="w-full max-w-xs space-y-6 text-center">
          <div className="w-16 h-16 bg-slate-800 border border-slate-700 rounded-3xl mx-auto flex items-center justify-center">
            <KeyRound className="w-8 h-8 text-amber-400" />
          </div>

          <div>
            <h2 className="text-2xl font-black">Rodičovská zóna</h2>
            <p className="text-xs text-slate-400 mt-1">
              Zadejte PIN pro přístup k přehledu dětí a správě učiva (výchozí: 1234)
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="••••"
              autoFocus
              className="w-full text-center tracking-[1em] text-3xl font-black py-3 bg-slate-800 border-2 border-slate-700 focus:border-amber-400 rounded-2xl outline-none"
            />

            {pinError && <p className="text-xs font-bold text-rose-400">Nesprávný PIN. Zkuste to znovu.</p>}

            <button
              type="submit"
              className="w-full py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black rounded-xl transition-all"
            >
              Odemknout
            </button>
          </form>

          <button onClick={onClose} className="text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1 mx-auto">
            <ArrowLeft className="w-4 h-4" />
            <span>Zpět k aplikaci</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Header */}
      <div className="bg-slate-900 text-white p-4 sticky top-0 z-20 shadow-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-400" />
            <h2 className="font-black text-sm">Rodičovská administrace</h2>
          </div>
          <button
            onClick={onClose}
            className="text-xs font-bold bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg text-slate-300"
          >
            Zavřít
          </button>
        </div>

        {/* Tab switcher */}
        <div className="max-w-2xl mx-auto flex gap-2 mt-3 pt-2 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'stats' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Statistika</span>
          </button>
          <button
            onClick={() => setActiveTab('ai-generator')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'ai-generator' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>AI z fotky</span>
          </button>
          <button
            onClick={() => setActiveTab('manual-create')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'manual-create' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Vlastní otázka</span>
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full p-4 space-y-6 flex-1 pb-16">
        {/* TAB 1: STATS */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <h3 className="font-black text-slate-900 text-lg">Přehled dětí a aktivita</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.values(profiles).map((p) => (
                <div key={p.id} className="bg-white p-5 rounded-3xl border-2 border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{p.avatar}</span>
                    <div>
                      <h4 className="font-black text-slate-900 text-sm">{p.name}</h4>
                      <span className="text-xs text-slate-400 font-bold">{p.grade}. třída</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center pt-2 border-t border-slate-100">
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <span className="text-[10px] text-slate-400 font-bold block">Celkem XP</span>
                      <span className="font-black text-amber-600 text-base">{p.xp} XP</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <span className="text-[10px] text-slate-400 font-bold block">Denní řada</span>
                      <span className="font-black text-orange-600 text-base">{p.streak} dny</span>
                    </div>
                  </div>

                  <div className="text-xs font-semibold text-slate-600 space-y-1 pt-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Splněných lekcí:</span>
                      <span className="font-black">{p.completedLessonIds.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Naposledy aktivní:</span>
                      <span className="font-black">{p.lastActiveDate || 'Dnes'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: AI GENERATOR */}
        {activeTab === 'ai-generator' && (
          <div className="bg-white p-5 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h3 className="font-black text-slate-900 text-base">Generování lekce z fotky nebo tématu</h3>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Vyfoťte stránku ze sešitu / učebnice nebo zadejte téma (např. „Vyjmenovaná slova po L“, „Převody jednotek délky“). AI automaticky připraví interaktivní Duolingo otázky.
            </p>

            {/* Target Selectors */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Třída:</label>
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(Number(e.target.value) as Grade)}
                  className="w-full p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-xs"
                >
                  <option value={2}>2. třída (8 let)</option>
                  <option value={5}>5. třída (11 let)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Předmět:</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value as SubjectId)}
                  className="w-full p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-xs"
                >
                  {selectedGrade === 2 ? (
                    <>
                      <option value="matematika">Matematika</option>
                      <option value="anglictina">Angličtina</option>
                      <option value="basnicky">Básničky</option>
                      <option value="prvouka">Prvouka</option>
                      <option value="ai-logika">AI &amp; Logika</option>
                      <option value="digitalni-kompas">Digitální kompas &amp; Život</option>
                    </>
                  ) : (
                    <>
                      <option value="vlastiveda">Vlastivěda</option>
                      <option value="prirodoveda">Přírodověda</option>
                      <option value="matematika">Matematika</option>
                      <option value="cesky-jazyk">Český jazyk</option>
                      <option value="anglictina">Angličtina</option>
                      <option value="ai-logika">AI &amp; Logika</option>
                      <option value="digitalni-kompas">Digitální kompas &amp; Život</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {/* Photo / Topic input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 block">Zadání / Téma cvičení:</label>
              <textarea
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder="Např.: Zítra píšeme test na roční období a měsíce v roce, vytvoř 4 otázky."
                rows={3}
                className="w-full p-3 bg-slate-50 border-2 border-slate-200 rounded-xl font-medium text-xs outline-none focus:border-indigo-500"
              />

              {/* Photo Upload Mock */}
              <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl cursor-pointer text-xs font-bold text-slate-600 bg-slate-50/50">
                <Camera className="w-4 h-4 text-slate-400" />
                <span>Nahrát fotku sešitu z mobilu</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setTopicInput(`Fotka sešitu: ${e.target.files[0].name} (analyzuji zadání cvičení...)`);
                    }
                  }}
                />
              </label>
            </div>

            <button
              disabled={isGenerating}
              onClick={handleGenerateAI}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:translate-y-0.5 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGenerating ? 'AI analyzuje zadání...' : 'Vygenerovat návrh úloh'}</span>
            </button>

            {/* Generated Preview & Approval */}
            {generatedPreview && (
              <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl space-y-3 mt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-black text-emerald-900 text-sm">Návrh vygenerované lekce</h4>
                </div>

                <div className="bg-white p-3 rounded-xl border border-emerald-200 text-xs space-y-1">
                  <span className="font-black text-slate-800 block">{generatedPreview.title}</span>
                  <span className="text-slate-500 block">Počet úloh: {generatedPreview.exercises.length}</span>
                </div>

                <button
                  onClick={handleApproveAILesson}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-sm transition-all"
                >
                  ✓ Schválit a publikovat dětem do aplikace
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MANUAL QUESTION CREATOR */}
        {activeTab === 'manual-create' && (
          <form onSubmit={handleCreateManualLesson} className="bg-white p-5 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-500" />
              <h3 className="font-black text-slate-900 text-base">Vytvoření vlastní otázky</h3>
            </div>

            {manualSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold">
                {manualSuccessMsg}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Třída:</label>
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(Number(e.target.value) as Grade)}
                  className="w-full p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-xs"
                >
                  <option value={2}>2. třída (8 let)</option>
                  <option value={5}>5. třída (11 let)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">Předmět:</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value as SubjectId)}
                  className="w-full p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-xs"
                >
                  {selectedGrade === 2 ? (
                    <>
                      <option value="matematika">Matematika</option>
                      <option value="anglictina">Angličtina</option>
                      <option value="basnicky">Básničky</option>
                      <option value="prvouka">Prvouka</option>
                      <option value="ai-logika">AI &amp; Logika</option>
                      <option value="digitalni-kompas">Digitální kompas &amp; Život</option>
                    </>
                  ) : (
                    <>
                      <option value="vlastiveda">Vlastivěda</option>
                      <option value="prirodoveda">Přírodověda</option>
                      <option value="matematika">Matematika</option>
                      <option value="cesky-jazyk">Český jazyk</option>
                      <option value="anglictina">Angličtina</option>
                      <option value="ai-logika">AI &amp; Logika</option>
                      <option value="digitalni-kompas">Digitální kompas &amp; Život</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Název lekce:</label>
              <input
                type="text"
                value={manualTitle}
                onChange={(e) => setManualTitle(e.target.value)}
                placeholder="Např. Opakování na páteční písemku"
                className="w-full p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-xs font-bold outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Otázka / Zadání:</label>
              <input
                type="text"
                value={manualQuestion}
                onChange={(e) => setManualQuestion(e.target.value)}
                placeholder="Např. Jaké je hlavní město Slovenska?"
                className="w-full p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-xs font-bold outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 block">Možnosti odpovědí (označte správnou):</label>
              {manualOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correct_option"
                    checked={manualCorrectIdx === idx}
                    onChange={() => setManualCorrectIdx(idx)}
                    className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                  />
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const next = [...manualOptions];
                      next[idx] = e.target.value;
                      setManualOptions(next);
                    }}
                    placeholder={`Možnost ${String.fromCharCode(65 + idx)}`}
                    className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-brand-green hover:bg-brand-greenDark active:translate-y-0.5 text-white font-black text-xs rounded-xl shadow-md transition-all"
            >
              Uložit a přidat do aplikace
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
