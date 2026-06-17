import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, shadow, typography } from '@/theme';

interface Props {
  icon: string;
  title: string;
  subtitle?: string;
  iconBg?: string;
  iconBorder?: string;
}

export default function ScreenHeaderBadge({
  icon,
  title,
  subtitle,
  iconBg = colors.primaryLight,
  iconBorder = colors.border,
}: Props) {
  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.badge,
          { backgroundColor: iconBg, borderColor: iconBorder },
          shadow.card,
        ]}
      >
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 8, paddingVertical: 12 },
  badge: {
    width: 88,
    height: 88,
    borderRadius: radius.xl,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 40 },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  sub: { ...typography.body, color: colors.textSecondary, textAlign: 'center' },
});
