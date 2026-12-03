export type Grade = 2 | 5;

export type SubjectId =
  | 'matematika'
  | 'anglictina'
  | 'basnicky'
  | 'prvouka'
  | 'vlastiveda'
  | 'prirodoveda'
  | 'cesky-jazyk'
  | 'ai-logika'
  | 'digitalni-kompas';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  grade: Grade;
  color: string; // Tailwind color class or hex
  iconName: string;
  description: string;
}

export type ExerciseType =
  | 'multiple_choice'
  | 'matching'
  | 'fill_blank'
  | 'poem_order'
  | 'math_input'
  | 'listening';

export interface MultipleChoiceExercise {
  id: string;
  type: 'multiple_choice';
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  hint?: string;
  speechText?: string; // Optional English text to speak
}

export interface ListeningExercise {
  id: string;
  type: 'listening';
  audioText: string; // English phrase to speak via TTS
  instruction: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface MatchingPair {
  left: string;
  right: string;
  leftSpeech?: string; // Optional speech for left word (e.g. English word)
}

export interface MatchingExercise {
  id: string;
  type: 'matching';
  instruction: string;
  pairs: MatchingPair[];
}

export interface FillBlankExercise {
  id: string;
  type: 'fill_blank';
  instruction: string;
  sentenceWithBlanks: string; // e.g. "Slepice snáší v_jce a kohout b_je křídly."
  correctAnswers: string[]; // e.g. ["e", "i"]
  optionsPool: string[]; // pool of options to pick from
  explanation?: string;
}

export interface PoemOrderExercise {
  id: string;
  type: 'poem_order';
  title: string;
  author?: string;
  scrambledLines: string[];
  correctOrder: number[]; // indices in correct order
}

export interface MathInputExercise {
  id: string;
  type: 'math_input';
  question: string;
  correctAnswer: number;
  hint?: string;
  breakdown?: {
    firstNumber: number;
    operation: '+' | '-';
    secondNumber: number;
    stepToTen: number;
    stepRemainder: number;
  };
}

export type Exercise =
  | MultipleChoiceExercise
  | MatchingExercise
  | FillBlankExercise
  | PoemOrderExercise
  | MathInputExercise
  | ListeningExercise;

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  grade: Grade;
  title: string;
  description: string;
  xpReward: number;
  exercises: Exercise[];
}

export interface RewardItem {
  id: string;
  title: string;
  costXp: number;
  icon: string;
  claimed: boolean;
  claimedAt?: string;
}

export interface UserProfile {
  id: 'child_2' | 'child_5';
  name: string;
  grade: Grade;
  avatar: string;
  themeColor: string;
  xp: number;
  streak: number;
  lastActiveDate?: string;
  completedLessonIds: string[];
  accuracyHistory: { date: string; accuracyPercent: number }[];
  rewards: RewardItem[];
}

export interface ParentSettings {
  pin: string; // e.g. "1234"
  aiApiKey?: string;
}
