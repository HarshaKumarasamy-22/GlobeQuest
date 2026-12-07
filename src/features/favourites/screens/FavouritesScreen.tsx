import React, { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type {
  FavouritesStackParamList,
  MainTabParamList,
} from '../../../app/navigation/routeTypes';
import { EmptyState, LoadingState } from '../../../components';
import { spacing, type ThemeColors, useTheme } from '../../../theme';
import { CountryCard } from '../../countries/components/CountryCard';
import type { Country } from '../../countries/types/country';
import {
  type FavouriteItem,
  removeFavouriteAndPersist,
} from '../favouritesSlice';

type Props = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>,
  BottomTabScreenProps<MainTabParamList>
>;

export function FavouritesScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { colors, typography } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const username = useAppSelector(state => state.auth.user?.username);
  const { items, isLoaded } = useAppSelector(state => state.favourites);

  const handleOpenDetails = useCallback(
    (countryCode: string) => {
      navigation.navigate('CountryDetails', { countryCode });
    },
    [navigation],
  );

  const handleRemove = useCallback(
    (country: Country) => {
      dispatch(
        removeFavouriteAndPersist({
          countryCode: country.cca3,
          username,
        }),
      );
    },
    [dispatch, username],
  );

  const renderItem = useCallback(
    ({ item }: { item: FavouriteItem }) => (
      <CountryCard
        country={item.country}
        onPress={handleOpenDetails}
        isFavourite
        onToggleFavourite={handleRemove}
      />
    ),
    [handleOpenDetails, handleRemove],
  );

  if (!isLoaded) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <LoadingState message="Loading saved countries..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={typography.screenTitle}>Favourites</Text>
        <Text style={typography.meta}>
          {items.length} saved {items.length === 1 ? 'country' : 'countries'}
        </Text>
      </View>

      {items.length === 0 ? (
        <EmptyState
          iconName="heart"
          title="No Saved Countries Yet"
          message="Tap the heart icon on any country in Explore or on its Details page to build your travel shortlist."
          actionLabel="Explore countries"
          onAction={() =>
            navigation.navigate('ExploreTab', { screen: 'ExploreList' })
          }
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.countryCode}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
    },
    listContent: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xs,
      paddingBottom: spacing.xl,
    },
  });
}
