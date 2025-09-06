import React, { useMemo, useRef, useEffect } from 'react';
import { View, Animated, Text, StyleSheet } from 'react-native';

type ProgressBarProps = {
  current: number;
};

export default function ProgressBar({ current }: ProgressBarProps) {
  const percent = useMemo(() => {
    return Math.min(1, Math.max(0, current));
  }, [current]);

  const widthAnim = useRef(new Animated.Value(percent)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: percent,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [percent, widthAnim]);

  const interpolatedWidth = widthAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ now: Math.round(percent * 100), min: 0, max: 100 }}
      style={styles.wrapper}
    >
      <View style={styles.track} />
      <Animated.View style={[styles.fill, { width: interpolatedWidth }]} />
      <Text style={styles.label}>{`${Math.round(percent * 100)}%`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 40,
    justifyContent: 'center',
    marginHorizontal: 12,
    width: '100%',
  },
  track: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 8,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  fill: {
    position: 'absolute',
    left: 0,
    height: 8,
    borderRadius: 8,
    backgroundColor: '#25e63cff',
  },
  label: {
    textAlign: 'center',
    fontSize: 12,
    color: '##ffffff',
    fontWeight: '600',
  },
});
