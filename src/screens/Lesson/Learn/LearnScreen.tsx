import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';
import { services } from '@/services/container';
import type { RootStackProps } from '@/navigation/types';
import type { LearnSection } from '@/services/types';
import styles from './LearnScreen.styles';
import { LEARN_SECTIONS } from '../screen.config';

export default function LearnScreen({
  route,
  navigation,
}: RootStackProps<'Learn'>) {
  const { courseId, stepIndex } = route.params;
  const insets = useSafeAreaInsets();
  const [learn, setLearn] = useState<LearnSection | null>(null);
  const [stepTitle, setStepTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    services.progress.getCourse(courseId).then(course => {
      const step = course?.steps[stepIndex];
      setStepTitle(step?.title ?? '');
      setLearn(step?.lesson?.learn ?? null);
      setLoading(false);
    });
  }, [courseId, stepIndex]);

  const goCode = () => navigation.navigate('Lesson', { courseId, stepIndex });

  if (loading) {
    return (
      <View
        style={[
          styles.root,
          {
            paddingTop: insets.top,
            alignItems: 'center',
            justifyContent: 'center',
          },
        ]}
      >
        <StatusBar barStyle="light-content" />
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.editorBg} />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.stepLabel}>Step {stepIndex + 1} · Learn</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeIcon}>📖</Text>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title}>Learn First</Text>
          <Text style={styles.subtitle} numberOfLines={2}>
            {stepTitle}
          </Text>
        </View>

        <View style={styles.divider} />

        {learn ? (
          <View style={styles.sectionCard}>
            {LEARN_SECTIONS.map((s, i) => (
              <View
                key={s.key}
                style={[styles.sectionRow, i > 0 && styles.sectionRowBorder]}
              >
                <View style={styles.sectionIconBox}>
                  <Text style={styles.sectionIcon}>{s.icon}</Text>
                </View>
                <View style={styles.sectionBody}>
                  <Text style={styles.sectionLabel}>{s.label}</Text>
                  <Text style={styles.sectionText}>{learn[s.key]}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipText}>
              No theory for this step — jump straight into the code!
            </Text>
          </View>
        )}

        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <Text style={styles.tipText}>
            Read through this before coding. Understanding the "why" makes it
            stick 10× faster.
          </Text>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[styles.cta, { marginBottom: insets.bottom + 16 }]}
        onPress={goCode}
        activeOpacity={0.88}
      >
        <Text style={styles.ctaText}>Got it — Start Coding! →</Text>
      </TouchableOpacity>
    </View>
  );
}
