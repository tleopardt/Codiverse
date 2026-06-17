import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, shadow } from '@/theme';
import { DEFAULT_AVATAR } from '@/constants/app';
import { services } from '@/services/container';
import { COURSES } from '@/data/courses';
import type { RootStackProps } from '@/navigation/types';
import type { Course, UserState } from '@/services/types';
import styles from './JourneyScreen.styles';
import {
  NODE_SIZE,
  STEP_GAP,
  SCROLL_TOP_PAD,
  SCROLL_BOTTOM_PAD,
  xOf,
  DECO,
  TIPS,
  LOADING_DECOS,
} from './screen.config';

const { width, height: screenHeight } = Dimensions.get('window');

// ── Terrain SVG ────────────────────────────────────────────────────────────────
function TerrainSvg({ height }: { height: number }) {
  const w = width;
  const hill1 = `M0 ${height * 0.12} Q${w * 0.25} ${height * 0.06} ${w * 0.5} ${
    height * 0.12
  } Q${w * 0.75} ${height * 0.18} ${w} ${
    height * 0.11
  } L${w} ${height} L0 ${height} Z`;
  const hill2 = `M0 ${height * 0.22} Q${w * 0.3}  ${height * 0.14} ${
    w * 0.55
  } ${height * 0.22} Q${w * 0.78} ${height * 0.3}  ${w} ${
    height * 0.2
  }  L${w} ${height} L0 ${height} Z`;
  const hill3 = `M0 ${height * 0.35} Q${w * 0.22} ${height * 0.27} ${
    w * 0.5
  }  ${height * 0.34} Q${w * 0.8}  ${height * 0.42} ${w} ${
    height * 0.33
  } L${w} ${height} L0 ${height} Z`;
  return (
    <Svg width={w} height={height} style={StyleSheet.absoluteFill}>
      <Path d={hill1} fill="#2D6A1F" opacity={0.45} />
      <Path d={hill2} fill="#3A8228" opacity={0.5} />
      <Path d={hill3} fill="#4CAF50" opacity={0.4} />
    </Svg>
  );
}

// ── Step path SVG ──────────────────────────────────────────────────────────────
function StepPath({
  positions,
}: {
  positions: Array<{ x: number; y: number }>;
}) {
  if (positions.length < 2) return null;
  const cx = (i: number) => positions[i].x + NODE_SIZE / 2;

  let d = `M ${cx(0)} ${positions[0].y + NODE_SIZE / 2}`;
  for (let i = 1; i < positions.length; i++) {
    const x0 = cx(i - 1);
    const y0 = positions[i - 1].y + NODE_SIZE / 2;
    const x1 = cx(i);
    const y1 = positions[i].y + NODE_SIZE / 2;
    const midY = (y0 + y1) / 2;
    d += ` C ${x0} ${midY} ${x1} ${midY} ${x1} ${y1}`;
  }

  return (
    <Svg
      width={width}
      height={positions[positions.length - 1].y + STEP_GAP}
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
    >
      <Path
        d={d}
        stroke="rgba(0,0,0,0.12)"
        strokeWidth={14}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d={d}
        stroke="#C8A96E"
        strokeWidth={10}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d={d}
        stroke="#E8C98E"
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeDasharray="14,12"
      />
      {positions.map((p, i) => (
        <Circle
          key={i}
          cx={cx(i)}
          cy={p.y + NODE_SIZE / 2}
          r={5}
          fill="#C8A96E"
          opacity={0.6}
        />
      ))}
    </Svg>
  );
}

// ── Pulsing ring for current node ──────────────────────────────────────────────
function PulseRing() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.7);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.55, { duration: 1200, easing: Easing.out(Easing.ease) }),
      -1,
      true,
    );
    opacity.value = withRepeat(withTiming(0, { duration: 1200 }), -1, true);
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: NODE_SIZE,
          height: NODE_SIZE,
          borderRadius: NODE_SIZE / 2,
          backgroundColor: colors.accent,
        },
        style,
      ]}
    />
  );
}

