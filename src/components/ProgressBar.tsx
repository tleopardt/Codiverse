import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/theme';

interface Props {
  /** 0 – 100 */
  progress: number;
  color?: string;
  trackColor?: string;
  height?: number;
  style?: ViewStyle;
}

export default function ProgressBar({
  progress,
  color = colors.primary,
  trackColor = colors.border,
  height = 6,
  style,
}: Props) {
  const pct = `${Math.min(100, Math.max(0, progress))}%` as `${number}%`;
  return (
    <View
      style={[
        {
          height,
          backgroundColor: trackColor,
          borderRadius: height / 2,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <View
        style={[
          StyleSheet.absoluteFill,
          { width: pct, backgroundColor: color, borderRadius: height / 2 },
        ]}
      />
    </View>
  );
}
