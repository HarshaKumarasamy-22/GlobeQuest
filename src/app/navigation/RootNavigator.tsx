import React, { useEffect, useMemo } from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';

import { LoadingState } from '../../components';
import { restoreAuthSession } from '../../features/auth/authSlice';
import { clearCompare } from '../../features/compare/compareSlice';
import {
  clearFavouritesState,
  loadFavourites,
} from '../../features/favourites/favouritesSlice';
import { useTheme } from '../../theme';
import { useAppDispatch, useAppSelector } from '../hooks';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';

export function RootNavigator() {
  const dispatch = useAppDispatch();
  const { colors, isDark } = useTheme();
  const { isAuthenticated, isRestoringSession, user } = useAppSelector(
    state => state.auth,
  );

  const navigationTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        background: colors.background,
        card: colors.surface,
        primary: colors.primary,
        text: colors.textPrimary,
        border: colors.border,
      },
    };
  }, [colors, isDark]);

  useEffect(() => {
    dispatch(restoreAuthSession());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated && user?.username) {
      dispatch(loadFavourites(user.username));
    } else if (!isRestoringSession && !isAuthenticated) {
      dispatch(clearFavouritesState());
      dispatch(clearCompare());
    }
  }, [dispatch, isAuthenticated, isRestoringSession, user?.username]);

  if (isRestoringSession) {
    return <LoadingState message="Restoring your session..." />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
