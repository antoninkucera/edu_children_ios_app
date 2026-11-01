'use client';

import React, { useState, useEffect } from 'react';
import { Exercise, Lesson } from '../types';
import { sounds } from '../lib/audio';
import confetti from 'canvas-confetti';
import { X, CheckCircle, AlertCircle, ArrowRight, Sparkles, HelpCircle, Volume2 } from 'lucide-react';

interface ExerciseViewProps {
  lesson: Lesson;
  onFinish: (earnedXp: number, correctCount: number, totalCount: number) => void;
  onExit: () => void;
}

export const ExerciseView: React.FC<ExerciseViewProps> = ({ lesson, onFinish, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exercisesQueue, setExercisesQueue] = useState<Exercise[]>([...lesson.exercises]);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);

  // Exercise interaction state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [mathAnswer, setMathAnswer] = useState<string>('');
  const [matchingSelectedLeft, setMatchingSelectedLeft] = useState<string | null>(null);
  const [matchingMatched, setMatchingMatched] = useState<string[]>([]);
  const [matchingShuffledRight, setMatchingShuffledRight] = useState<{ left: string; right: string }[]>([]);
  const [fillBlankAnswers, setFillBlankAnswers] = useState<Record<number, string>>({});
  const [poemOrder, setPoemOrder] = useState<number[]>([]);

  // Feedback banner state: null | 'correct' | 'incorrect'
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [showExplanation, setShowExplanation] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentExercise = exercisesQueue[currentIndex];
  const progressPercent = Math.min(100, Math.round(((lesson.exercises.length - exercisesQueue.length + currentIndex) / lesson.exercises.length) * 100));

  const renderOptionContent = (opt: string) => {
    const match = opt.match(/^(.*?)\s*\((.*?)\)$/);
    if (match) {
      return (
        <span className="inline-block align-middle">
          <span className="block text-base font-black text-slate-900 leading-tight">{match[1]}</span>
          <span className="block text-xs font-semibold text-slate-500 mt-0.5">({match[2]})</span>
        </span>
      );
    }
    return <span className="align-middle">{opt}</span>;
  };

  // Initialize exercise state when current index changes
  useEffect(() => {
    setSelectedOption(null);
    setMathAnswer('');
    setMatchingSelectedLeft(null);
    setMatchingMatched([]);
    setFillBlankAnswers({});
    setFeedback(null);
    setShowExplanation(null);

    if (currentExercise && currentExercise.type === 'matching') {
      // Shuffle right items with Fisher-Yates algorithm
      const shuffled = [...currentExercise.pairs];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      // If by chance 1st element matches and length > 1, swap to guarantee difference
      if (shuffled.length > 1 && shuffled.every((item, idx) => item.left === currentExercise.pairs[idx].left)) {
        [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
      }
      setMatchingShuffledRight(shuffled);
    }

    if (currentExercise && currentExercise.type === 'poem_order') {
      setPoemOrder(currentExercise.scrambledLines.map((_, i) => i));
    }

    if (currentExercise && currentExercise.type === 'listening') {
      // Auto-play listening audio with small delay
      const timer = setTimeout(() => {
        sounds.speakEnglish(currentExercise.audioText);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, currentExercise]);

  if (!currentExercise || isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-100 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-amber-400 rounded-3xl flex items-center justify-center shadow-lg mb-6 animate-bounce">
          <Sparkles className="w-14 h-14 text-white" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-2">Lekce dokončena!</h2>
        <p className="text-slate-600 font-bold mb-6">Skvělá práce, látku jsi zvládl(a) na jedničku.</p>

        <div className="bg-white border-2 border-amber-200 rounded-2xl p-5 w-full max-w-sm shadow-md mb-8">
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-slate-500 font-bold">Získané XP</span>
            <span className="text-amber-500 font-black text-xl">+{lesson.xpReward} XP</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-slate-500 font-bold">Úspěšnost</span>
            <span className="text-emerald-500 font-black text-xl">
              {totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 100}%
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            onFinish(lesson.xpReward, correctCount, totalAttempts);
          }}
          className="w-full max-w-sm py-4 bg-brand-green hover:bg-brand-greenDark active:translate-y-1 text-white font-black text-lg rounded-2xl shadow-[0_5px_0_0_#46A302] transition-all"
        >
          Pokračovat domů
        </button>
      </div>
    );
  }

  const handleVerify = () => {
    setTotalAttempts((prev) => prev + 1);
    let isCorrect = false;
    let explanationText: string | undefined = undefined;

    if (currentExercise.type === 'multiple_choice') {
      isCorrect = selectedOption === currentExercise.correctIndex;
      explanationText = currentExercise.explanation;
    } else if (currentExercise.type === 'listening') {
      isCorrect = selectedOption === currentExercise.correctIndex;
      explanationText = currentExercise.explanation;
    } else if (currentExercise.type === 'math_input') {
      isCorrect = parseInt(mathAnswer, 10) === currentExercise.correctAnswer;
      explanationText = currentExercise.hint;
    } else if (currentExercise.type === 'matching') {
      isCorrect = matchingMatched.length === currentExercise.pairs.length;
    } else if (currentExercise.type === 'fill_blank') {
      isCorrect = currentExercise.correctAnswers.every((ans, idx) => fillBlankAnswers[idx] === ans);
      explanationText = currentExercise.explanation;
    } else if (currentExercise.type === 'poem_order') {
      isCorrect = poemOrder.every((pos, idx) => pos === currentExercise.correctOrder[idx]);
    }

    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      sounds.playCorrect();
      setFeedback('correct');
      setShowExplanation(explanationText || null);
    } else {
      sounds.playIncorrect();
      setFeedback('incorrect');
      setShowExplanation(explanationText || null);
      // Spaced repetition: append back to the end of the lesson queue
      setExercisesQueue((prev) => [...prev, currentExercise]);
    }
  };

  const handleNext = () => {
    sounds.playClick();
    if (currentIndex + 1 >= exercisesQueue.length) {
      sounds.playComplete();
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      setIsCompleted(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between max-w-2xl mx-auto shadow-xl">
      {/* Top progress bar header */}
      <div className="p-4 bg-white border-b border-slate-200 flex items-center gap-4 sticky top-0 z-20">
        <button
          onClick={() => {
            if (confirm('Chceš opustit procvičování? Neuložený postup se ztratí.')) {
              onExit();
            }
          }}
          className="text-slate-400 hover:text-slate-600 p-1"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Duolingo style green bar */}
        <div className="flex-1 h-3.5 bg-slate-200 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full bg-brand-green rounded-full transition-all duration-300"
            style={{ width: `${Math.max(6, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Main Exercise Area */}
      <div className="flex-1 p-5 flex flex-col justify-center">
        {/* MULTIPLE CHOICE */}
        {currentExercise.type === 'multiple_choice' && (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                {currentExercise.question}
              </h2>
              {currentExercise.speechText && (
                <button
                  onClick={() => sounds.speakEnglish(currentExercise.speechText!)}
                  className="p-3 bg-sky-100 hover:bg-sky-200 text-brand-blue rounded-2xl shrink-0 transition-transform active:scale-95 shadow-sm"
                  title="Poslechnout výslovnost"
                >
                  <Volume2 className="w-6 h-6" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3">
              {currentExercise.options.map((opt, idx) => (
                <button
                  key={idx}
                  disabled={feedback !== null}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedOption(idx);
                  }}
                  className={`w-full p-4 rounded-2xl text-left font-bold text-base transition-all border-2 ${
                    selectedOption === idx
                      ? 'border-brand-blue bg-sky-50 text-brand-blueDark shadow-[0_4px_0_0_#1899D6]'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shadow-[0_3px_0_0_#e2e8f0]'
                  }`}
                >
                  <span className="inline-block w-7 h-7 rounded-lg bg-slate-100 text-slate-500 text-center leading-7 text-xs font-black mr-3 shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {renderOptionContent(opt)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* LISTENING EXERCISE (POSLECH V ANGLIČTINĚ) */}
        {currentExercise.type === 'listening' && (
          <div className="space-y-6 text-center">
            <span className="text-xs font-black text-sky-600 uppercase tracking-wider bg-sky-100 px-3 py-1 rounded-full inline-block">
              🎧 Anglický poslech
            </span>

            <h2 className="text-xl font-black text-slate-900 leading-snug">
              {currentExercise.instruction}
            </h2>

            {/* Big Interactive Speaker Button */}
            <div className="py-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  sounds.speakEnglish(currentExercise.audioText);
                }}
                className="w-24 h-24 mx-auto bg-gradient-to-tr from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 active:scale-95 text-white rounded-3xl flex flex-col items-center justify-center shadow-lg shadow-sky-200 transition-all border-4 border-white"
                title="Přehrát zvuk znovu"
              >
                <Volume2 className="w-10 h-10 animate-pulse" />
                <span className="text-[10px] font-black uppercase mt-1 tracking-wider">Přehrát</span>
              </button>
              <p className="text-xs text-slate-400 font-bold mt-2">Klepni na reproduktor pro zopakování</p>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-3 text-left">
              {currentExercise.options.map((opt, idx) => (
                <button
                  key={idx}
                  disabled={feedback !== null}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedOption(idx);
                  }}
                  className={`w-full p-4 rounded-2xl text-left font-bold text-base transition-all border-2 flex items-center ${
                    selectedOption === idx
                      ? 'border-brand-blue bg-sky-50 text-brand-blueDark shadow-[0_4px_0_0_#1899D6]'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 shadow-[0_3px_0_0_#e2e8f0]'
                  }`}
                >
                  <span className="inline-block w-7 h-7 rounded-lg bg-slate-100 text-slate-500 text-center leading-7 text-xs font-black mr-3 shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {renderOptionContent(opt)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MATH INPUT */}
        {currentExercise.type === 'math_input' && (
          <div className="space-y-4 text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {currentExercise.question}
            </h2>

            {/* Matýsek Visual Breakdown Tree (stříška do desítky) */}
            {currentExercise.breakdown && (
              <div className="bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-3.5 max-w-xs mx-auto text-center space-y-1.5 shadow-sm">
                <span className="text-[10px] font-black uppercase text-amber-800 tracking-wider bg-amber-200/60 px-2 py-0.5 rounded-full">
                  Rozklad do desítky (Matýsek)
                </span>
                <div className="flex items-center justify-center gap-2 text-lg font-black text-slate-800 pt-1">
                  <span>{currentExercise.breakdown.firstNumber}</span>
                  <span>{currentExercise.breakdown.operation}</span>
                  <div className="inline-flex flex-col items-center px-1">
                    <span className="font-black text-amber-600 px-1.5 bg-white border border-amber-300 rounded-lg shadow-xs">
                      {currentExercise.breakdown.secondNumber}
                    </span>
                    <span className="text-xs font-black text-amber-500 tracking-widest leading-none my-0.5">/ \</span>
                    <span className="text-xs font-black text-slate-700 bg-amber-100/80 px-1.5 py-0.5 rounded-md">
                      {currentExercise.breakdown.stepToTen} &nbsp; {currentExercise.breakdown.stepRemainder}
                    </span>
                  </div>
                  <span>=</span>
                  <span className="text-brand-blue font-black">?</span>
                </div>
                <p className="text-[11px] text-slate-600 font-bold pt-1">
                  {currentExercise.breakdown.firstNumber} {currentExercise.breakdown.operation} {currentExercise.breakdown.stepToTen} = 10, a pak {currentExercise.breakdown.operation === '+' ? '10 +' : '10 -'} {currentExercise.breakdown.stepRemainder}
                </p>
              </div>
            )}

            {/* Display Answer Box */}
            <div className="h-16 w-36 mx-auto bg-white border-3 border-brand-blue rounded-2xl flex items-center justify-center text-3xl font-black text-slate-800 shadow-inner">
              {mathAnswer || <span className="text-slate-300 font-normal">?</span>}
            </div>

            {/* Number Keypad */}
            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                <button
                  key={num}
                  disabled={feedback !== null}
                  onClick={() => {
                    sounds.playClick();
                    if (mathAnswer.length < 5) setMathAnswer((prev) => prev + num);
                  }}
                  className={`p-3.5 bg-white border-2 border-slate-200 hover:border-slate-300 active:translate-y-1 font-black text-xl rounded-xl shadow-[0_3px_0_0_#cbd5e1] text-slate-800 ${
                    num === 0 ? 'col-span-2' : ''
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                disabled={feedback !== null}
                onClick={() => {
                  sounds.playClick();
                  setMathAnswer((prev) => prev.slice(0, -1));
                }}
                className="p-3.5 bg-rose-50 border-2 border-rose-200 text-rose-600 font-black text-sm rounded-xl shadow-[0_3px_0_0_#fecdd3]"
              >
                Smazat
              </button>
            </div>
          </div>
        )}

        {/* MATCHING EXERCISE */}
        {currentExercise.type === 'matching' && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-slate-900">{currentExercise.instruction}</h2>

            <div className="grid grid-cols-2 gap-3">
              {/* Left Column */}
              <div className="space-y-2">
                {currentExercise.pairs.map((pair, idx) => {
                  const isMatched = matchingMatched.includes(pair.left);
                  const isSelected = matchingSelectedLeft === pair.left;
                  return (
                    <button
                      key={idx}
                      disabled={isMatched || feedback !== null}
                      onClick={() => {
                        sounds.playClick();
                        if (pair.leftSpeech) {
                          sounds.speakEnglish(pair.leftSpeech);
                        }
                        setMatchingSelectedLeft(pair.left);
                      }}
                      className={`w-full p-3.5 rounded-xl font-bold text-sm text-left border-2 transition-all ${
                        isMatched
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-60'
                          : isSelected
                          ? 'border-brand-blue bg-sky-50 text-brand-blueDark shadow-[0_3px_0_0_#1899D6]'
                          : 'border-slate-200 bg-white text-slate-700 shadow-[0_2px_0_0_#cbd5e1]'
                      }`}
                    >
                      {pair.left}
                    </button>
                  );
                })}
              </div>

              {/* Right Column (shuffled order for challenge) */}
              <div className="space-y-2">
                {matchingShuffledRight.map((pair, idx) => {
                  const isMatched = matchingMatched.includes(pair.left);
                  return (
                    <button
                      key={idx}
                      disabled={isMatched || !matchingSelectedLeft || feedback !== null}
                      onClick={() => {
                        if (matchingSelectedLeft === pair.left) {
                          sounds.playCorrect();
                          setMatchingMatched((prev) => [...prev, pair.left]);
                          setMatchingSelectedLeft(null);
                        } else {
                          sounds.playIncorrect();
                          setMatchingSelectedLeft(null);
                        }
                      }}
                      className={`w-full p-3.5 rounded-xl font-bold text-sm text-left border-2 transition-all ${
                        isMatched
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-60'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-brand-blue shadow-[0_2px_0_0_#cbd5e1]'
                      }`}
                    >
                      {pair.right}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* FILL IN THE BLANKS */}
        {currentExercise.type === 'fill_blank' && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-slate-900">{currentExercise.instruction}</h2>

            <div className="bg-white p-5 rounded-2xl border-2 border-slate-200 text-lg sm:text-xl font-bold text-slate-800 leading-relaxed shadow-sm">
              {currentExercise.sentenceWithBlanks.split('_').map((part, idx, arr) => (
                <React.Fragment key={idx}>
                  <span>{part}</span>
                  {idx < arr.length - 1 && (
                    <span className="inline-flex items-center justify-center min-w-[2.2rem] h-8 mx-1 px-2 border-b-2 border-brand-blue bg-sky-50 text-brand-blue font-black rounded-lg">
                      {fillBlankAnswers[idx] || '?'}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Options pool */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vyber z nabídky:</span>
              <div className="flex flex-wrap gap-2">
                {currentExercise.optionsPool.map((opt, idx) => (
                  <button
                    key={idx}
                    disabled={feedback !== null}
                    onClick={() => {
                      sounds.playClick();
                      // Find first unfilled gap or overwrite gap 0
                      const targetIdx = Object.keys(fillBlankAnswers).length;
                      setFillBlankAnswers((prev) => ({ ...prev, [targetIdx]: opt }));
                    }}
                    className="px-4 py-2 bg-white border-2 border-slate-200 hover:border-brand-blue rounded-xl font-bold text-slate-700 shadow-[0_2px_0_0_#cbd5e1] active:translate-y-0.5"
                  >
                    {opt}
                  </button>
                ))}
                <button
                  disabled={feedback !== null}
                  onClick={() => {
                    sounds.playClick();
                    setFillBlankAnswers({});
                  }}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-500"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {/* POEM ORDER (BÁSNIČKY) */}
        {currentExercise.type === 'poem_order' && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-black text-pink-600 uppercase tracking-wider bg-pink-100 px-2.5 py-1 rounded-full">
                Básnička na paměť
              </span>
              <h2 className="text-xl font-black text-slate-900 mt-2">{currentExercise.title}</h2>
              {currentExercise.author && (
                <p className="text-xs text-slate-400 font-bold">{currentExercise.author}</p>
              )}
            </div>

            <p className="text-xs text-slate-500 font-bold">Klepni na řádky pro jejich prohození do správného pořadí:</p>

            <div className="space-y-2">
              {poemOrder.map((lineIdx, currentPos) => (
                <div
                  key={currentPos}
                  className="flex items-center gap-2 p-3 bg-white border-2 border-pink-200 rounded-2xl shadow-[0_2px_0_0_#fbcfe8]"
                >
                  <span className="w-6 h-6 rounded-full bg-pink-100 text-pink-700 font-black text-xs flex items-center justify-center shrink-0">
                    {currentPos + 1}
                  </span>
                  <span className="font-bold text-sm text-slate-800 flex-1">
                    {currentExercise.scrambledLines[lineIdx]}
                  </span>
                  {/* Up / Down buttons */}
                  <div className="flex flex-col gap-1">
                    {currentPos > 0 && (
                      <button
                        onClick={() => {
                          sounds.playClick();
                          const next = [...poemOrder];
                          [next[currentPos - 1], next[currentPos]] = [next[currentPos], next[currentPos - 1]];
                          setPoemOrder(next);
                        }}
                        className="text-slate-400 hover:text-slate-700 p-1 text-xs"
                      >
                        ▲
                      </button>
                    )}
                    {currentPos < poemOrder.length - 1 && (
                      <button
                        onClick={() => {
                          sounds.playClick();
                          const next = [...poemOrder];
                          [next[currentPos + 1], next[currentPos]] = [next[currentPos], next[currentPos + 1]];
                          setPoemOrder(next);
                        }}
                        className="text-slate-400 hover:text-slate-700 p-1 text-xs"
                      >
                        ▼
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action / Feedback Area */}
      <div
        className={`p-4 border-t transition-all ${
          feedback === 'correct'
            ? 'bg-emerald-100 border-emerald-300'
            : feedback === 'incorrect'
            ? 'bg-rose-100 border-rose-300'
            : 'bg-white border-slate-200'
        }`}
      >
        {feedback === null ? (
          <button
            onClick={handleVerify}
            className="w-full py-4 bg-brand-green hover:bg-brand-greenDark active:translate-y-1 text-white font-black text-lg rounded-2xl shadow-[0_5px_0_0_#46A302] transition-all"
          >
            Zkontrolovat
          </button>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {feedback === 'correct' ? (
                <>
                  <CheckCircle className="w-7 h-7 text-emerald-600 fill-emerald-200" />
                  <span className="text-xl font-black text-emerald-800">Skvěle! Správně!</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-7 h-7 text-rose-600 fill-rose-200" />
                  <span className="text-xl font-black text-rose-800">Ještě to zkusíme...</span>
                </>
              )}
            </div>

            {showExplanation && (
              <p className={`text-xs font-bold ${feedback === 'correct' ? 'text-emerald-700' : 'text-rose-700'}`}>
                {showExplanation}
              </p>
            )}

            <button
              onClick={handleNext}
              className={`w-full py-3.5 text-white font-black text-base rounded-xl flex items-center justify-center gap-2 shadow-md transition-all ${
                feedback === 'correct'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              <span>Pokračovat</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
