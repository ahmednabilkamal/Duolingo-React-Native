import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/store';
import { Lesson } from '../types/types';

interface LessonStartProps {
  navigation: any; // Type properly with @react-navigation/native types if needed
}

const LessonStart: React.FC<LessonStartProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const { lesson, toggleLocale } = useStore();

  if (!lesson) {
    return <Text>{t('errorLoadingLesson')}</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{(lesson as Lesson).title}</Text>
      <Text>{t('estimatedTime')}</Text>
      <Button
        title={t('startLesson')}
        onPress={() => navigation.navigate('Player')}
        accessibilityLabel={t('startLesson')}
      />
      <Button title={t('changeLanguage')} onPress={toggleLocale} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  title: { fontSize: 24, marginBottom: 20 },
});

export default LessonStart;
