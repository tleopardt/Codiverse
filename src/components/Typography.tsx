import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { colors } from '@/theme';

export type TypographyVariant =
  | 'pageTitle' // 28 / 900 / textPrimary / -0.5
  | 'heading' // 17 / 800 / textPrimary
  | 'subheading' // 15 / 700 / textPrimary
  | 'body' // 15 / 500 / textSecondary / lh 22
  | 'bodySmall' // 14 / 500 / textSecondary / lh 20
  | 'label' // 13 / 800 / textPrimary
  | 'caption' // 11 / 700 / textMuted
  | 'muted'; // 12 / 600 / textMuted

interface Props {
  variant?: TypographyVariant;
  color?: string;
  children: React.ReactNode;
  style?: TextStyle;
  numberOfLines?: number;
}

export default function Typography({
  variant = 'body',
  color,
  children,
  style,
  numberOfLines,
}: Props) {
  return (
    <Text
      style={[variantStyles[variant], color ? { color } : undefined, style]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
}

const variantStyles = StyleSheet.create<Record<TypographyVariant, TextStyle>>({
  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  heading: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subheading: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  body: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textSecondary,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
    lineHeight: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  caption: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
  },
  muted: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
});
