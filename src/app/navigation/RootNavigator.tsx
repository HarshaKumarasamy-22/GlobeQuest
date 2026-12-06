import React, { useEffect } from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';

import { LoadingState } from '../../components';
import { restoreAuthSession } from '../../features/auth/authSlice';
import { clearCompare } from '../../features/compare/compareSlice';
import {
  clearFavouritesState,
  loadFavourites,
} from '../../features/favourites/favouritesSlice';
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
  const { isAuthenticated, isRestoringSession, user } = useAppSelector(
    state => state.auth,
  );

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
