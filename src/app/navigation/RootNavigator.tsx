import React, { useEffect } from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';

import { LoadingState } from '../../components';
import { restoreAuthSession } from '../../features/auth/authSlice';
import { colors } from '../../theme';
import { useAppDispatch, useAppSelector } from '../hooks';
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
  const dispatch = useAppDispatch();
  const { isAuthenticated, isRestoringSession } = useAppSelector(
    state => state.auth,
  );

  useEffect(() => {
    dispatch(restoreAuthSession());
  }, [dispatch]);

  if (isRestoringSession) {
    return <LoadingState message="Restoring your session..." />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
