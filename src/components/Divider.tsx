import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, typography } from '@/theme';

interface Props {
  label?: string;
  style?: ViewStyle;
}

export default function Divider({ label, style }: Props) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.line} />
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: {
    flex: 1,
    height: 1.5,
    backgroundColor: colors.border,
    borderRadius: 1,
  },
  label: { ...typography.caption, color: colors.textMuted },
});
