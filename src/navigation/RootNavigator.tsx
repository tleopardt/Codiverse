import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/types';
import { useUserStore } from '@/store/useUserStore';

import SplashScreen from '@/screens/Onboarding/Splash/SplashScreen';
import OnboardingScreen from '@/screens/Onboarding/Onboarding/OnboardingScreen';
import LoginScreen from '@/screens/Auth/Login/LoginScreen';
import RegisterScreen from '@/screens/Auth/Register/RegisterScreen';
import LanguageSelectScreen from '@/screens/LanguageSelect/LanguageSelectScreen';
import CourseIntroScreen from '@/screens/Course/CourseIntroScreen';
import JourneyScreen from '@/screens/Journey/JourneyScreen';
import LearnScreen from '@/screens/Lesson/Learn/LearnScreen';
import LessonScreen from '@/screens/Lesson/Lesson/LessonScreen';
import LessonCompleteScreen from '@/screens/Lesson/LessonComplete/LessonCompleteScreen';
import FriendsScreen from '@/screens/Friends/FriendsScreen';
import AvatarCustomizerScreen from '@/screens/Avatar/AvatarCustomizerScreen';
import EditProfileScreen from '@/screens/Profile/Edit/EditProfileScreen';
import ChangePasswordScreen from '@/screens/Profile/ChangePassword/ChangePasswordScreen';
import AccountDeletionScreen from '@/screens/Profile/AccountDeletion/AccountDeletionScreen';
import TabNavigator from '@/navigation/TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

const SLIDE = { animation: 'slide_from_right' } as const;

export default function RootNavigator() {
  const { session, isLoading, loadUser } = useUserStore();

  useEffect(() => {
    loadUser();
  }, []);

  if (isLoading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {!session ? (
        <>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen
            name="LanguageSelect"
            component={LanguageSelectScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="CourseIntro"
            component={CourseIntroScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="Journey"
            component={JourneyScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="Learn"
            component={LearnScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="Lesson"
            component={LessonScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="LessonComplete"
            component={LessonCompleteScreen}
            options={{ animation: 'fade' }}
          />
          <Stack.Screen
            name="Friends"
            component={FriendsScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="AvatarCustomizer"
            component={AvatarCustomizerScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="ChangePassword"
            component={ChangePasswordScreen}
            options={SLIDE}
          />
          <Stack.Screen
            name="AccountDeletion"
            component={AccountDeletionScreen}
            options={SLIDE}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
