import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather from '@react-native-vector-icons/feather';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type {
  ExploreStackParamList,
  MainTabParamList,
} from '../../../app/navigation/routeTypes';
import { EmptyState, ErrorState, LoadingState } from '../../../components';
import { useInfiniteBatches } from '../../../hooks/useInfiniteBatches';
import {
  minTouchTarget,
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../../../theme';
import { toggleFavouriteAndPersist } from '../../favourites/favouritesSlice';
import { useGetAllCountriesQuery } from '../api/countriesApi';
import { CountryCard } from '../components/CountryCard';
import { CountryFilterSheet } from '../components/CountryFilterSheet';
import { Country, REGION_FILTERS, RegionFilter } from '../types/country';
import {
  filterCountries,
  getAvailableCurrencies,
  getAvailableLanguages,
} from '../utils/countryMappers';

type Props = CompositeScreenProps<
  NativeStackScreenProps<ExploreStackParamList, 'ExploreList'>,
  BottomTabScreenProps<MainTabParamList>
>;

const BATCH_SIZE = 15;
const EMPTY_COUNTRIES: Country[] = [];
const getCountryId = (country: Country) => country.cca3;

export function ExploreScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );
  const user = useAppSelector(state => state.auth.user);
  const favouriteItems = useAppSelector(state => state.favourites.items);
  const greetingName = user?.firstName || user?.username || 'Traveller';

  const favouriteCodeSet = useMemo(
    () => new Set(favouriteItems.map(item => item.countryCode)),
    [favouriteItems],
  );

  const {
    data: countries = EMPTY_COUNTRIES,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetAllCountriesQuery();

  const [query, setQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(null);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const availableLanguages = useMemo(
    () => getAvailableLanguages(countries),
    [countries],
  );
  const availableCurrencies = useMemo(
    () => getAvailableCurrencies(countries),
    [countries],
  );

  const filteredCountries = useMemo(
    () =>
      filterCountries(countries, {
        query,
        region: selectedRegion,
        language: selectedLanguage,
        currency: selectedCurrency,
      }),
    [countries, query, selectedRegion, selectedLanguage, selectedCurrency],
  );

  const {
    items: visibleCountries,
    hasMore,
    isLoadingMore,
    loadMore,
    reset: resetBatches,
  } = useInfiniteBatches({
    source: filteredCountries,
    getId: getCountryId,
    batchSize: BATCH_SIZE,
  });

  const activeExtraFilterCount =
    (selectedLanguage ? 1 : 0) + (selectedCurrency ? 1 : 0);

  const handleOpenDetails = useCallback(
    (countryCode: string) => {
      navigation.navigate('CountryDetails', { countryCode });
    },
    [navigation],
  );

  const handleResetFilters = useCallback(() => {
    setQuery('');
    setSelectedRegion('All');
    setSelectedLanguage(null);
    setSelectedCurrency(null);
  }, []);

  const handleRefresh = useCallback(() => {
    resetBatches();
    refetch();
  }, [refetch, resetBatches]);

  const handleToggleFavourite = useCallback(
    (country: Country) => {
      dispatch(
        toggleFavouriteAndPersist({
          country,
          username: user?.username,
        }),
      );
    },
    [dispatch, user?.username],
  );

  const renderFooter = useCallback(() => {
    if (isLoadingMore) {
      return (
        <View style={styles.footer} accessibilityLiveRegion="polite">
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={styles.footerText}>Loading more countries...</Text>
        </View>
      );
    }
    if (!hasMore && visibleCountries.length > 0) {
      return (
        <View style={styles.footer}>
          <Feather name="check-circle" size={16} color={colors.success} />
          <Text style={styles.footerText}>
            You have reached the end · {visibleCountries.length} countries
          </Text>
        </View>
      );
    }
    return null;
  }, [colors.primary, colors.success, hasMore, isLoadingMore, styles, visibleCountries.length]);

  const renderItem = useCallback(
    ({ item }: { item: Country }) => (
      <CountryCard
        country={item}
        onPress={handleOpenDetails}
        isFavourite={favouriteCodeSet.has(item.cca3)}
        onToggleFavourite={handleToggleFavourite}
      />
    ),
    [favouriteCodeSet, handleOpenDetails, handleToggleFavourite],
  );

  if (isLoading && countries.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <LoadingState message="Discovering countries around the world..." />
      </SafeAreaView>
    );
  }

  if (isError && countries.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ErrorState
          title="Unable to Load Countries"
          message="Could not fetch destinations right now. Check your connection and try again."
          onRetry={handleRefresh}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={typography.meta}>Hello, {greetingName}</Text>
          <Text style={typography.screenTitle}>Explore Countries</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => navigation.navigate('ProfileTab')}
          style={styles.profileShortcut}
        >
          <Feather name="user" size={20} color={colors.primary} />
        </Pressable>
      </View>

      <View style={styles.controlsContainer}>
        <View style={styles.searchRow}>
          <View style={styles.searchInputWrapper}>
            <Feather name="search" size={18} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search country or capital..."
              placeholderTextColor={colors.textMuted}
              returnKeyType="search"
              autoCorrect={false}
              style={styles.searchInput}
            />
            {query.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setQuery('')}
                style={styles.clearSearchButton}
              >
                <Feather name="x" size={18} color={colors.textSecondary} />
              </Pressable>
            ) : null}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Filter by language and currency"
            onPress={() => setIsFilterSheetOpen(true)}
            style={[
              styles.filterButton,
              activeExtraFilterCount > 0 && styles.filterButtonActive,
            ]}
          >
            <Feather
              name="sliders"
              size={18}
              color={activeExtraFilterCount > 0 ? colors.white : colors.primary}
            />
            {activeExtraFilterCount > 0 ? (
              <Text style={styles.filterBadgeText}>
                {activeExtraFilterCount}
              </Text>
            ) : null}
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.regionRow}
        >
          {REGION_FILTERS.map(region => {
            const active = selectedRegion === region;
            return (
              <Pressable
                key={region}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setSelectedRegion(region)}
                style={[styles.regionChip, active && styles.regionChipActive]}
              >
                <Text
                  style={[
                    styles.regionChipText,
                    active && styles.regionChipTextActive,
                  ]}
                >
                  {region}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.resultSummary}>
          Showing {visibleCountries.length} of {filteredCountries.length}{' '}
          {filteredCountries.length === 1 ? 'country' : 'countries'}
          {selectedLanguage ? ` · ${selectedLanguage}` : ''}
          {selectedCurrency ? ` · ${selectedCurrency}` : ''}
        </Text>
      </View>

      {filteredCountries.length === 0 ? (
        <EmptyState
          iconName="search"
          title="No Matching Countries"
          message="Try clearing your search term or switching region, language, or currency filters."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      ) : (
        <FlatList
          data={visibleCountries}
          keyExtractor={getCountryId}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          onEndReached={loadMore}
          onEndReachedThreshold={0.15}
          ListFooterComponent={renderFooter}
          initialNumToRender={BATCH_SIZE}
          windowSize={7}
          refreshControl={
            <RefreshControl
              refreshing={isFetching && !isLoading}
              onRefresh={handleRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
          keyboardShouldPersistTaps="handled"
        />
      )}

      <CountryFilterSheet
        visible={isFilterSheetOpen}
        languages={availableLanguages}
        currencies={availableCurrencies}
        selectedLanguage={selectedLanguage}
        selectedCurrency={selectedCurrency}
        onSelectLanguage={setSelectedLanguage}
        onSelectCurrency={setSelectedCurrency}
        onClearAll={() => {
          setSelectedLanguage(null);
          setSelectedCurrency(null);
        }}
        onClose={() => setIsFilterSheetOpen(false)}
      />
    </SafeAreaView>
  );
}

function createStyles(colors: ThemeColors, typography: ThemeTypography) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    headerText: {
      flex: 1,
    },
    profileShortcut: {
      width: minTouchTarget,
      height: minTouchTarget,
      borderRadius: radius.pill,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    controlsContainer: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.sm,
      gap: spacing.sm,
    },
    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    searchInputWrapper: {
      flex: 1,
      minHeight: minTouchTarget,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      paddingLeft: spacing.md,
      gap: spacing.sm,
    },
    searchInput: {
      ...typography.body,
      flex: 1,
      color: colors.textPrimary,
      paddingVertical: spacing.sm,
      paddingRight: spacing.sm,
    },
    clearSearchButton: {
      width: minTouchTarget,
      height: minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
    filterButton: {
      minWidth: minTouchTarget,
      height: minTouchTarget,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.sm,
      gap: spacing.xs,
    },
    filterButtonActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    filterBadgeText: {
      ...typography.helper,
      color: colors.white,
      fontWeight: '700',
    },
    regionRow: {
      gap: spacing.sm,
      paddingVertical: spacing.xs,
    },
    regionChip: {
      minHeight: minTouchTarget,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.pill,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: 'center',
    },
    regionChipActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    regionChipText: {
      ...typography.meta,
      color: colors.textPrimary,
    },
    regionChipTextActive: {
      color: colors.white,
      fontWeight: '600',
    },
    resultSummary: {
      ...typography.helper,
      color: colors.textSecondary,
    },
    listContent: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xs,
      paddingBottom: spacing.xl,
    },
    footer: {
      minHeight: minTouchTarget,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.md,
    },
    footerText: {
      ...typography.meta,
    },
  });
}
