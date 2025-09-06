import React, { useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet, Animated } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useStore } from '../store/store';

interface CompletionScreenProps {
  navigation: any; // Type properly with @react-navigation/native types if needed
}

const CompletionScreen: React.FC<CompletionScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const { xp, streak, reset } = useStore();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[styles.title, { opacity: anim, transform: [{ scale: anim }] }]}
      >
        {t('lessonComplete')}
      </Animated.Text>
      <Text>{`${t('xpEarned')}: ${xp}`}</Text>
      <Text>{`${t('streak')}: ${streak}`}</Text>
      <Button
        title={t('restart')}
        onPress={async () => {
          await reset();
          navigation.navigate('Start');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 20 },
});

export default CompletionScreen;
