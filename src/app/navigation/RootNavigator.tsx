import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';

import { LoadingState } from '../../components';
import { colors } from '../../theme';
import { useAppSelector } from '../hooks';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    primary: colors.primary,
    text: colors.textPrimary,
    border: colors.border,
  },
};

export function RootNavigator() {
  const { isAuthenticated, isRestoringSession } = useAppSelector(
    state => state.auth,
  );

  if (isRestoringSession) {
    return <LoadingState message="Restoring your session..." />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
