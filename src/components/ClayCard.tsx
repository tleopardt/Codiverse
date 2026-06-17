import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, shadow } from '@/theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  /** Set true for a bottom-depth 3D edge (4px) like CTAs */
  raised?: boolean;
}

export default function ClayCard({ children, style, raised = false }: Props) {
  return (
    <View style={[styles.card, raised && styles.raised, style, shadow.card]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 2.5,
    borderColor: colors.border,
  },
  raised: {
    borderBottomWidth: 4,
    borderBottomColor: colors.borderStrong,
  },
});
