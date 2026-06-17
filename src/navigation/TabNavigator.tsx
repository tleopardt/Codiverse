import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import type { TabParamList } from '@/navigation/types';
import { colors } from '@/theme';

import DashboardScreen from '@/screens/Dashboard/DashboardScreen';
import StoreScreen from '@/screens/Store/StoreScreen';
import RankingScreen from '@/screens/Ranking/RankingScreen';
import ProfileScreen from '@/screens/Profile/Profile/ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const TABS = [
  { name: 'Dashboard' as const, label: 'Home', icon: '🏠' },
  { name: 'Store' as const, label: 'Store', icon: '🛍️' },
  { name: 'Ranking' as const, label: 'Rank', icon: '🏆' },
  { name: 'Profile' as const, label: 'Me', icon: '👤' },
];

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const tab = TABS.find(t => t.name === route.name);
        return {
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>
              {tab?.icon}
            </Text>
          ),
          tabBarLabel: tab?.label ?? route.name,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            borderTopWidth: 2,
            borderTopColor: colors.border,
            backgroundColor: '#FFFFFF',
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 12,
            height: 72,
            paddingBottom: 12,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        };
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Store" component={StoreScreen} />
      <Tab.Screen name="Ranking" component={RankingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
