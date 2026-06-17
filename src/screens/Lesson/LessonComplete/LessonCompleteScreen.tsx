import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StatusBar,
  Share,
} from 'react-native';
import { StackActions } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { shadow } from '@/theme';
import type { RootStackProps } from '@/navigation/types';
import { useUserStore } from '@/store/useUserStore';
import styles from './LessonCompleteScreen.styles';
import { COMPLETION_MESSAGES, CONFETTI_ITEMS } from '../screen.config';

export default function LessonCompleteScreen({
  route,
  navigation,
}: RootStackProps<'LessonComplete'>) {
  const insets = useSafeAreaInsets();
  const { coinsEarned, courseId, stepIndex } = route.params;

  const handleShare = async () => {
    await Share.share({
      message: `I just completed Step ${stepIndex + 1} on Codiverse and earned +${coinsEarned} coins! 🏆🪙\nJoin me and learn to code — it's free! #Codiverse #LearnToCode`,
    });
  };
  const { refreshUser } = useUserStore();
  const msg =
    COMPLETION_MESSAGES[Math.floor(Math.random() * COMPLETION_MESSAGES.length)];

  const scale = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;
  const coinScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    refreshUser();
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1,
        tension: 50,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.spring(coinScale, {
        toValue: 1,
        tension: 60,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -12,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1400,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <View style={styles.blobTL} />
      <View style={styles.blobBR} />
      <View style={styles.blobCenter} />

      {CONFETTI_ITEMS.map((c, i) => (
        <View
          key={i}
          style={[
            styles.confettiItem,
            { top: c.top, left: (c as any).left, right: (c as any).right },
          ]}
        >
          <Text style={{ fontSize: c.size }}>{c.emoji}</Text>
        </View>
      ))}

      <View style={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        <Animated.View
          style={[
            styles.trophyRing,
            { transform: [{ scale }, { translateY: float }] },
          ]}
        >
          <View style={styles.trophyInner}>
            <Text style={styles.trophyEmoji}>🏆</Text>
          </View>
        </Animated.View>

        <Text style={styles.title}>Step Complete!</Text>
        <View style={styles.msgRow}>
          <Text style={styles.msgEmoji}>{msg.emoji}</Text>
          <Text style={styles.msg}>{msg.text}</Text>
        </View>

        <Animated.View
          style={[
            styles.coinCard,
            shadow.float,
            { transform: [{ scale: coinScale }] },
          ]}
        >
          <View style={styles.coinCardInner}>
            <Text style={styles.coinLabel}>COINS EARNED</Text>
            <View style={styles.coinRow}>
              <Text style={styles.coinEmoji}>🪙</Text>
              <Text style={styles.coinAmount}>+{coinsEarned}</Text>
            </View>
          </View>
          <View style={styles.coinSeparator} />
          <Text style={styles.coinSub}>Added to your wallet</Text>
        </Animated.View>

        <View style={styles.statsRow}>
          <View
            style={[
              styles.statBadge,
              {
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderColor: 'rgba(255,255,255,0.35)',
              },
            ]}
          >
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={styles.statVal}>1</Text>
            <Text style={styles.statLabel}>Energy Used</Text>
          </View>
          <View
            style={[
              styles.statBadge,
              {
                backgroundColor: 'rgba(91,191,42,0.3)',
                borderColor: 'rgba(91,191,42,0.5)',
              },
            ]}
          >
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statVal}>+1</Text>
            <Text style={styles.statLabel}>Step Done</Text>
          </View>
          <View
            style={[
              styles.statBadge,
              {
                backgroundColor: 'rgba(255,107,53,0.3)',
                borderColor: 'rgba(255,107,53,0.5)',
              },
            ]}
          >
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statVal}>+1</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.88}
        >
          <Text style={styles.primaryBtnText}>Continue Journey →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => navigation.dispatch(StackActions.popToTop())}
        >
          <Text style={styles.homeBtnText}>Back to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.homeBtn, { marginTop: 4 }]}
          onPress={handleShare}
        >
          <Text style={[styles.homeBtnText, { color: '#6C63FF' }]}>
            📤 Share Achievement
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
