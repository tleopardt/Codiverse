import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { APP_NAME } from '@/constants/app';
import type { RootStackProps } from '@/navigation/types';
import styles, { BADGE_SIZE } from './SplashScreen.styles';

const { height: H } = Dimensions.get('window');

export default function SplashScreen({ navigation }: RootStackProps<'Splash'>) {
  const scale = useRef(new Animated.Value(0.45)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;
  const ring1S = useRef(new Animated.Value(1)).current;
  const ring1O = useRef(new Animated.Value(0.55)).current;
  const ring2S = useRef(new Animated.Value(1)).current;
  const ring2O = useRef(new Animated.Value(0.4)).current;
  const dot1 = useRef(new Animated.Value(0.3)).current;
  const dot2 = useRef(new Animated.Value(0.3)).current;
  const dot3 = useRef(new Animated.Value(0.3)).current;
  const tag1O = useRef(new Animated.Value(0)).current;
  const tag2O = useRef(new Animated.Value(0)).current;
  const tag3O = useRef(new Animated.Value(0)).current;
  const tag4O = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pendingTimers: ReturnType<typeof setTimeout>[] = [];

    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        tension: 48,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 650,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    const tagDelay = 120;
    [tag1O, tag2O, tag3O, tag4O].forEach((t, i) => {
      const tid = setTimeout(
        () =>
          Animated.timing(t, {
            toValue: 1,
            duration: 450,
            useNativeDriver: true,
          }).start(),
        200 + i * tagDelay,
      );
      pendingTimers.push(tid);
    });

    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -15,
          duration: 1700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    const startRing = (
      s: Animated.Value,
      o: Animated.Value,
      startO: number,
      delay: number,
    ) => {
      const tid = setTimeout(() => {
        Animated.loop(
          Animated.sequence([
            Animated.parallel([
              Animated.timing(s, {
                toValue: 2.5,
                duration: 1600,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
              }),
              Animated.timing(o, {
                toValue: 0,
                duration: 1600,
                useNativeDriver: true,
              }),
            ]),
            Animated.parallel([
              Animated.timing(s, {
                toValue: 1,
                duration: 1,
                useNativeDriver: true,
              }),
              Animated.timing(o, {
                toValue: startO,
                duration: 1,
                useNativeDriver: true,
              }),
            ]),
          ]),
        ).start();
      }, delay);
      pendingTimers.push(tid);
    };
    startRing(ring1S, ring1O, 0.55, 0);
    startRing(ring2S, ring2O, 0.4, 780);

    const runDots = () => {
      Animated.sequence([
        Animated.timing(dot1, {
          toValue: 1,
          duration: 210,
          useNativeDriver: true,
        }),
        Animated.timing(dot1, {
          toValue: 0.3,
          duration: 210,
          useNativeDriver: true,
        }),
        Animated.timing(dot2, {
          toValue: 1,
          duration: 210,
          useNativeDriver: true,
        }),
        Animated.timing(dot2, {
          toValue: 0.3,
          duration: 210,
          useNativeDriver: true,
        }),
        Animated.timing(dot3, {
          toValue: 1,
          duration: 210,
          useNativeDriver: true,
        }),
        Animated.timing(dot3, {
          toValue: 0.3,
          duration: 430,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) runDots();
      });
    };
    runDots();

    const navTimer = setTimeout(() => navigation.replace('Onboarding'), 2700);
    pendingTimers.push(navTimer);

    return () => {
      pendingTimers.forEach(clearTimeout);
    };
  }, [
    navigation,
    scale,
    opacity,
    float,
    ring1S,
    ring1O,
    ring2S,
    ring2O,
    dot1,
    dot2,
    dot3,
    tag1O,
    tag2O,
    tag3O,
    tag4O,
  ]);

  return (
    <LinearGradient
      colors={['#1E1870', '#4A43C8', '#6C63FF', '#9B93FF']}
      locations={[0, 0.35, 0.65, 1]}
      style={styles.root}
    >
      <View style={[styles.blob, styles.blobTR]} />
      <View style={[styles.blob, styles.blobBL]} />
      <View style={[styles.blob, styles.blobMid]} />

      <Animated.View
        style={[styles.codeTag, styles.codeTagTL, { opacity: tag1O }]}
      >
        <Text style={styles.codeText}>{'</>'}</Text>
      </Animated.View>
      <Animated.View
        style={[styles.codeTag, styles.codeTagTR, { opacity: tag2O }]}
      >
        <Text style={styles.codeText}>{'{ }'}</Text>
      </Animated.View>
      <Animated.View
        style={[styles.codeTag, styles.codeTagBL, { opacity: tag3O }]}
      >
        <Text style={styles.codeText}>{'( )'}</Text>
      </Animated.View>
      <Animated.View
        style={[styles.codeTag, styles.codeTagBR, { opacity: tag4O }]}
      >
        <Text style={styles.codeText}>{'#py'}</Text>
      </Animated.View>

      <View style={styles.badgeWrap}>
        <Animated.View
          style={[
            styles.ring,
            { transform: [{ scale: ring1S }], opacity: ring1O },
          ]}
        />
        <Animated.View
          style={[
            styles.ring,
            styles.ring2,
            { transform: [{ scale: ring2S }], opacity: ring2O },
          ]}
        />

        <Animated.View
          style={[
            styles.badge,
            { opacity, transform: [{ scale }, { translateY: float }] },
          ]}
        >
          <View style={styles.badgeInnerGlow} />
          <Text style={styles.logoCode}>{'</>'}</Text>
        </Animated.View>
      </View>

      <Animated.View style={[styles.textBlock, { opacity }]}>
        <Text style={styles.title}>{APP_NAME}</Text>
        <Text style={styles.tagline}>Learn to code. Have fun. 🚀</Text>
      </Animated.View>

      <View style={styles.dotsRow}>
        <Animated.View style={[styles.dot, { opacity: dot1 }]} />
        <Animated.View
          style={[styles.dot, styles.dotWide, { opacity: dot2 }]}
        />
        <Animated.View style={[styles.dot, { opacity: dot3 }]} />
      </View>
    </LinearGradient>
  );
}
