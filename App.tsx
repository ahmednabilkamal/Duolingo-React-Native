import React, { useEffect } from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { useStore } from './src/store/store';
import lessonData from './src/data/lesson.json';
import { Lesson } from './src/types/types';
import './src/i18n/i18n';
import { enableScreens } from 'react-native-screens';

enableScreens();

const App: React.FC = () => {
  const { lesson, loadLesson } = useStore();

  useEffect(() => {
    if (!lesson) {
      loadLesson(lessonData as Lesson);
    }
  }, [lesson, loadLesson]);

  return <AppNavigator />;
};

export default App;
