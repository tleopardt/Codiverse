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
import FormField from '@/components/FormField';
import ClayButton from '@/components/ClayButton';
import Divider from '@/components/Divider';
import styles from './LoginScreen.styles';
import { SSO_PROVIDERS } from '../screen.config';

export default function LoginScreen({ navigation }: RootStackProps<'Login'>) {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const { setSession, loadUser } = useUserStore();

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Fill in all fields');
    setLoading(true);
    try {
      const session = await services.auth.login(email, password);
      setSession(session);
      await loadUser();
    } catch (e: any) {
      Alert.alert('Login failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSSO = async (provider: 'google' | 'apple') => {
    setLoading(true);
    try {
      const session =
        provider === 'google'
          ? await services.auth.loginWithGoogle()
          : await services.auth.loginWithApple();
      setSession(session);
      await loadUser();
    } catch (e: any) {
      Alert.alert('SSO failed', e.message);
    } finally {
      setLoading(false);
    }
  };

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
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 40 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.loginHeader}>
          <View style={styles.loginBadgeWrap}>
            <Text style={styles.loginBadgeIcon}>🌍</Text>
          </View>
          <Text style={styles.loginTitle}>Welcome back!</Text>
          <Text style={styles.loginSubtitle}>
            Sign in to continue your journey
          </Text>
        </View>

        <View style={styles.card}>
          <FormField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            focused={focused === 'email'}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
          />
          <FormField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            autoCapitalize="none"
            focused={focused === 'password'}
            onFocus={() => setFocused('password')}
            onBlur={() => setFocused(null)}
          />
          <ClayButton
            label="Sign In  →"
            onPress={handleLogin}
            loading={loading}
          />
        </View>

        <Divider label="or continue with" />

        <View style={styles.ssoRow}>
          {SSO_PROVIDERS.map(s => (
            <TouchableOpacity
              key={s.label}
              style={styles.ssoBtn}
              onPress={() =>
                handleSSO(s.label.toLowerCase() as 'google' | 'apple')
              }
              activeOpacity={0.8}
            >
              <Text style={styles.ssoBtnText}>
                {s.icon} {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>No account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.footerLink}>Register free →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
