import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '@/store/useUserStore';
import { services } from '@/services/container';
import { STORE_ITEMS } from '@/data/courses';
import { APP_NAME, APP_VERSION, DEFAULT_AVATAR } from '@/constants/app';
import type { Slot } from '@/services/types';
import type { TabProps } from '@/navigation/types';
import styles from './ProfileScreen.styles';
import { MENU_GROUPS, PROFILE_STATS } from '../screen.config';

export default function ProfileScreen({ navigation }: TabProps<'Profile'>) {
  const insets = useSafeAreaInsets();
  const { user, session, setSession } = useUserStore();
  const [equipped, setEquipped] = useState<Partial<Record<Slot, string>>>({});

  useEffect(() => {
    services.store.getEquipped().then(setEquipped);
  }, []);

  const handleAction = (action: string) => {
    if (action === 'biometric') {
      Alert.alert('Coming soon', 'Biometric setup will be available shortly.');
      return;
    }
    if (action === 'certificates') {
      Alert.alert(
        'Certificates',
        'Complete a full course to earn your certificate!',
      );
      return;
    }
    (navigation as any).navigate(action);
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await services.auth.logout();
          setSession(null);
        },
      },
    ]);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + 90 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroGlow} />
          <View style={styles.heroGlow2} />

          <View style={styles.avatarRing}>
            <View style={styles.avatarLayerWrap}>
              {equipped.hair ? (
                <Text style={styles.profileHairOverlay}>
                  {STORE_ITEMS.find(i => i.id === equipped.hair)?.preview}
                </Text>
              ) : null}
              <Text style={{ fontSize: 52, zIndex: 1 }}>{DEFAULT_AVATAR}</Text>
              {equipped.bag ? (
                <Text style={styles.profileBagOverlay}>
                  {STORE_ITEMS.find(i => i.id === equipped.bag)?.preview}
                </Text>
              ) : null}
            </View>
          </View>

          <Text style={styles.heroName}>{user?.name ?? 'Coder'}</Text>
          <Text style={styles.heroEmail}>{session?.email ?? '—'}</Text>

          <View style={styles.statsStrip}>
            {PROFILE_STATS.map((s, i) => (
              <React.Fragment key={s.label}>
                {i > 0 && <View style={styles.stripDivider} />}
                <View style={styles.stripItem}>
                  <View style={[styles.statPill, { backgroundColor: s.bg }]}>
                    <Text style={styles.statIcon}>{s.icon}</Text>
                    <Text style={[styles.stripValue, { color: s.color }]}>
                      {user ? s.val(user) : '—'}
                    </Text>
                  </View>
                  <Text style={styles.stripLabel}>{s.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* Menu groups */}
        {MENU_GROUPS.map(group => (
          <View key={group.label}>
            <Text style={styles.groupLabel}>{group.label}</Text>
            <View style={styles.groupCard}>
              {group.items.map((item, i) => (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.menuRow, i > 0 && styles.menuBorder]}
                  onPress={() => handleAction(item.action)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.menuIcon, { backgroundColor: item.bg }]}>
                    <Text style={{ fontSize: 18 }}>{item.icon}</Text>
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Text style={[styles.menuChevron, { color: item.color }]}>
                    ›
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.signOutRow}
          onPress={handleSignOut}
          activeOpacity={0.8}
        >
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>
          {APP_NAME} {APP_VERSION}
        </Text>
      </ScrollView>
    </View>
  );
}
