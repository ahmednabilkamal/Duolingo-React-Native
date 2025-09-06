import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  AccessibilityInfo,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/store';
import MultipleChoice from './exercises/MultipleChoice';
import TypeAnswer from './exercises/TypeAnswer';
import WordBank from './exercises/WordBank';
import MatchPairs from './exercises/MatchPairs';
import { Exercise, Feedback } from '../types/types';
import ProgressBarCustom from './common/ProgressBarCustom';
import ProgressBar from './ProgressBar';

interface ExercisePlayerProps {
  navigation: any;
}

const ExercisePlayer: React.FC<ExercisePlayerProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const {
    lesson,
    currentExerciseIndex,
    hearts,
    streak,
    submitAnswer,
    nextExercise,
  } = useStore();
  const exercise = lesson?.exercises[currentExerciseIndex] as
    | Exercise
    | undefined;
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [animation] = useState(new Animated.Value(0));

  if (!exercise) return <Text>{t('error')}</Text>;

  const handleSubmit = (
    userAnswer: string | string[] | { left: string; right: string }[],
  ) => {
    const isCorrect = submitAnswer(exercise.id, userAnswer);
    setFeedback({ isCorrect, explanation: exercise.explanation_en });

    Animated.sequence([
      Animated.timing(animation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.timing(animation, {
        toValue: 0,
        duration: 2000,
        useNativeDriver: true,
      }),
    ]).start();

    AccessibilityInfo.announceForAccessibility(
      isCorrect ? t('correct') : t('incorrect'),
    );

    setTimeout(() => {
      nextExercise();
      if (currentExerciseIndex >= (lesson?.exercises.length ?? 0) - 1) {
        navigation.navigate('Completion');
      }
      setFeedback(null);
    }, 2000);
  };

  const renderExercise = () => {
    switch (exercise.type) {
      case 'multiple_choice':
        return <MultipleChoice exercise={exercise} onSubmit={handleSubmit} />;
      case 'type_answer':
        return <TypeAnswer exercise={exercise} onSubmit={handleSubmit} />;
      case 'word_bank':
        return <WordBank exercise={exercise} onSubmit={handleSubmit} />;
      case 'match_pairs':
        return <MatchPairs exercise={exercise} onSubmit={handleSubmit} />;
      default:
        return <Text>{t('audioFallback')}</Text>;
    }
  };

  const progress = (currentExerciseIndex + 1) / (lesson?.exercises.length ?? 1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text>{`Streak: ${streak} 🔥`}</Text>
        <Text>{`Hearts: ${'❤️'.repeat(hearts)}`}</Text>
      </View>
      <ProgressBar current={progress} />

      <Text style={styles.prompt}>{exercise.prompt_en}</Text>
      {renderExercise()}
      {feedback && (
        <Animated.View style={[styles.feedback, { opacity: animation }]}>
          <Text>{feedback.isCorrect ? t('correct') : t('incorrect')}</Text>
          <Text>{feedback.explanation}</Text>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    marginTop: 50,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  progress: { width: '100%', marginVertical: 10 },
  prompt: { fontSize: 18, marginBottom: 20 },
  feedback: { backgroundColor: '#f0f0f0', padding: 10, borderRadius: 5 },
});

export default ExercisePlayer;
