import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';

import { Exercise } from '../../types/types';

interface MatchPairsProps {
  exercise: Exercise;
  onSubmit: (answer: { left: string; right: string }[]) => void;
}

const MatchPairs: React.FC<MatchPairsProps> = ({ exercise, onSubmit }) => {
  const { t } = useTranslation();
  const pairs = exercise.pairs ?? [];
  const [matches, setMatches] = useState<Record<number, number>>({});
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const context = useSharedValue({ x: 0, y: 0 });
  const leftRefs = useRef<(View | null)[]>([]);
  const rightRefs = useRef<(View | null)[]>([]);
  const leftPositions = useRef<
    { x: number; y: number; width: number; height: number }[]
  >([]);
  const draggedIndex = useSharedValue(-1);

  const measurePosition = (
    ref: View | null,
    idx: number,
    side: 'left' | 'right',
  ) => {
    if (ref) {
      ref.measure((x, y, width, height, pageX, pageY) => {
        if (side === 'left') {
          leftPositions.current[idx] = { x: pageX, y: pageY, width, height };
        }
      });
    }
  };

  const gesture = Gesture.Pan()
    .onStart(() => {
      context.value = { x: translateX.value, y: translateY.value };
    })
    .onUpdate(e => {
      translateX.value = context.value.x + e.translationX;
      translateY.value = context.value.y + e.translationY;
    })
    .onEnd(() => {
      const draggedPos = { x: translateX.value, y: translateY.value };
      leftPositions.current.forEach((pos, idx) => {
        if (
          draggedPos.x > pos.x &&
          draggedPos.x < pos.x + pos.width &&
          draggedPos.y > pos.y &&
          draggedPos.y < pos.y + pos.height
        ) {
          setMatches(prev => ({ ...prev, [idx]: draggedIndex.value }));
        }
      });
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.column}>
        {pairs.map((pair, idx) => (
          <View
            key={`left-${idx}`}
            style={styles.card}
            ref={ref => {
              leftRefs.current[idx] = ref;
              measurePosition(ref, idx, 'left');
            }}
          >
            <Text>{pair.left}</Text>
          </View>
        ))}
      </View>
      <View style={styles.column}>
        {pairs.map((pair, idx) => (
          <GestureDetector key={`right-${idx}`} gesture={gesture}>
            <Animated.View
              style={[styles.card, animatedStyle]}
              ref={ref => {
                rightRefs.current[idx] = ref;
              }}
              onTouchStart={() => {
                draggedIndex.value = idx;
              }}
            >
              <Text>{pair.right}</Text>
            </Animated.View>
          </GestureDetector>
        ))}
      </View>

      <Button
        title={t('submit')}
        onPress={() => {
          const answers = pairs.map((pair, i) => ({
            left: pair.left,
            right: pairs[matches[i] ?? i]?.right ?? '',
          }));
          onSubmit(answers);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  column: { gap: 10 },
  card: { backgroundColor: '#eee', padding: 15, borderRadius: 5 },
});

export default MatchPairs;
