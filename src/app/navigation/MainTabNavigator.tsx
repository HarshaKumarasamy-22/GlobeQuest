import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather, { FeatherIconName } from '@react-native-vector-icons/feather';

import { CompareScreen } from '../../features/compare/screens/CompareScreen';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';
import { minTouchTarget, useTheme } from '../../theme';
import { useAppSelector } from '../hooks';
import { ExploreStackNavigator } from './ExploreStackNavigator';
import { FavouritesStackNavigator } from './FavouritesStackNavigator';
import type { MainTabParamList } from './routeTypes';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, FeatherIconName> = {
  ExploreTab: 'compass',
  FavouritesTab: 'heart',
  CompareTab: 'columns',
  ProfileTab: 'user',
};

function renderTabIcon(
  routeName: keyof MainTabParamList,
  color: string,
  size: number,
) {
  return <Feather name={TAB_ICONS[routeName]} size={size} color={color} />;
}

export function MainTabNavigator() {
  const { colors } = useTheme();
  const favouritesCount = useAppSelector(
    state => state.favourites.items.length,
  );
  const compareCount = useAppSelector(
    state => state.compare.selectedCodes.length,
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          minHeight: minTouchTarget + 12,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarIcon: ({ color, size }) => renderTabIcon(route.name, color, size),
      })}
    >
      <Tab.Screen
        name="ExploreTab"
        component={ExploreStackNavigator}
        options={{ title: 'Explore' }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStackNavigator}
        options={{
          title: 'Favourites',
          tabBarBadge: favouritesCount > 0 ? favouritesCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.primary,
            color: colors.white,
          },
        }}
      />
      <Tab.Screen
        name="CompareTab"
        component={CompareScreen}
        options={{
          title: 'Compare',
          tabBarBadge: compareCount > 0 ? compareCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.primary,
            color: colors.white,
          },
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
