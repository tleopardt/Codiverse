import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackProps } from '@/navigation/types';
import { services } from '@/services/container';
import { useUserStore } from '@/store/useUserStore';
import BackButton from '@/components/BackButton';
import FormField from '@/components/FormField';
import ClayButton from '@/components/ClayButton';
import Divider from '@/components/Divider';
import ScreenHeaderBadge from '@/components/ScreenHeaderBadge';
import styles from './RegisterScreen.styles';
import { PERKS, SSO_PROVIDERS } from '../screen.config';

export default function RegisterScreen({
  navigation,
}: RootStackProps<'Register'>) {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const { setSession, loadUser } = useUserStore();

  const handleRegister = async () => {
    if (!name || !email || !password) return Alert.alert('Fill in all fields');
    setLoading(true);
    try {
      const session = await services.auth.register(name, email, password);
      setSession(session);
      await loadUser();
    } catch (e: any) {
      Alert.alert('Registration failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      key: 'name',
      label: 'Your Name',
      placeholder: 'e.g. Alex',
      value: name,
      set: setName,
      keyboard: 'default' as const,
      secure: false,
      icon: '👤',
    },
    {
      key: 'email',
      label: 'Email',
      placeholder: 'you@example.com',
      value: email,
      set: setEmail,
      keyboard: 'email-address' as const,
      secure: false,
      icon: '✉️',
    },
    {
      key: 'password',
      label: 'Password',
      placeholder: '••••••••',
      value: password,
      set: setPassword,
      keyboard: 'default' as const,
      secure: true,
      icon: '🔒',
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

      <View style={styles.blobTR} />
      <View style={styles.blobBL} />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 40 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <BackButton onPress={() => navigation.goBack()} />

        <ScreenHeaderBadge
          icon="🚀"
          title="Join Codiverse"
          subtitle="Start your coding adventure today!"
          iconBg="#FFE8D6"
          iconBorder="#FFD4B8"
        />

        <View style={styles.perksGrid}>
          {PERKS.map(p => (
            <View
              key={p.label}
              style={[
                styles.perk,
                { backgroundColor: p.bg, borderColor: p.color + '40' },
              ]}
            >
              <Text style={styles.perkIcon}>{p.icon}</Text>
              <Text style={[styles.perkText, { color: p.color }]}>
                {p.label}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          {fields.map(f => (
            <FormField
              key={f.key}
              label={f.label}
              value={f.value}
              onChangeText={f.set}
              placeholder={f.placeholder}
              keyboardType={f.keyboard}
              autoCapitalize={f.keyboard === 'email-address' ? 'none' : 'words'}
              secureTextEntry={f.secure}
              leadingIcon={f.icon}
              focused={focused === f.key}
              onFocus={() => setFocused(f.key)}
              onBlur={() => setFocused(null)}
            />
          ))}
          <ClayButton
            label="Create Account 🚀"
            onPress={handleRegister}
            loading={loading}
            variant="accent"
          />
        </View>

        <Divider label="or continue with" />

        <View style={styles.ssoRow}>
          {SSO_PROVIDERS.map(s => (
            <TouchableOpacity
              key={s.label}
              style={styles.ssoBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.ssoIcon}>{s.icon}</Text>
              <Text style={styles.ssoLabel}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.footerLink}>Sign In →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