// ── Single step node ───────────────────────────────────────────────────────────
interface NodeProps {
  index: number;
  title: string;
  isCompleted: boolean;
  isCurrent: boolean;
  isLocked: boolean;
  onPress: () => void;
}
function StepNodeView({
  index,
  title,
  isCompleted,
  isCurrent,
  isLocked,
  onPress,
}: NodeProps) {
  const bgColor = isCompleted
    ? colors.success
    : isCurrent
    ? colors.accent
    : '#B0BEC5';
  const borderColor = isCompleted
    ? colors.successDark
    : isCurrent
    ? '#CC4D15'
    : '#90A4AE';
  const textColor = isLocked ? '#78909C' : '#fff';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.nodeWrap}
    >
      <View style={styles.nodeRelContainer}>
        {isCurrent && <PulseRing />}
        <View style={[styles.nodeOuter, { backgroundColor: borderColor }]} />
        <View
          style={[styles.nodeInner, { backgroundColor: bgColor }, shadow.float]}
        >
          <View style={styles.nodeGloss} />
          <Text style={styles.nodeIcon}>
            {isCompleted ? '✅' : isCurrent ? '⭐' : '🔒'}
          </Text>
          <Text style={[styles.nodeNum, { color: textColor }]}>
            {index + 1}
          </Text>
        </View>
      </View>
      <View
        style={[styles.nodeLabelBox, isLocked && styles.nodeLabelBoxLocked]}
      >
        <Text
          style={[styles.nodeLabel, isLocked && styles.nodeLabelLocked]}
          numberOfLines={1}
        >
          {isLocked ? 'Locked' : title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// ── Glass HUD card ─────────────────────────────────────────────────────────────
function GlassCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: any;
}) {
  return <View style={[styles.glassCard, style]}>{children}</View>;
}

// ── Cloud shape ────────────────────────────────────────────────────────────────
function CloudShape() {
  return (
    <View style={styles.cloudWrap}>
      <View style={styles.cloudBase} />
      <View style={[styles.cloudBump, styles.cloudBumpL]} />
      <View style={[styles.cloudBump, styles.cloudBumpM]} />
      <View style={[styles.cloudBump, styles.cloudBumpR]} />
    </View>
  );
}

