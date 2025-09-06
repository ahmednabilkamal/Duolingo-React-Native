import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Exercise } from '../../types/types';

interface TypeAnswerProps {
  exercise: Exercise;
  onSubmit: (answer: string) => void;
}

const TypeAnswer: React.FC<TypeAnswerProps> = ({ onSubmit }) => {
  const { t } = useTranslation();
  const [input, setInput] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        onSubmitEditing={() => onSubmit(input)}
        accessibilityLabel={t('typeAnswer')}
      />
      <Button title={t('submit')} onPress={() => onSubmit(input)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 10 },
  input: { borderWidth: 1, padding: 10, borderRadius: 5 },
});

export default TypeAnswer;
