import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import type { BottomSheetDefaultBackdropProps } from '@gorhom/bottom-sheet/lib/typescript/components/bottomSheetBackdrop/types';
import { colors, shadow } from '@/theme';
import { HINT_COST_LABEL } from '@/constants/app';
import type { RootStackProps } from '@/navigation/types';
import type { Course, RunResult } from '@/services/types';
import { services } from '@/services/container';
import styles from './LessonScreen.styles';
import { SNAP_POINTS } from '../screen.config';

export default function LessonScreen({
  route,
  navigation,
}: RootStackProps<'Lesson'>) {
  const { courseId, stepIndex } = route.params;
  const insets = useSafeAreaInsets();
  const [course, setCourse] = useState<Course | null>(null);
  const [code, setCode] = useState('');
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [hint, setHint] = useState('');
  const [showHint, setShowHint] = useState(false);
  const sheetRef = useRef<BottomSheet>(null);
  const hasCompleted = useRef(false);

  useEffect(() => {
    services.progress.getCourse(courseId).then(c => {
      if (!c) return;
      setCourse(c);
      const lesson = c.steps[stepIndex]?.lesson;
      const initCode =
        lesson?.type !== 'free-code'
          ? lesson?.solution ?? ''
          : lesson?.starterCode ?? '';
      setCode(initCode);
    });
  }, [courseId, stepIndex]);

  const openSheet = useCallback(() => {
    sheetRef.current?.snapToIndex(0);
  }, []);
  const closeSheet = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const renderBackdrop = useCallback(
    (props: BottomSheetDefaultBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        onPress={closeSheet}
      />
    ),
    [closeSheet],
  );

  const handleRun = async () => {
    if (!course || running || submitting) return;
    const lesson = course.steps[stepIndex]?.lesson;
    if (!lesson) return;

    setRunning(true);
    setResult(null);
    openSheet();
    try {
      const res = await services.codeRunner.run(lesson.language, code);
      setResult(res);
    } catch (_) {
      setResult({
        stdout: '',
        stderr: 'Unexpected error. Try again.',
        exitCode: -1,
      });
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!course || running || submitting || hasCompleted.current) return;
    const lesson = course.steps[stepIndex]?.lesson;
    if (!lesson) return;

    setSubmitting(true);
    setResult(null);
    openSheet();
    try {
      const res = await services.codeRunner.run(
        lesson.language,
        code,
        lesson.expectedOutput,
      );
      setResult(res);

      if (res.passed) {
        hasCompleted.current = true;
        setTimeout(async () => {
          try {
            const { coinsEarned } = await services.progress.completeStep(
              courseId,
              stepIndex,
            );
            navigation.replace('LessonComplete', {
              courseId,
              stepIndex,
              coinsEarned,
            });
          } catch (e) {
            Alert.alert('Error', 'Could not save progress. Try again.');
            hasCompleted.current = false;
          }
        }, 1200);
      }
    } catch (_) {
      setResult({
        stdout: '',
        stderr: 'Unexpected error. Try again.',
        exitCode: -1,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleHint = async () => {
    const step = course?.steps[stepIndex];
    if (!step) return;
    const res = await services.store.useHint(step.id);
    if (!res.success) {
      Alert.alert(
        'Not enough coins',
        'Hints cost 10 coins. Keep completing steps to earn more!',
      );
      return;
    }
    setHint(res.hint);
    setShowHint(true);
  };

  if (!course) {
    return (
      <View style={styles.center}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  const step = course.steps[stepIndex];
  const lesson = step?.lesson;
  if (!step || !lesson) {
    return (
      <View style={styles.center}>
        <StatusBar barStyle="light-content" />
        <Text style={{ color: '#fff' }}>Step not found.</Text>
      </View>
    );
  }

  const isLoading = running || submitting;

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor="#1E1E2E" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <View style={styles.stepPill}>
          <Text style={styles.stepPillText}>Step {stepIndex + 1}</Text>
        </View>
        <TouchableOpacity onPress={handleHint} style={styles.hintBtn}>
          <Text style={styles.hintBtnText}>{HINT_COST_LABEL}</Text>
        </TouchableOpacity>
      </View>

      {/* Question card */}
      <View style={[styles.questionCard, shadow.card]}>
        <Text style={styles.stepTitle}>{step.title}</Text>
        <Text style={styles.prompt}>{lesson.prompt}</Text>
        {showHint && (
          <View style={styles.hintBox}>
            <Text style={styles.hintBoxLabel}>💡 Hint</Text>
            <Text style={styles.hintText}>{hint}</Text>
          </View>
        )}
      </View>

      {/* Code editor */}
      <View style={styles.editorContainer}>
        <View style={styles.editorHeader}>
          <Text style={styles.editorLang}>{lesson.language}</Text>
          <Text style={styles.editorDot}>●</Text>
        </View>
        <ScrollView
          style={styles.editorScroll}
          keyboardShouldPersistTaps="handled"
        >
          <TextInput
            style={styles.editor}
            value={code}
            onChangeText={setCode}
            multiline
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="off"
            spellCheck={false}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            {...({ smartQuotesType: 'no', smartDashesType: 'no' } as any)}
            keyboardType="ascii-capable"
            placeholder="Write your code here..."
            placeholderTextColor={colors.textMuted}
          />
        </ScrollView>
      </View>

      {/* Action bar */}
      <View style={[styles.actionBar, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity
          style={[styles.runBtn, isLoading && styles.btnDisabled]}
          onPress={handleRun}
          disabled={isLoading}
        >
          {running ? (
            <ActivityIndicator color={colors.primary} size="small" />
          ) : (
            <Text style={styles.runBtnText}>▶ Run</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.submitBtn, isLoading && styles.btnDisabled]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {submitting ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.submitBtnText}>✓ Submit Answer</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Output bottom sheet */}
      <BottomSheet
        ref={sheetRef}
        index={-1}
        snapPoints={SNAP_POINTS}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.sheetBg}
        handleIndicatorStyle={{ backgroundColor: colors.border }}
      >
        <BottomSheetView style={styles.sheetContent}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Output</Text>
            <TouchableOpacity
              onPress={closeSheet}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.sheetClose}>✕</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={colors.primary} />
              <Text style={styles.loadingLabel}>
                {running ? 'Running code…' : 'Checking answer…'}
              </Text>
            </View>
          ) : result ? (
            <>
              {result.passed !== undefined && (
                <Text style={result.passed ? styles.passed : styles.failed}>
                  {result.passed
                    ? '✅ Correct! Great work!'
                    : '❌ Not quite — try again'}
                </Text>
              )}
              {result.stdout ? (
                <ScrollView style={styles.outputBox}>
                  <Text style={styles.outputText}>{result.stdout}</Text>
                </ScrollView>
              ) : null}
              {result.stderr ? (
                <ScrollView style={[styles.outputBox, styles.errorBox]}>
                  <Text style={styles.errorText}>{result.stderr}</Text>
                </ScrollView>
              ) : null}
              {!result.stdout && !result.stderr && (
                <Text style={styles.noOutput}>No output produced.</Text>
              )}
            </>
          ) : (
            <Text style={styles.noOutput}>
              Run your code to see the output here.
            </Text>
          )}
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}
