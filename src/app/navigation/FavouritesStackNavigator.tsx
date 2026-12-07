import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CountryDetailsScreen } from '../../features/countries/screens/CountryDetailsScreen';
import { FavouritesScreen } from '../../features/favourites/screens/FavouritesScreen';
import { useTheme } from '../../theme';
import type { FavouritesStackParamList } from './routeTypes';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesStackNavigator() {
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
        name="FavouritesList"
        component={FavouritesScreen}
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
