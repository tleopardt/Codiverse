import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardTypeOptions,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { colors, radius } from '@/theme';

interface Props {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  /** Leading emoji / icon shown inside the wrapper */
  leadingIcon?: string;
  /** Trailing node (status icon, indicator, etc.) */
  trailingNode?: React.ReactNode;
  focused?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  /** Extra state variants applied to the wrapper */
  wrapperStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export default function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'sentences',
  leadingIcon,
  trailingNode,
  focused,
  onFocus,
  onBlur,
  wrapperStyle,
  inputStyle,
}: Props) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.wrap, focused && styles.wrapFocused, wrapperStyle]}>
        {leadingIcon ? <Text style={styles.icon}>{leadingIcon}</Text> : null}
        <TextInput
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {trailingNode ?? null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 7 },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.2,
  },
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 2.5,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  wrapFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  icon: { fontSize: 16, marginRight: 6 },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '500',
    paddingVertical: 14,
  },
});
