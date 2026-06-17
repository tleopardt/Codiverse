import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StatusBar,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';
import { services } from '@/services/container';
import { useUserStore } from '@/store/useUserStore';
import type { RootStackProps } from '@/navigation/types';
import BackButton from '@/components/BackButton';
import styles from './AccountDeletionScreen.styles';
import { ACCOUNT_LOSSES } from '../screen.config';

export default function AccountDeletionScreen({
  navigation,
}: RootStackProps<'AccountDeletion'>) {
  const insets = useSafeAreaInsets();
  const { setSession } = useUserStore();
  const [confirmText, setConfirmText] = useState('');

  const isConfirmed = confirmText.toUpperCase() === 'DELETE';

  const handleDelete = () => {
    if (!isConfirmed) {
      Alert.alert(
        'Type DELETE to confirm',
        'Type the word DELETE in capital letters to proceed.',
      );
      return;
    }
    Alert.alert(
      'Final Warning ⚠️',
      'This will permanently delete all your progress, coins, and data. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Forever',
          style: 'destructive',
          onPress: async () => {
            await services.auth.deleteAccount();
            setSession(null);
          },
        },
      ],
    );
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={styles.backWrap}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <View style={[styles.content, { paddingBottom: insets.bottom + 40 }]}>
        {/* Warning banner */}
        <View style={styles.warningCard}>
          <View style={styles.warningIconWrap}>
            <Text style={{ fontSize: 52 }}>⚠️</Text>
          </View>
          <Text style={styles.warningTitle}>Delete Account</Text>
          <Text style={styles.warningBody}>
            This permanently erases all your progress, coins, avatar, streaks,
            and history. You <Text style={{ fontWeight: '900' }}>cannot</Text>{' '}
            recover this data.
          </Text>
        </View>

        {/* Loss checklist */}
        <View style={styles.lossCard}>
          <Text style={styles.lossTitle}>You will permanently lose:</Text>
          {ACCOUNT_LOSSES.map(item => (
            <View key={item.text} style={styles.lossRow}>
              <View
                style={[
                  styles.lossIconWrap,
                  { backgroundColor: item.color + '18' },
                ]}
              >
                <Text style={{ fontSize: 16 }}>{item.icon}</Text>
              </View>
              <Text style={styles.lossText}>{item.text}</Text>
            </View>
          ))}
        </View>

        {/* Confirmation input */}
        <View style={styles.confirmBlock}>
          <Text style={styles.confirmLabel}>
            Type <Text style={styles.confirmKeyword}>DELETE</Text> to enable the
            button
          </Text>
          <TextInput
            style={[
              styles.confirmInput,
              isConfirmed && styles.confirmInputValid,
            ]}
            value={confirmText}
            onChangeText={setConfirmText}
            placeholder="Type DELETE here"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="characters"
            autoCorrect={false}
          />
        </View>

        <TouchableOpacity
          style={[styles.deleteBtn, !isConfirmed && styles.deleteBtnDisabled]}
          onPress={handleDelete}
          activeOpacity={0.85}
        >
          <Text style={styles.deleteBtnText}>🗑️ Delete My Account Forever</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelBtnText}>Cancel — keep my account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
