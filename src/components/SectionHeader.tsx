import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/theme';

interface Props {
  title: string;
  dotColor?: string;
  right?: React.ReactNode;
  style?: ViewStyle;
}

export default function SectionHeader({
  title,
  dotColor = colors.primary,
  right,
  style,
}: Props) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.left}>
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
        <Text style={styles.title}>{title}</Text>
      </View>
      {right ?? null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  title: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
});
