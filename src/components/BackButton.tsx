import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme';
import { BACK_LABEL } from '@/constants/app';

interface Props {
  onPress: () => void;
  label?: string;
}

export default function BackButton({ onPress, label = BACK_LABEL }: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.btn} activeOpacity={0.7}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { paddingVertical: 6 },
  text: { fontSize: 15, fontWeight: '700', color: colors.primary },
});
