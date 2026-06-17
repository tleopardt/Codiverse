import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  Main: undefined;
  LanguageSelect: undefined;
  CourseIntro: { courseId: string };
  Journey: { courseId: string };
  Learn: { courseId: string; stepIndex: number };
  Lesson: { courseId: string; stepIndex: number };
  LessonComplete: { courseId: string; stepIndex: number; coinsEarned: number };
  Friends: undefined;
  AvatarCustomizer: undefined;
  EditProfile: undefined;
  ChangePassword: undefined;
  AccountDeletion: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Store: undefined;
  Ranking: undefined;
  Profile: undefined;
};

export type RootStackProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type TabProps<T extends keyof TabParamList> = BottomTabScreenProps<
  TabParamList,
  T
>;
