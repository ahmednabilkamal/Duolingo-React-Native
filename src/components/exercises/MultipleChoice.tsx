import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Exercise } from '../../types/types';

interface MultipleChoiceProps {
  exercise: Exercise;
  onSubmit: (answer: string) => void;
}

const MultipleChoice: React.FC<MultipleChoiceProps> = ({
  exercise,
  onSubmit,
}) => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      {(exercise.choices ?? []).map((choice, idx) => (
        <Button
          key={idx}
          title={choice}
          onPress={() => setSelected(choice)}
          color={selected === choice ? 'green' : 'blue'}
          accessibilityLabel={`Choice ${choice}`}
        />
      ))}
      <Button
        title={t('submit')}
        onPress={() => onSubmit(selected ?? '')}
        disabled={!selected}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 10 },
});

export default MultipleChoice;
