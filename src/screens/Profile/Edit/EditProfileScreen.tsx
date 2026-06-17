import React, { useState } from 'react';
import {
  View,
  Text,
  Alert,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackProps } from '@/navigation/types';
import { useUserStore } from '@/store/useUserStore';
import { services } from '@/services/container';
import BackButton from '@/components/BackButton';
import FormField from '@/components/FormField';
import ClayButton from '@/components/ClayButton';
import ScreenHeaderBadge from '@/components/ScreenHeaderBadge';
import styles from './EditProfileScreen.styles';

export default function EditProfileScreen({
  navigation,
}: RootStackProps<'EditProfile'>) {
  const insets = useSafeAreaInsets();
  const { user, refreshUser } = useUserStore();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [focused, setFocused] = useState<string | null>(null);

  const handleSave = async () => {
    await services.progress.updateUserState({ name, email });
    await refreshUser();
    Alert.alert('Saved! ✅', 'Your profile has been updated.');
    navigation.goBack();
  };

  const fields = [
    {
      key: 'name',
      label: 'Display Name',
      placeholder: 'Your name',
      value: name,
      set: setName,
      keyboard: 'default' as const,
    },
    {
      key: 'email',
      label: 'Email Address',
      placeholder: 'you@example.com',
      value: email,
      set: setEmail,
      keyboard: 'email-address' as const,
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
          icon="✏️"
          title="Edit Profile"
          subtitle="Update your personal information"
        />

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
              focused={focused === f.key}
              onFocus={() => setFocused(f.key)}
              onBlur={() => setFocused(null)}
              trailingNode={
                focused === f.key ? (
                  <Text style={styles.focusedIndicator}>✏️</Text>
                ) : undefined
              }
            />
          ))}
          <View style={styles.noteCard}>
            <Text style={styles.noteText}>
              ℹ️ Changes apply immediately across your profile.
            </Text>
          </View>
        </View>

        <ClayButton label="Save Changes ✓" onPress={handleSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
