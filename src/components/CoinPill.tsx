import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, shadow } from '@/theme';

interface Props {
  amount: number | string;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export default function CoinPill({ amount, size = 'md', style }: Props) {
  const isSmall = size === 'sm';
  return (
    <View style={[styles.pill, isSmall && styles.pillSm, style]}>
      <Text style={[styles.emoji, isSmall && styles.emojiSm]}>🪙</Text>
      <Text style={[styles.value, isSmall && styles.valueSm]}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.coinGoldLight,
    borderRadius: radius.full,
    borderWidth: 2.5,
    borderColor: colors.coinGoldBorder,
    paddingHorizontal: 14,
    paddingVertical: 8,
    ...shadow.card,
  },
  pillSm: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1.5,
  },
  emoji: { fontSize: 18 },
  emojiSm: { fontSize: 13 },
  value: { fontSize: 18, fontWeight: '900', color: colors.coinGoldText },
  valueSm: { fontSize: 12, fontWeight: '800' },
});
