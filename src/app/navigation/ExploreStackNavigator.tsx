import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CountryDetailsScreen } from '../../features/countries/screens/CountryDetailsScreen';
import { ExploreScreen } from '../../features/countries/screens/ExploreScreen';
import { useTheme } from '../../theme';
import type { ExploreStackParamList } from './routeTypes';

const Stack = createNativeStackNavigator<ExploreStackParamList>();

export function ExploreStackNavigator() {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="ExploreList"
        component={ExploreScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CountryDetails"
        component={CountryDetailsScreen}
        options={{ title: 'Country Details' }}
      />
    </Stack.Navigator>
  );
}
