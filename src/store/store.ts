import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../i18n/i18n';
import { Lesson, StoreState } from '../types/types';

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      lesson: null,
      currentExerciseIndex: 0,
      answers: {},
      correctness: {},
      hearts: 3,
      streak: 0,
      xp: 0,
      locale: 'en' as const,
      loadLesson: (lessonData: Lesson) => set({ lesson: lessonData }),
      submitAnswer: (
        exerciseId: string,
        userAnswer: string | string[] | { left: string; right: string }[],
      ) => {
        const { lesson, currentExerciseIndex, hearts, xp, correctness } = get();
        if (!lesson) return false;
        const exercise = lesson.exercises[currentExerciseIndex];
        let isCorrect = false;

        if (exercise.type === 'multiple_choice') {
          isCorrect = userAnswer === exercise.answer;
        } else if (exercise.type === 'type_answer') {
          let normalizedAnswer = userAnswer as string;
          if (exercise.tolerance?.trim)
            normalizedAnswer = normalizedAnswer.trim();
          if (exercise.tolerance?.caseInsensitive)
            normalizedAnswer = normalizedAnswer.toLowerCase();
          isCorrect = (exercise.answer as string[]).includes(normalizedAnswer);
        } else if (exercise.type === 'word_bank') {
          isCorrect =
            JSON.stringify(userAnswer) === JSON.stringify(exercise.answer);
        } else if (exercise.type === 'match_pairs') {
          isCorrect = (userAnswer as { left: string; right: string }[]).every(
            (pair, idx) =>
              pair.left === exercise.pairs?.[idx].left &&
              pair.right === exercise.pairs?.[idx].right,
          );
        }

        const newCorrectness = { ...correctness, [exerciseId]: isCorrect };
        let newHearts = hearts;
        let newXp = xp;
        if (isCorrect) {
          newXp += lesson.xp_per_correct;
        } else {
          newHearts = Math.max(0, hearts - 1);
        }

        set({
          answers: { ...get().answers, [exerciseId]: userAnswer },
          correctness: newCorrectness,
          hearts: newHearts,
          xp: newXp,
        });

        return isCorrect;
      },
      nextExercise: () => {
        const { currentExerciseIndex, lesson, streak } = get();
        if (!lesson) return;
        if (currentExerciseIndex < lesson.exercises.length - 1) {
          set({ currentExerciseIndex: currentExerciseIndex + 1 });
        } else {
          set({ streak: streak + lesson.streak_increment });
        }
      },
      reset: async () => {
        set({
          currentExerciseIndex: 0,
          answers: {},
          correctness: {},
          hearts: 3,
          xp: 0,
          lesson: null,
        });
        await AsyncStorage.removeItem('lessonState');
      },
      toggleLocale: () => {
        const newLocale = get().locale === 'en' ? 'es' : 'en';
        set({ locale: newLocale });
        i18n.changeLanguage(newLocale);
      },
    }),
    {
      name: 'lessonState',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => state => {
        if (state) {
          i18n.changeLanguage(state.locale);
        }
      },
    },
  ),
);
