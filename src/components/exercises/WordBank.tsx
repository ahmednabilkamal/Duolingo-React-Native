import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Exercise } from '../../types/types';

interface WordBankProps {
  exercise: Exercise;
  onSubmit: (answer: string[]) => void;
}

const WordBank: React.FC<WordBankProps> = ({ exercise, onSubmit }) => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<string[]>([]);
  const [bank, setBank] = useState<string[]>(exercise.bank ?? []);

  const addWord = (word: string) => {
    setSelected([...selected, word]);
    setBank(bank.filter(w => w !== word));
  };

  const removeWord = (word: string) => {
    setBank([...bank, word]);
    setSelected(selected.filter(w => w !== word));
  };

  return (
    <View style={styles.container}>
      <View style={styles.selected}>
        {selected.map((word, idx) => (
          <TouchableOpacity key={idx} onPress={() => removeWord(word)}>
            <Text style={styles.chip}>{word}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.bank}>
        {bank.map((word, idx) => (
          <TouchableOpacity key={idx} onPress={() => addWord(word)}>
            <Text style={styles.chip}>{word}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button
        title={t('submit')}
        onPress={() => onSubmit(selected)}
        disabled={!selected}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 20 },
  selected: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  chip: { backgroundColor: '#ddd', padding: 10, borderRadius: 20 },
});

export default WordBank;
