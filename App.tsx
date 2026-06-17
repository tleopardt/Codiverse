import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import RootNavigator from './src/navigation/RootNavigator';
import { installNetworkInterceptor } from './src/devtools/NetworkLogger';
import NetworkDevtools from './src/devtools/NetworkDevtools';
import { NotificationService } from './src/services/NotificationService';

if (__DEV__) installNetworkInterceptor();

const queryClient = new QueryClient();

export default function App() {
  useEffect(() => {
    NotificationService.requestPermission().then(() =>
      NotificationService.scheduleStreakReminder(),
    );
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>
            <StatusBar
              barStyle="dark-content"
              backgroundColor="transparent"
              translucent
            />
            <RootNavigator />
            <NetworkDevtools />
          </NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
