import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, radius, shadow } from '@/theme';

type Variant = 'primary' | 'accent' | 'success' | 'ghost' | 'danger';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

const BG: Record<Variant, string> = {
  primary: colors.primary,
  accent: colors.accent,
  success: colors.success,
  ghost: colors.card,
  danger: colors.danger,
};

const BOTTOM: Record<Variant, string> = {
  primary: colors.primaryDark,
  accent: '#CC4D15',
  success: colors.successDark,
  ghost: colors.borderStrong,
  danger: colors.dangerDark,
};

const TEXT_COLOR: Record<Variant, string> = {
  primary: colors.textWhite,
  accent: colors.textWhite,
  success: colors.textWhite,
  ghost: colors.textPrimary,
  danger: colors.textWhite,
};

export default function ClayButton({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  labelStyle,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[
        styles.base,
        { backgroundColor: BG[variant], borderBottomColor: BOTTOM[variant] },
        variant === 'ghost' && styles.ghostBorder,
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'ghost' ? colors.primary : colors.textWhite}
        />
      ) : (
        <Text
          style={[styles.label, { color: TEXT_COLOR[variant] }, labelStyle]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.xl,
    borderBottomWidth: 4,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.button,
  },
  ghostBorder: {
    borderWidth: 2.5,
    borderColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  disabled: { opacity: 0.45 },
  label: { fontSize: 17, fontWeight: '900' },
});
