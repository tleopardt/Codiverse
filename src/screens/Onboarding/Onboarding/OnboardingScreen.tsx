import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackProps } from '@/navigation/types';
import styles from './OnboardingScreen.styles';
import { SLIDES, BG_COLORS, DARK_COLORS, INPUT_RANGE } from '../screen.config';

const { width } = Dimensions.get('window');

export default function OnboardingScreen({
  navigation,
}: RootStackProps<'Onboarding'>) {
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const bgColor = scrollX.interpolate({
    inputRange: INPUT_RANGE,
    outputRange: BG_COLORS,
    extrapolate: 'clamp',
  });
  const btnColor = scrollX.interpolate({
    inputRange: INPUT_RANGE,
    outputRange: BG_COLORS,
    extrapolate: 'clamp',
  });
  const btnBorder = scrollX.interpolate({
    inputRange: INPUT_RANGE,
    outputRange: DARK_COLORS,
    extrapolate: 'clamp',
  });

  const goNext = () => {
    if (index < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (index + 1) * width, animated: true });
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <Animated.View
      style={[
        styles.root,
        { backgroundColor: bgColor, paddingTop: insets.top },
      ]}
    >
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <TouchableOpacity
        style={styles.skipBtn}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <Animated.ScrollView
        ref={scrollRef as any}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false },
        )}
        onMomentumScrollEnd={e =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
        }
      >
        {SLIDES.map((slide, i) => (
          <View key={i} style={[styles.slide, { width }]}>
            <View style={[styles.tag, { backgroundColor: slide.tagBg }]}>
              <Text style={styles.tagText}>{slide.tag}</Text>
            </View>

            <View style={styles.iconWrap}>
              <Text style={styles.icon}>{slide.icon}</Text>
              <View style={styles.iconRing} />
            </View>

            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.body}>{slide.body}</Text>
          </View>
        ))}
      </Animated.ScrollView>

      <View style={[styles.dock, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.dotsRow}>
          {SLIDES.map((_, i) => {
            const dotWidth = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [8, 28, 8],
              extrapolate: 'clamp',
            });
            const dotColor = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: ['#D1D5DB', BG_COLORS[i], '#D1D5DB'],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={i}
                style={[
                  styles.dot,
                  { width: dotWidth, backgroundColor: dotColor },
                ]}
              />
            );
          })}
        </View>

        <Text style={styles.counter}>
          {index + 1} / {SLIDES.length}
        </Text>

        <Animated.View
          style={[
            styles.btn,
            { backgroundColor: btnColor, borderBottomColor: btnBorder },
          ]}
        >
          <TouchableOpacity
            style={styles.btnInner}
            onPress={goNext}
            activeOpacity={0.88}
          >
            <Text style={styles.btnText}>
              {index < SLIDES.length - 1 ? 'Continue  →' : "Let's Start! 🚀"}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Animated.View>
  );
}
