import React, { useState } from 'react';
import {
  View,
  Text,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackProps } from '@/navigation/types';
import BackButton from '@/components/BackButton';
import FormField from '@/components/FormField';
import ClayButton from '@/components/ClayButton';
import ScreenHeaderBadge from '@/components/ScreenHeaderBadge';
import { colors } from '@/theme';
import styles from './ChangePasswordScreen.styles';
import { PASSWORD_REQUIREMENTS, strengthLevel } from '../screen.config';

export default function ChangePasswordScreen({
  navigation,
}: RootStackProps<'ChangePassword'>) {
  const insets = useSafeAreaInsets();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [focused, setFocused] = useState<string | null>(null);

  const strength = strengthLevel(next);
  const passwordsMatch = confirm.length > 0 && next === confirm;
  const passwordsMismatch = confirm.length > 0 && next !== confirm;

  const handleChange = () => {
    if (!current || !next || !confirm) {
      Alert.alert('Fill in all fields');
      return;
    }
    if (next !== confirm) {
      Alert.alert('Passwords do not match');
      return;
    }
    if (next.length < 8) {
      Alert.alert('Password too short', 'Use at least 8 characters.');
      return;
    }
    Alert.alert('Password changed! 🎉', 'Your new password is active.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const fields = [
    {
      key: 'current',
      label: 'Current Password',
      value: current,
      set: setCurrent,
    },
    { key: 'new', label: 'New Password', value: next, set: setNext },
    {
      key: 'confirm',
      label: 'Confirm New Password',
      value: confirm,
      set: setConfirm,
    },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + 40 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeaderBadge
          icon="🔑"
          title="Change Password"
          subtitle="Keep your account secure"
          iconBg={colors.violetLight}
          iconBorder={colors.violetBorder}
        />

        <View style={styles.reqCard}>
          <Text style={styles.reqTitle}>Requirements</Text>
          <View style={styles.reqList}>
            {PASSWORD_REQUIREMENTS.map(r => {
              const met = r.check(next);
              return (
                <View key={r.label} style={styles.reqRow}>
                  <View style={[styles.reqCheck, met && styles.reqCheckMet]}>
                    <Text style={styles.reqCheckText}>{met ? '✓' : '·'}</Text>
                  </View>
                  <Text style={[styles.reqLabel, met && styles.reqLabelMet]}>
                    {r.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          {fields.map(f => {
            const isConfirm = f.key === 'confirm';
            const wrapExtra =
              isConfirm && passwordsMismatch
                ? styles.inputWrapError
                : isConfirm && passwordsMatch
                ? styles.inputWrapSuccess
                : undefined;
            const trailing =
              isConfirm && passwordsMatch ? (
                <Text style={{ fontSize: 16 }}>✅</Text>
              ) : isConfirm && passwordsMismatch ? (
                <Text style={{ fontSize: 16 }}>❌</Text>
              ) : undefined;
            return (
              <View key={f.key}>
                <FormField
                  label={f.label}
                  value={f.value}
                  onChangeText={f.set}
                  placeholder="••••••••"
                  secureTextEntry
                  autoCapitalize="none"
                  focused={focused === f.key}
                  onFocus={() => setFocused(f.key)}
                  onBlur={() => setFocused(null)}
                  wrapperStyle={wrapExtra}
                  trailingNode={trailing}
                />
                {f.key === 'new' && next.length > 0 && (
                  <View style={styles.strengthWrap}>
                    <View style={styles.strengthTrack}>
                      {[1, 2, 3, 4].map(lvl => (
                        <View
                          key={lvl}
                          style={[
                            styles.strengthSeg,
                            {
                              backgroundColor:
                                lvl <= strength.level
                                  ? strength.color
                                  : colors.border,
                            },
                          ]}
                        />
                      ))}
                    </View>
                    <Text
                      style={[styles.strengthLabel, { color: strength.color }]}
                    >
                      {strength.label}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <ClayButton label="Update Password 🔒" onPress={handleChange} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
