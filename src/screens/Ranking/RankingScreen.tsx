import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { shadow } from '@/theme';
import { services } from '@/services/container';
import { DEFAULT_AVATAR } from '@/constants/app';
import CoinPill from '@/components/CoinPill';
import PageHeader from '@/components/PageHeader';
import Divider from '@/components/Divider';
import type { RankingEntry } from '@/services/types';
import styles from './RankingScreen.styles';
import { PODIUM, rowBg } from './screen.config';

export default function RankingScreen() {
  const insets = useSafeAreaInsets();
  const [board, setBoard] = useState<RankingEntry[]>([]);

  useEffect(() => {
    services.ranking.getLeaderboard(20).then(setBoard);
  }, []);

  const top3 = board.slice(0, 3);
  const rest = board.slice(3);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="transparent"
      />

      <PageHeader
        title="Rankings"
        subtitle="Top coders this week 🏆"
        style={{ paddingHorizontal: 20, paddingBottom: 4 }}
      />

      {top3.length === 3 && (
        <View style={styles.podiumWrap}>
          {[top3[1], top3[0], top3[2]].map(entry => {
            const cfg = PODIUM[entry.rank - 1];
            return (
              <View key={entry.userId} style={styles.podiumCol}>
                <Text style={styles.podiumAvatar}>{DEFAULT_AVATAR}</Text>
                <Text style={styles.podiumName} numberOfLines={1}>
                  {entry.name}
                </Text>
                <Text style={styles.podiumXP}>{entry.xp} xp</Text>
                <View
                  style={[
                    styles.podiumBar,
                    {
                      height: cfg.height,
                      backgroundColor: cfg.bg,
                      borderColor: cfg.border,
                    },
                  ]}
                >
                  <Text style={styles.podiumEmoji}>{cfg.emoji}</Text>
                  <Text style={[styles.podiumRank, { color: cfg.color }]}>
                    {cfg.label}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}

      <Divider
        label="Top 20"
        style={{ paddingHorizontal: 20, marginVertical: 16 }}
      />

      <FlatList
        data={rest}
        keyExtractor={e => e.userId}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + 90 },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            style={[
              styles.row,
              { backgroundColor: rowBg(item.rank, !!item.isCurrentUser) },
              item.isCurrentUser && styles.rowMe,
              shadow.card,
            ]}
          >
            <View style={styles.rankCol}>
              <Text style={styles.rankNum}>#{item.rank}</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={{ fontSize: 22 }}>{DEFAULT_AVATAR}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.rowName} numberOfLines={1}>
                {item.name}
                {item.isCurrentUser ? ' 👈' : ''}
              </Text>
              <Text style={styles.rowXP}>{item.xp.toLocaleString()} XP</Text>
            </View>
            <CoinPill amount={item.coins} size="sm" />
          </View>
        )}
      />
    </View>
  );
}
