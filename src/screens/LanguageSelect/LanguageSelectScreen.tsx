import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors, shadow } from '@/theme';
import { getLangColor } from '@/constants/languages';
import { services } from '@/services/container';
import { useUserStore } from '@/store/useUserStore';
import BackButton from '@/components/BackButton';
import ProgressBar from '@/components/ProgressBar';
import type { Course } from '@/services/types';
import type { RootStackProps } from '@/navigation/types';
import styles from './LanguageSelectScreen.styles';

export default function LanguageSelectScreen({
  navigation,
}: RootStackProps<'LanguageSelect'>) {
  const insets = useSafeAreaInsets();
  const [courses, setCourses] = useState<Course[]>([]);
  const { user, refreshUser } = useUserStore();

  useFocusEffect(
    useCallback(() => {
      refreshUser();
      services.progress.getAllCourses().then(setCourses);
    }, [refreshUser]),
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.pageTitle}>Choose Your Path</Text>
        <Text style={styles.pageSub}>Pick a language to master 🎯</Text>
      </View>

      <FlatList
        data={courses}
        numColumns={2}
        contentContainerStyle={[
          styles.grid,
          { paddingBottom: insets.bottom + 32 },
        ]}
        keyExtractor={c => c.id}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const lang = getLangColor(item.id);
          const completedIndex = user?.progress[item.id] ?? -1;
          const isEnrolled = user?.progress[item.id] !== undefined;
          const progress = Math.round(
            ((completedIndex + 1) / item.steps.length) * 100,
          );
          const isDone = progress >= 100;

          return (
            <TouchableOpacity
              style={[
                styles.card,
                { backgroundColor: lang.bg, borderColor: lang.border },
                shadow.card,
                isEnrolled && styles.cardActive,
              ]}
              onPress={() =>
                navigation.navigate('CourseIntro', { courseId: item.id })
              }
              activeOpacity={0.85}
            >
              {isEnrolled && (
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: isDone ? colors.success : lang.accent },
                  ]}
                >
                  <Text style={styles.statusText}>
                    {isDone ? '✓ Done' : '● Active'}
                  </Text>
                </View>
              )}

              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: lang.accent + '18',
                    borderColor: lang.accent + '30',
                  },
                ]}
              >
                <Text style={styles.icon}>{item.icon}</Text>
              </View>

              <Text style={[styles.name, { color: lang.accent }]}>
                {item.title}
              </Text>
              <Text style={styles.stepsCount}>{item.steps.length} steps</Text>

              <ProgressBar
                progress={progress}
                color={isDone ? colors.success : lang.accent}
                trackColor="rgba(0,0,0,0.08)"
                height={5}
              />

              <Text
                style={[
                  styles.pctLabel,
                  isEnrolled && { color: lang.accent, fontWeight: '700' },
                ]}
              >
                {progress > 0 ? `${progress}%` : 'New'}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
