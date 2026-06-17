import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';
import { services } from '@/services/container';
import { useUserStore } from '@/store/useUserStore';
import BackButton from '@/components/BackButton';
import ClayButton from '@/components/ClayButton';
import ProgressBar from '@/components/ProgressBar';
import CoinPill from '@/components/CoinPill';
import type { Course } from '@/services/types';
import type { RootStackProps } from '@/navigation/types';
import styles from './CourseIntroScreen.styles';
import { COURSE_STATS } from './screen.config';

export default function CourseIntroScreen({
  route,
  navigation,
}: RootStackProps<'CourseIntro'>) {
  const { courseId } = route.params;
  const insets = useSafeAreaInsets();
  const { user, refreshUser } = useUserStore();
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    services.progress.getCourse(courseId).then(setCourse);
  }, [courseId]);

  if (!course) {
    return (
      <View style={[styles.loading, { paddingTop: insets.top }]}>
        <Text style={{ fontSize: 36 }}>⏳</Text>
        <Text style={styles.loadingText}>Loading…</Text>
      </View>
    );
  }

  const completedIndex = user?.progress[courseId] ?? -1;
  const isEnrolled = user?.progress[courseId] !== undefined;
  const completedSteps = Math.max(0, completedIndex + 1);
  const progress = Math.round((completedSteps / course.steps.length) * 100);
  const isDone = completedSteps >= course.steps.length;

  const handleEnroll = async () => {
    await services.progress.enrollCourse(courseId);
    await refreshUser();
    navigation.replace('Journey', { courseId });
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <View style={styles.backWrap}>
        <BackButton onPress={() => navigation.goBack()} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroBlob} />
          <View style={styles.heroBlobBR} />
          <View style={styles.heroIconWrap}>
            <Text style={styles.heroIcon}>{course.icon}</Text>
          </View>
          <Text style={styles.heroTitle}>{course.title}</Text>
          <View style={styles.heroBadgeRow}>
            {[`⚡ ${course.steps.length} steps`, '👶 Beginner'].map(b => (
              <View key={b} style={styles.heroBadge}>
                <Text style={styles.heroBadgeText}>{b}</Text>
              </View>
            ))}
            <CoinPill amount={`${course.steps.length * 20} total`} size="sm" />
          </View>
        </View>

        {/* Progress card — enrolled */}
        {isEnrolled && (
          <View style={styles.progressCard}>
            <View style={styles.progressTop}>
              <View>
                <Text style={styles.progressTitle}>
                  {isDone ? '🏅 Completed!' : 'Your Progress'}
                </Text>
                <Text style={styles.progressSub}>
                  {completedSteps} of {course.steps.length} steps done
                </Text>
              </View>
              <Text
                style={[
                  styles.progressPct,
                  { color: isDone ? colors.success : colors.primary },
                ]}
              >
                {progress}%
              </Text>
            </View>
            <ProgressBar
              progress={progress}
              color={isDone ? colors.success : colors.primary}
              height={10}
            />
          </View>
        )}

        {/* About — not enrolled */}
        {!isEnrolled && (
          <View style={styles.aboutCard}>
            <Text style={styles.cardHeading}>About this course</Text>
            <Text style={styles.aboutBody}>
              Master the fundamentals of {course.language} through bite-sized
              interactive lessons designed to fit into your daily routine.
            </Text>
            <View style={styles.statsRow}>
              {COURSE_STATS.map(s => (
                <View key={s.label} style={styles.statItem}>
                  <Text style={styles.statIcon}>{s.icon}</Text>
                  <Text style={styles.statVal}>{s.val}</Text>
                  <Text style={styles.statLabel}>{s.label}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Steps list */}
        <View style={styles.stepsCard}>
          <Text
            style={[styles.cardHeading, { padding: 18, paddingBottom: 10 }]}
          >
            {isEnrolled ? 'Your Checklist' : "What You'll Learn"}
          </Text>
          {course.steps.map((step, i) => {
            const done = i <= completedIndex;
            const isCurrent = i === completedIndex + 1;
            return (
              <View
                key={step.id}
                style={[
                  styles.stepRow,
                  i > 0 && styles.stepDivider,
                  isCurrent && styles.stepCurrent,
                ]}
              >
                <View
                  style={[
                    styles.stepNum,
                    done && styles.stepNumDone,
                    isCurrent && styles.stepNumCurrent,
                  ]}
                >
                  <Text
                    style={[
                      styles.stepNumText,
                      (done || isCurrent) && { color: colors.textWhite },
                    ]}
                  >
                    {done ? '✓' : i + 1}
                  </Text>
                </View>
                <Text
                  style={[styles.stepTitle, done && styles.stepTitleDone]}
                  numberOfLines={2}
                >
                  {step.title}
                </Text>
                {done && <CoinPill amount="+20" size="sm" />}
                {isCurrent && (
                  <View style={styles.nowChip}>
                    <Text style={styles.nowChipText}>Now</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Pinned CTA */}
      <View style={[styles.ctaBar, { paddingBottom: insets.bottom + 14 }]}>
        <ClayButton
          label={
            isDone
              ? '🏅 Review Course'
              : isEnrolled
              ? '⚡ Continue Journey →'
              : '🚀 Start Course — Free'
          }
          onPress={
            isEnrolled
              ? () => navigation.replace('Journey', { courseId })
              : handleEnroll
          }
          variant={isDone ? 'success' : 'primary'}
        />
      </View>
    </View>
  );
}
