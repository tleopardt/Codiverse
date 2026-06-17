import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, shadow } from '@/theme';
import { services } from '@/services/container';
import BackButton from '@/components/BackButton';
import SectionHeader from '@/components/SectionHeader';
import type { Slot } from '@/services/types';
import type { RootStackProps } from '@/navigation/types';
import { STORE_ITEMS } from '@/data/courses';
import { DEFAULT_AVATAR } from '@/constants/app';
import styles from './AvatarCustomizerScreen.styles';
import { SLOTS } from './screen.config';

export default function AvatarCustomizerScreen({
  navigation,
}: RootStackProps<'AvatarCustomizer'>) {
  const insets = useSafeAreaInsets();
  const [equipped, setEquipped] = useState<Partial<Record<Slot, string>>>({});
  const [owned, setOwned] = useState<string[]>([]);
  const [activeSlot, setActiveSlot] = useState<Slot>('hair');

  useEffect(() => {
    Promise.all([
      services.store.getEquipped(),
      services.store.getOwnedItemIds(),
    ]).then(([eq, o]) => {
      setEquipped(eq);
      setOwned(o);
    });
  }, []);

  const handleEquip = async (slot: Slot, itemId: string) => {
    await services.store.equipItem(slot, itemId);
    setEquipped(prev => ({ ...prev, [slot]: itemId }));
  };

  const slotItems = STORE_ITEMS.filter(
    i => i.slot === activeSlot && owned.includes(i.id),
  );
  const activeSlotMeta = SLOTS.find(s => s.key === activeSlot)!;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.title}>Avatar Studio 🎨</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Avatar preview */}
      <View style={styles.previewCard}>
        <View style={styles.previewBlob} />
        <View style={styles.previewBlob2} />

        <View style={styles.previewScene}>
          <View style={styles.platform} />
          <View style={styles.avatarLayer}>
            {equipped.hair ? (
              <Text style={styles.hairOverlay}>
                {STORE_ITEMS.find(i => i.id === equipped.hair)?.preview}
              </Text>
            ) : null}
            <Text style={styles.avatarEmoji}>{DEFAULT_AVATAR}</Text>
            {equipped.bag ? (
              <Text style={styles.bagOverlay}>
                {STORE_ITEMS.find(i => i.id === equipped.bag)?.preview}
              </Text>
            ) : null}
          </View>
        </View>

        <View style={styles.equippedRow}>
          {SLOTS.filter(s => s.key !== 'hair' && s.key !== 'bag').map(s => {
            const eqId = equipped[s.key];
            const eqItem = eqId ? STORE_ITEMS.find(i => i.id === eqId) : null;
            return (
              <View
                key={s.key}
                style={[
                  styles.chip,
                  { backgroundColor: s.bg, borderColor: s.color + '50' },
                ]}
              >
                <Text style={styles.chipEmoji}>
                  {eqItem ? eqItem.preview : s.icon}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Slot tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabScroll}
        contentContainerStyle={styles.tabRow}
      >
        {SLOTS.map(s => {
          const isActive = activeSlot === s.key;
          return (
            <TouchableOpacity
              key={s.key}
              style={[
                styles.slotTab,
                isActive && { backgroundColor: s.color, borderColor: s.color },
              ]}
              onPress={() => setActiveSlot(s.key)}
              activeOpacity={0.8}
            >
              <Text style={styles.slotIcon}>{s.icon}</Text>
              <Text
                style={[
                  styles.slotLabel,
                  isActive && { color: colors.textWhite },
                ]}
              >
                {s.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <SectionHeader
        title={`Your ${activeSlotMeta.label} items`}
        dotColor={activeSlotMeta.color}
        right={<Text style={styles.sectionCount}>{slotItems.length}</Text>}
        style={{ paddingHorizontal: 20, marginBottom: 10 }}
      />

      <ScrollView
        contentContainerStyle={[
          styles.grid,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {slotItems.length === 0 ? (
          <View style={styles.emptyState}>
            <View
              style={[
                styles.emptyIconWrap,
                {
                  backgroundColor: activeSlotMeta.bg,
                  borderColor: activeSlotMeta.color + '40',
                },
              ]}
            >
              <Text style={{ fontSize: 48 }}>{activeSlotMeta.icon}</Text>
            </View>
            <Text style={styles.emptyTitle}>No {activeSlot} items yet</Text>
            <Text style={styles.emptyBody}>
              Head to the Store and spend some coins to unlock items.
            </Text>
            <TouchableOpacity
              style={[
                styles.shopBtn,
                { backgroundColor: activeSlotMeta.color },
              ]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.shopBtnText}>Browse Store 🛍️</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.itemsWrap}>
            {slotItems.map(item => {
              const isEquipped = equipped[activeSlot] === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.itemCard,
                    shadow.card,
                    {
                      borderColor: isEquipped
                        ? activeSlotMeta.color
                        : colors.border,
                    },
                    isEquipped && { backgroundColor: activeSlotMeta.bg },
                  ]}
                  onPress={() => handleEquip(activeSlot, item.id)}
                  activeOpacity={0.82}
                >
                  <View
                    style={[
                      styles.itemPreview,
                      {
                        backgroundColor: isEquipped
                          ? activeSlotMeta.color + '20'
                          : activeSlotMeta.bg,
                        borderColor: activeSlotMeta.color + '40',
                      },
                    ]}
                  >
                    <Text style={styles.itemEmoji}>{item.preview}</Text>
                  </View>
                  <Text style={styles.itemName}>{item.name}</Text>
                  {isEquipped ? (
                    <View
                      style={[
                        styles.equippedTag,
                        { backgroundColor: activeSlotMeta.color },
                      ]}
                    >
                      <Text style={styles.equippedTagText}>✓ Equipped</Text>
                    </View>
                  ) : (
                    <Text
                      style={[
                        styles.tapToEquip,
                        { color: activeSlotMeta.color },
                      ]}
                    >
                      Tap to equip
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
