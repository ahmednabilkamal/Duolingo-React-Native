import { Animated } from 'react-native';

export interface Exercise {
  id: string;
  type: 'multiple_choice' | 'type_answer' | 'word_bank' | 'match_pairs';
  prompt_en: string;
  choices?: string[];
  answer: string | string[] | { left: string; right: string }[];
  tolerance?: boolean;
  bank?: string[];
  pairs?: { left: string; right: string }[];
  explanation_en: string;
}

export interface Lesson {
  id: string;
  title: string;
  xp_per_correct: number;
  streak_increment: number;
  exercises: Exercise[];
}

export interface StoreState {
  lesson: Lesson | null;
  currentExerciseIndex: number;
  answers: Record<
    string,
    string | string[] | { left: string; right: string }[]
  >;
  correctness: Record<string, boolean>;
  hearts: number;
  streak: number;
  xp: number;
  locale: 'en' | 'es';
  loadLesson: (lessonData: Lesson) => void;
  submitAnswer: (
    exerciseId: string,
    userAnswer: string | string[] | { left: string; right: string }[],
  ) => boolean;
  nextExercise: () => void;
  reset: () => Promise<void>;
  toggleLocale: () => void;
}

export interface Feedback {
  isCorrect: boolean;
  explanation: string;
}

export interface AnimatedValue extends Animated.Value {
  // Extend Animated.Value if needed for specific types
}
