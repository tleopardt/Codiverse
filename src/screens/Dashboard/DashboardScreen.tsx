import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Modal,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '@/theme';
import { useUserStore } from '@/store/useUserStore';
import { services } from '@/services/container';
import { DEFAULT_AVATAR } from '@/constants/app';
import { getMidnightCountdown } from '@/utils/time';
import SectionHeader from '@/components/SectionHeader';
import ProgressBar from '@/components/ProgressBar';
import type { Course } from '@/services/types';
import type { TabProps } from '@/navigation/types';
import styles from './DashboardScreen.styles';
import { DAILY_QUESTS, STAT_CONFIG } from './screen.config';

export default function DashboardScreen({ navigation }: TabProps<'Dashboard'>) {
  const insets = useSafeAreaInsets();
  const { user, refreshUser } = useUserStore();
  const [courses, setCourses] = useState<Course[]>([]);
  const [energy, setEnergy] = useState({ current: 5, max: 5 });
  const [questCountdown, setQuestCountdown] = useState(getMidnightCountdown());
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [bonusVisible, setBonusVisible] = useState(false);
  const [bonusInfo, setBonusInfo] = useState({ loginStreak: 1, coinsToEarn: 10 });
  const bonusScale = useRef(new Animated.Value(0)).current;

  const reload = useCallback(async () => {
    await refreshUser();
    const [allCourses, en, bonus] = await Promise.all([
      services.progress.getAllCourses(),
      services.progress.getEnergy(),
      services.progress.checkDailyBonus(),
    ]);
    setCourses(allCourses);
    setEnergy(en);
    if (bonus.shouldShow) {
      setBonusInfo({ loginStreak: bonus.loginStreak, coinsToEarn: bonus.coinsToEarn });
      setBonusVisible(true);
      Animated.spring(bonusScale, { toValue: 1, tension: 55, friction: 6, useNativeDriver: true }).start();
    }
  }, [refreshUser, bonusScale]);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  useEffect(() => {
    setQuestCountdown(getMidnightCountdown());
    tickRef.current = setInterval(
      () => setQuestCountdown(getMidnightCountdown()),
      60_000,
    );
    return () => clearInterval(tickRef.current);
  }, []);

  const enrolledCourses = courses.filter(
    c => user?.progress[c.id] !== undefined,
  );
  const statValues = [
    String(user?.coins ?? 0),
    `${energy.current}/${energy.max}`,
    `${user?.streak ?? 0}d`,
  ];

  const handleClaimBonus = async () => {
    const result = await services.progress.claimDailyBonus();
    await refreshUser();
    setBonusVisible(false);
    bonusScale.setValue(0);
    if (result.coins > 0) {
      // brief delay so modal close animation finishes first
      setTimeout(() => {}, 400);
    }
  };

  const BONUS_DAYS = [1, 2, 3, 4, 5, 6, 7];

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>

      {/* ── Daily Bonus Modal ── */}
      <Modal visible={bonusVisible} transparent animationType="fade" statusBarTranslucent>
        <View style={{ flex: 1, backgroundColor: 'rgba(15,10,40,0.72)', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
          <Animated.View style={[{ transform: [{ scale: bonusScale }] }, {
            backgroundColor: '#1E1148', borderRadius: 28, borderWidth: 2.5,
            borderColor: '#6C63FF', padding: 28, width: '100%', alignItems: 'center', gap: 16,
          }]}>
            <Text style={{ fontSize: 48 }}>🎁</Text>
            <Text style={{ fontSize: 22, fontWeight: '900', color: '#fff', textAlign: 'center' }}>
              Daily Bonus!
            </Text>
            <Text style={{ fontSize: 14, color: '#B8AEDF', fontWeight: '500', textAlign: 'center' }}>
              Day {bonusInfo.loginStreak} login streak
            </Text>

            {/* Day dots */}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {BONUS_DAYS.map(d => (
                <View key={d} style={{
                  width: 32, height: 32, borderRadius: 16,
                  backgroundColor: d <= bonusInfo.loginStreak ? '#6C63FF' : 'rgba(255,255,255,0.1)',
                  borderWidth: 1.5,
                  borderColor: d <= bonusInfo.loginStreak ? '#9B8CFF' : 'rgba(255,255,255,0.2)',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 11, fontWeight: '800', color: d <= bonusInfo.loginStreak ? '#fff' : 'rgba(255,255,255,0.3)' }}>
                    {d === 7 ? '🎉' : d}
                  </Text>
                </View>
              ))}
            </View>

            {/* Reward */}
            <View style={{ backgroundColor: 'rgba(108,99,255,0.2)', borderRadius: 20, borderWidth: 2, borderColor: '#6C63FF', paddingVertical: 16, paddingHorizontal: 32, alignItems: 'center', gap: 4 }}>
              <Text style={{ fontSize: 13, fontWeight: '700', color: '#B8AEDF', textTransform: 'uppercase', letterSpacing: 1 }}>Today's Reward</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontSize: 28 }}>🪙</Text>
                <Text style={{ fontSize: 36, fontWeight: '900', color: '#FFD700' }}>+{bonusInfo.coinsToEarn}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={{ backgroundColor: '#6C63FF', borderRadius: 18, borderBottomWidth: 4, borderBottomColor: '#4A43CC', paddingVertical: 16, paddingHorizontal: 40, width: '100%', alignItems: 'center' }}
              onPress={handleClaimBonus}
              activeOpacity={0.88}
            >
              <Text style={{ fontSize: 17, fontWeight: '900', color: '#fff' }}>Claim Reward! 🎉</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + 90 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greetSmall}>Good day 👋</Text>
            <Text style={styles.greetName}>
              {user?.name?.split(' ')[0] ?? 'Coder'}!
            </Text>
          </View>
          <TouchableOpacity
            style={styles.avatarBtn}
            onPress={() => (navigation as any).navigate('Profile')}
          >
            <Text style={{ fontSize: 34 }}>{DEFAULT_AVATAR}</Text>
          </TouchableOpacity>
        </View>

        {/* XP banner */}
        <View style={styles.xpBanner}>
          <View>
            <Text style={styles.xpLabel}>Total XP</Text>
            <Text style={styles.xpValue}>
              {(user?.xp ?? 0).toLocaleString()} pts
            </Text>
          </View>
          <View style={styles.xpRight}>
            <Text style={styles.xpSubLabel}>Keep learning to level up! 🎯</Text>
            <ProgressBar
              progress={(user?.xp ?? 0) % 100}
              color="rgba(255,255,255,1)"
              trackColor="rgba(255,255,255,0.25)"
              height={7}
            />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {STAT_CONFIG.map((s, i) => (
            <View
              key={s.key}
              style={[
                styles.statCard,
                { backgroundColor: s.bg, borderColor: s.border },
              ]}
            >
              <Text style={styles.statEmoji}>{s.emoji}</Text>
              <Text style={[styles.statValue, { color: s.text }]}>
                {statValues[i]}
              </Text>
              <Text style={[styles.statLabel, { color: s.text + 'BB' }]}>
                {s.label}
              </Text>
            </View>
          ))}
        </View>

        {/* My Courses */}
        <SectionHeader
          title="My Courses"
          right={
            <TouchableOpacity
              style={styles.addCourseBtn}
              onPress={() => (navigation as any).navigate('LanguageSelect')}
            >
              <Text style={styles.addCourseBtnText}>+ Add</Text>
            </TouchableOpacity>
          }
        />

        {enrolledCourses.length > 0 ? (
          <View style={styles.courseList}>
            {enrolledCourses.map(course => {
              const completedIndex = user?.progress[course.id] ?? -1;
              const completedSteps = Math.max(0, completedIndex + 1);
              const pct = Math.round(
                (completedSteps / course.steps.length) * 100,
              );
              const isDone = completedSteps >= course.steps.length;
              return (
                <View key={course.id} style={styles.courseCard}>
                  <View
                    style={[
                      styles.courseStripe,
                      {
                        backgroundColor: isDone
                          ? colors.success
                          : colors.primary,
                      },
                    ]}
                  />
                  <View style={styles.courseIconWrap}>
                    <Text style={styles.courseIcon}>{course.icon}</Text>
                  </View>
                  <View style={styles.courseInfo}>
                    <View style={styles.courseTitleRow}>
                      <Text style={styles.courseTitle} numberOfLines={1}>
                        {course.title}
                      </Text>
                      {isDone && <Text style={styles.doneBadge}>🏅 Done</Text>}
                    </View>
                    <ProgressBar
                      progress={pct}
                      color={isDone ? colors.success : colors.primary}
                      height={6}
                    />
                    <Text style={styles.progressLabel}>
                      {completedSteps}/{course.steps.length} steps · {pct}%
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.goBtn, isDone && styles.goBtnDone]}
                    onPress={() =>
                      (navigation as any).navigate('Journey', {
                        courseId: course.id,
                      })
                    }
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[styles.goBtnText, isDone && styles.goBtnTextDone]}
                    >
                      {isDone ? 'Review' : 'Go →'}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        ) : (
          <TouchableOpacity
            style={styles.emptyCard}
            onPress={() => (navigation as any).navigate('LanguageSelect')}
            activeOpacity={0.88}
          >
            <Text style={styles.emptyEmoji}>🗺️</Text>
            <View style={styles.emptyText}>
              <Text style={styles.emptyTitle}>Start your first course</Text>
              <Text style={styles.emptySub}>
                Browse languages and pick your path →
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Daily Quests */}
        <SectionHeader
          title="Daily Quests"
          dotColor={colors.accent}
          right={
            <View style={styles.questResetPill}>
              <Text style={styles.questResetText}>🕛 {questCountdown}</Text>
            </View>
          }
        />

        <View style={styles.questCard}>
          {(() => {
            if (!user) return null;
            const allDone = DAILY_QUESTS.every(
              q => q.progress(user) >= q.total,
            );
            return (
              <>
                {allDone && (
                  <View style={styles.allDoneBanner}>
                    <Text style={styles.allDoneText}>
                      🎉 All quests done! Come back tomorrow.
                    </Text>
                  </View>
                )}
                {DAILY_QUESTS.map((q, i) => {
                  const current = Math.min(q.progress(user), q.total);
                  const isDone = current >= q.total;
                  const pct = (current / q.total) * 100;
                  return (
                    <View
                      key={q.id}
                      style={[
                        styles.questRow,
                        i > 0 && styles.questDivider,
                        isDone && styles.questRowDone,
                      ]}
                    >
                      <View
                        style={[
                          styles.questIconBox,
                          {
                            backgroundColor: isDone
                              ? colors.successLight
                              : q.color + '1A',
                          },
                        ]}
                      >
                        <Text style={{ fontSize: 18 }}>
                          {isDone ? '✅' : q.icon}
                        </Text>
                      </View>
                      <View style={styles.questBody}>
                        <Text
                          style={[
                            styles.questTitle,
                            isDone && styles.questTitleDone,
                          ]}
                        >
                          {q.title}
                        </Text>
                        <ProgressBar
                          progress={pct}
                          color={isDone ? colors.success : q.color}
                          height={5}
                        />
                      </View>
                      <Text
                        style={[
                          styles.questCount,
                          { color: isDone ? colors.success : q.color },
                        ]}
                      >
                        {isDone ? '✓' : `${current}/${q.total}`}
                      </Text>
                    </View>
                  );
                })}
              </>
            );
          })()}
        </View>
      </ScrollView>
    </View>
  );
}