// ── Animated cloud ─────────────────────────────────────────────────────────────
interface CloudProps {
  fromRight: boolean;
  targetX: number;
  topY: number;
  cloudScale: number;
  targetOpacity: number;
  enterDelay: number;
  driftRange: number;
  driftDuration: number;
  bobDuration: number;
}
function AnimatedCloud({
  fromRight,
  targetX,
  topY,
  cloudScale,
  targetOpacity,
  enterDelay,
  driftRange,
  driftDuration,
  bobDuration,
}: CloudProps) {
  const startX = fromRight ? width + 100 : -160;
  const tx = useSharedValue(startX);
  const ty = useSharedValue(0);
  const op = useSharedValue(0);
  const driftTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    tx.value = withDelay(
      enterDelay,
      withTiming(targetX, { duration: 1100, easing: Easing.out(Easing.ease) }),
    );
    op.value = withDelay(
      enterDelay,
      withTiming(targetOpacity, { duration: 900 }),
    );

    driftTimer.current = setTimeout(() => {
      tx.value = withRepeat(
        withSequence(
          withTiming(targetX + driftRange, {
            duration: driftDuration,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(targetX - Math.round(driftRange * 0.55), {
            duration: driftDuration,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        -1,
        true,
      );
      ty.value = withRepeat(
        withSequence(
          withTiming(-7, {
            duration: bobDuration,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(7, {
            duration: bobDuration,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        -1,
        true,
      );
    }, enterDelay + 1200);

    return () => clearTimeout(driftTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    position: 'absolute',
    top: topY,
    left: 0,
    opacity: op.value,
    transform: [
      { translateX: tx.value },
      { translateY: ty.value },
      { scale: cloudScale },
    ],
  }));

  return (
    <Animated.View style={animStyle} pointerEvents="none">
      <CloudShape />
    </Animated.View>
  );
}

// ── Clouds overlay ─────────────────────────────────────────────────────────────
function CloudsOverlay() {
  return (
    <View style={styles.cloudsLayer} pointerEvents="none">
      <AnimatedCloud
        fromRight={false}
        targetX={width * 0.04}
        topY={68}
        cloudScale={1.05}
        targetOpacity={0.75}
        enterDelay={0}
        driftRange={40}
        driftDuration={13000}
        bobDuration={5500}
      />
      <AnimatedCloud
        fromRight={true}
        targetX={width * 0.5}
        topY={128}
        cloudScale={0.72}
        targetOpacity={0.6}
        enterDelay={320}
        driftRange={28}
        driftDuration={17500}
        bobDuration={7000}
      />
      <AnimatedCloud
        fromRight={false}
        targetX={width * 0.34}
        topY={36}
        cloudScale={0.55}
        targetOpacity={0.5}
        enterDelay={640}
        driftRange={22}
        driftDuration={22000}
        bobDuration={8200}
      />
    </View>
  );
}

// ── Journey loading screen ─────────────────────────────────────────────────────
function JourneyLoadingScreen({
  courseId,
  hasError,
  onRetry,
}: {
  courseId: string;
  hasError?: boolean;
  onRetry?: () => void;
}) {
  const course = COURSES.find(c => c.id === courseId);
  const insets = useSafeAreaInsets();
  const [tipIndex, setTipIndex] = useState(0);

  const iconFloat = useSharedValue(0);
  const iconScale = useSharedValue(1);
  const tick = useSharedValue(0);

  useEffect(() => {
    iconFloat.value = withRepeat(
      withSequence(
        withTiming(-18, { duration: 1300, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 1300, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
    );
    iconScale.value = withRepeat(
      withSequence(
        withTiming(1.09, { duration: 900 }),
        withTiming(1.0, { duration: 900 }),
      ),
      -1,
    );
    tick.value = withRepeat(
      withTiming(3, { duration: 1200, easing: Easing.linear }),
      -1,
      false,
    );

    const interval = setInterval(
      () => setTipIndex(i => (i + 1) % TIPS.length),
      2600,
    );
    return () => clearInterval(interval);
  }, []);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: iconFloat.value }, { scale: iconScale.value }],
  }));
  const d1Style = useAnimatedStyle(() => ({
    opacity: tick.value % 3 < 1 ? 1 : 0.25,
  }));
  const d2Style = useAnimatedStyle(() => {
    const t = tick.value % 3;
    return { opacity: t >= 1 && t < 2 ? 1 : 0.25 };
  });
  const d3Style = useAnimatedStyle(() => {
    const t = tick.value % 3;
    return { opacity: t >= 2 ? 1 : 0.25 };
  });

  return (
    <LinearGradient
      colors={['#0D3B1A', '#1B5E20', '#2E7D32']}
      style={[styles.loadingRoot, { paddingTop: insets.top }]}
    >
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {LOADING_DECOS.map((d, i) => (
        <Text key={i} style={[styles.loadingDeco, d.pos]}>
          {d.emoji}
        </Text>
      ))}

      <View style={styles.loadingCenter}>
        <Animated.View style={[styles.loadingIconRing, iconStyle]}>
          <Text style={styles.loadingIconEmoji}>{course?.icon ?? '📚'}</Text>
        </Animated.View>

        <Text style={styles.loadingTitle}>
          {course?.title ?? 'Your Journey'}
        </Text>
        <Text style={styles.loadingSub}>Preparing your map…</Text>

        <View style={styles.loadingDotsRow}>
          <Animated.View style={[styles.loadingDot, d1Style]} />
          <Animated.View style={[styles.loadingDot, d2Style]} />
          <Animated.View style={[styles.loadingDot, d3Style]} />
        </View>

        <View style={styles.loadingTipCard}>
          <Text style={styles.loadingTipText}>{TIPS[tipIndex]}</Text>
        </View>

        {hasError && onRetry && (
          <TouchableOpacity onPress={onRetry} style={styles.retryBtn}>
            <Text style={styles.retryBtnText}>⟳ Retry</Text>
          </TouchableOpacity>
        )}
      </View>
    </LinearGradient>
  );
}

// ── Main screen ────────────────────────────────────────────────────────────────
export default function JourneyScreen({
  route,
  navigation,
}: RootStackProps<'Journey'>) {
  const { courseId } = route.params;
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  const [course, setCourse] = useState<Course | null>(null);
  const [userState, setUserState] = useState<UserState | null>(null);
  const [energy, setEnergy] = useState({ current: 5, max: 5, resetsAt: 0 });
  const [countdown, setCountdown] = useState('');
  const [loadError, setLoadError] = useState(false);
  const [scrollLayoutReady, setScrollLayoutReady] = useState(false);
  const isFirstLoad = useRef(true);
  const isLoaded = useRef(false);

  const load = useCallback(async () => {
    const minWait = isFirstLoad.current
      ? new Promise<void>(resolve => setTimeout(resolve, 1500))
      : Promise.resolve();
    isFirstLoad.current = false;
    try {
      const [c, u, e] = await Promise.all([
        services.progress.getCourse(courseId),
        services.progress.getUserState(),
        services.progress.getEnergy(),
        minWait,
      ]);
      setCourse(c);
      setUserState(u);
      setEnergy(e);
      isLoaded.current = true;
      setLoadError(false);
    } catch (_) {
      setLoadError(true);
    }
  }, [courseId]);

  useEffect(() => {
    load();
  }, [load]);

  useFocusEffect(
    useCallback(() => {
      if (!isLoaded.current) return;
      services.progress.getUserState().then(u => {
        if (u) setUserState(u);
      });
      services.progress.getEnergy().then(e => setEnergy(e));
    }, []),
  );

  useEffect(() => {
    if (energy.current >= energy.max) {
      setCountdown('');
      return;
    }
    const tick = () => {
      const diff = energy.resetsAt - Date.now();
      if (diff <= 0) {
        load();
        return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      setCountdown(`${h}h ${m}m`);
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, [energy, load]);

  const scrollToCurrentStep = useCallback(() => {
    if (!course || !userState) return;
    const completedIndex = userState.progress[courseId] ?? -1;
    const currentIndex = Math.min(completedIndex + 1, course.steps.length - 1);
    const reversedIndex = course.steps.length - 1 - currentIndex;
    const nodeTop = SCROLL_TOP_PAD + reversedIndex * STEP_GAP;
    const targetY = Math.max(0, nodeTop + NODE_SIZE / 2 - screenHeight / 2);
    scrollRef.current?.scrollTo({ y: targetY, animated: false });
  }, [course, userState, courseId]);

  useEffect(() => {
    if (!scrollLayoutReady) return;
    scrollToCurrentStep();
  }, [scrollLayoutReady, scrollToCurrentStep]);

  const handleStepPress = useCallback(
    async (stepIndex: number) => {
      if (!userState || !course) return;
      const completedIndex = userState.progress[courseId] ?? -1;
      if (stepIndex > completedIndex + 1) {
        Alert.alert('Locked 🔒', 'Complete the previous step first!');
        return;
      }
      if (stepIndex <= completedIndex) {
        Alert.alert('Already done ✅', 'You already completed this step.');
        return;
      }
      if (energy.current <= 0) {
        Alert.alert(
          'No Energy ⚡',
          `You've used all energy today.\nResets in ${countdown}`,
        );
        return;
      }
      navigation.navigate('Learn', { courseId, stepIndex });
    },
    [userState, course, courseId, energy, countdown, navigation],
  );

  if (!course || !userState) {
    return (
      <JourneyLoadingScreen
        courseId={courseId}
        hasError={loadError}
        onRetry={load}
      />
    );
  }

  const completedIndex = userState.progress[courseId] ?? -1;
  const progress = Math.round(
    ((completedIndex + 1) / course.steps.length) * 100,
  );
  const reversedSteps = [...course.steps].reverse();
  const totalHeight =
    SCROLL_TOP_PAD + reversedSteps.length * STEP_GAP + SCROLL_BOTTOM_PAD;
  const positions = reversedSteps.map((_, ri) => ({
    x: xOf(ri),
    y: SCROLL_TOP_PAD + ri * STEP_GAP,
  }));

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <LinearGradient
        colors={['#1A3A0A', '#2D6A1F', '#3E8C30', '#4CAF50', '#66BB6A']}
        locations={[0, 0.2, 0.45, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={{ height: totalHeight }}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onLayout={() => setScrollLayoutReady(true)}
      >
        <TerrainSvg height={totalHeight} />
        <StepPath positions={positions} />

        {DECO.map((d, i) => (
          <Text
            key={i}
            style={{
              position: 'absolute',
              left: d.dx * width,
              top: d.dy * totalHeight,
              fontSize: 26,
              opacity: 0.85,
            }}
          >
            {d.emoji}
          </Text>
        ))}

        {reversedSteps.map((step, ri) => {
          const stepIndex = course.steps.length - 1 - ri;
          const isCompleted = stepIndex <= completedIndex;
          const isCurrent = stepIndex === completedIndex + 1;
          const isLocked = stepIndex > completedIndex + 1;
          const pos = positions[ri];
          return (
            <View
              key={step.id}
              style={{ position: 'absolute', left: pos.x, top: pos.y }}
            >
              <StepNodeView
                index={stepIndex}
                title={step.title}
                isCompleted={isCompleted}
                isCurrent={isCurrent}
                isLocked={isLocked}
                onPress={() => handleStepPress(stepIndex)}
              />
            </View>
          );
        })}
      </ScrollView>

      <CloudsOverlay />

      {/* Floating HUD */}
      <View
        style={[styles.hudOverlay, { top: insets.top + 6 }]}
        pointerEvents="box-none"
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <GlassCard style={styles.hudCardFlex}>
          <Text style={styles.hudLabel}>⚡ Energy</Text>
          <Text style={styles.hudValue}>
            {energy.current}/{energy.max}
          </Text>
          <View style={styles.energyDots}>
            {Array.from({ length: energy.max }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.energyDot,
                  {
                    backgroundColor:
                      i < energy.current
                        ? colors.energyAmber
                        : 'rgba(255,255,255,0.25)',
                  },
                ]}
              />
            ))}
          </View>
          {countdown ? (
            <Text style={styles.hudSub}>Resets in {countdown}</Text>
          ) : null}
        </GlassCard>

        <GlassCard style={styles.hudCardFlex}>
          <Text style={styles.hudLabel}>📊 Progress</Text>
          <Text style={styles.hudValue}>{progress}%</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.hudSub}>
            {completedIndex + 1}/{course.steps.length} steps
          </Text>
        </GlassCard>
      </View>

      {/* Floating avatar bubble */}
      <View
        style={[styles.avatarOverlay, { bottom: insets.bottom + 16 }]}
        pointerEvents="none"
      >
        <Text style={styles.avatarEmoji}>{DEFAULT_AVATAR}</Text>
        <GlassCard style={styles.bubbleCard}>
          <Text style={styles.bubbleText}>
            Keep going, {course.language} master is waiting for you! 🚀
          </Text>
        </GlassCard>
      </View>
    </View>
  );
}
