import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, shadow } from '@/theme';
import { services } from '@/services/container';
import { useUserStore } from '@/store/useUserStore';
import CoinPill from '@/components/CoinPill';
import PageHeader from '@/components/PageHeader';
import type { StoreItem } from '@/services/types';
import styles from './StoreScreen.styles';
import { TABS, TAB_META, darken, type Tab } from './screen.config';

export default function StoreScreen() {
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState<StoreItem[]>([]);
  const [owned, setOwned] = useState<string[]>([]);
  const [tab, setTab] = useState<Tab>('All');
  const { user, refreshUser } = useUserStore();
  const purchasing = useRef<Set<string>>(new Set());

  const load = async () => {
    const [i, o] = await Promise.all([
      services.store.getAllItems(),
      services.store.getOwnedItemIds(),
    ]);
    setItems(i);
    setOwned(o);
  };

  useEffect(() => {
    load();
  }, []);

  const handleBuy = async (item: StoreItem) => {
    if (owned.includes(item.id)) {
      Alert.alert('Already owned!');
      return;
    }
    if ((user?.coins ?? 0) < item.price) {
      Alert.alert(
        'Not enough coins 🪙',
        `Need ${item.price - (user?.coins ?? 0)} more.`,
      );
      return;
    }
    if (purchasing.current.has(item.id)) return;
    purchasing.current.add(item.id);
    try {
      const res = await services.store.purchaseItem(item.id);
      if (res.success) {
        await Promise.all([load(), refreshUser()]);
        Alert.alert('Purchased! 🎉', `${item.name} is now yours.`);
      }
    } finally {
      purchasing.current.delete(item.id);
    }
  };

  const isPowerUps = tab === 'powerups';
  const filtered = tab === 'All' ? items : isPowerUps ? [] : items.filter(i => i.slot === tab);
  const active = TAB_META[tab];
  const gridData: (StoreItem | null)[] =
    filtered.length % 2 !== 0 ? [...filtered, null] : filtered;

  const handleBuyFreeze = async () => {
    if ((user?.coins ?? 0) < 50) {
      Alert.alert('Not enough coins 🪙', 'You need 50 coins to buy a Streak Freeze.');
      return;
    }
    const res = await services.store.purchaseStreakFreeze();
    if (res.success) {
      await refreshUser();
      Alert.alert('Streak Freeze activated! 🛡️', `You now have ${res.freezesLeft} freeze${res.freezesLeft !== 1 ? 's' : ''}. Your streak is protected.`);
    }
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={styles.header}>
        <PageHeader
          title="Shop 🛍️"
          subtitle="Spend your coins on swag"
          right={<CoinPill amount={user?.coins ?? 0} />}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabScroll}
        contentContainerStyle={styles.tabRow}
      >
        {TABS.map(t => {
          const m = TAB_META[t];
          const isActive = tab === t;
          return (
            <TouchableOpacity
              key={t}
              style={[
                styles.tabPill,
                isActive && { backgroundColor: m.color, borderColor: m.color },
              ]}
              onPress={() => setTab(t)}
              activeOpacity={0.8}
            >
              <Text style={styles.tabIcon}>{m.icon}</Text>
              <Text
                style={[styles.tabLabel, isActive && styles.tabLabelActive]}
              >
                {t === 'All' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.countRow}>
        <View style={[styles.countBadge, { backgroundColor: active.bg }]}>
          <Text style={[styles.countText, { color: active.color }]}>
            {isPowerUps ? 'Power-Ups' : `${filtered.length} ${tab === 'All' ? 'items' : tab + ' items'}`}
          </Text>
        </View>
      </View>

      {/* Power-Ups section */}
      {isPowerUps && (
        <ScrollView
          contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: insets.bottom + 90 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Streak Freeze card */}
          <View style={{
            backgroundColor: '#F5F3FF', borderRadius: 20, borderWidth: 2.5,
            borderColor: '#DDD6FE', borderBottomWidth: 4, borderBottomColor: '#A78BFA',
            padding: 20, gap: 12,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{
                width: 56, height: 56, borderRadius: 28,
                backgroundColor: '#EDE9FE', borderWidth: 2, borderColor: '#C4B5FD',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Text style={{ fontSize: 28 }}>🛡️</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 17, fontWeight: '900', color: '#5B21B6' }}>Streak Freeze</Text>
                <Text style={{ fontSize: 12, color: '#7C3AED', fontWeight: '600', marginTop: 2 }}>
                  You own: {user?.streakFreezes ?? 0} freeze{(user?.streakFreezes ?? 0) !== 1 ? 's' : ''}
                </Text>
              </View>
              <View style={{ backgroundColor: '#7C3AED', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ fontSize: 13, fontWeight: '800', color: '#fff' }}>🪙 50</Text>
              </View>
            </View>
            <Text style={{ fontSize: 13, color: '#6D28D9', fontWeight: '500', lineHeight: 20 }}>
              Miss a day without losing your streak. One freeze is consumed automatically when you skip a day.
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#7C3AED', borderRadius: 14, borderBottomWidth: 3,
                borderBottomColor: '#5B21B6', paddingVertical: 14, alignItems: 'center',
              }}
              onPress={handleBuyFreeze}
              activeOpacity={0.85}
            >
              <Text style={{ fontSize: 15, fontWeight: '900', color: '#fff' }}>Buy Streak Freeze 🛡️</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {!isPowerUps && <FlatList
        key={tab}
        data={gridData}
        numColumns={2}
        style={styles.list}
        contentContainerStyle={[
          styles.grid,
          { paddingBottom: insets.bottom + 90 },
        ]}
        keyExtractor={i => i?.id ?? '__spacer__'}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.gridRow}
        renderItem={({ item }) => {
          if (!item) return <View style={styles.cardSpacer} />;
          const isOwned = owned.includes(item.id);
          const slotMeta = TAB_META[item.slot as Tab] ?? TAB_META.All;
          return (
            <View
              style={[styles.card, isOwned && { borderColor: slotMeta.color }]}
            >
              {isOwned && (
                <View
                  style={[
                    styles.ownedFlag,
                    { backgroundColor: slotMeta.color },
                  ]}
                >
                  <Text style={styles.ownedFlagText}>✓ Owned</Text>
                </View>
              )}
              <View
                style={[
                  styles.previewBox,
                  {
                    backgroundColor: slotMeta.bg,
                    borderColor: slotMeta.color + '30',
                  },
                ]}
              >
                <Text style={styles.previewEmoji}>{item.preview}</Text>
              </View>
              <Text style={styles.itemName}>{item.name}</Text>
              <View style={[styles.slotChip, { backgroundColor: slotMeta.bg }]}>
                <Text style={[styles.slotChipText, { color: slotMeta.color }]}>
                  {slotMeta.icon} {item.slot}
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.buyBtn,
                  isOwned
                    ? {
                        backgroundColor: colors.border,
                        borderBottomColor: colors.borderStrong,
                      }
                    : {
                        backgroundColor: slotMeta.color,
                        borderBottomColor: darken(slotMeta.color),
                      },
                ]}
                onPress={() => handleBuy(item)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.buyText,
                    isOwned && { color: colors.textMuted },
                  ]}
                >
                  {isOwned ? 'Owned' : `🪙 ${item.price}`}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />}
    </View>
  );
}
