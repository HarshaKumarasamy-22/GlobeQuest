import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Feather, { FeatherIconName } from '@react-native-vector-icons/feather';
import { SafeAreaView } from 'react-native-safe-area-context';

import type {
  ExploreStackParamList,
  FavouritesStackParamList,
} from '../../../app/navigation/routeTypes';
import { ErrorState, LoadingState } from '../../../components';
import { colors, radius, spacing, typography } from '../../../theme';
import { useGetCountryByCodeQuery } from '../api/countriesApi';
import {
  getCapitalLabel,
  getCurrenciesLabel,
  getLanguagesLabel,
  getPopulationLabel,
  getRegionLabel,
  getSubregionLabel,
  getTimezonesLabel,
} from '../utils/countryMappers';

type Props =
  | NativeStackScreenProps<ExploreStackParamList, 'CountryDetails'>
  | NativeStackScreenProps<FavouritesStackParamList, 'CountryDetails'>;

type InfoRowProps = {
  icon: FeatherIconName;
  label: string;
  value: string;
};

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Feather name={icon} size={18} color={colors.primary} />
      </View>
      <View style={styles.infoText}>
        <Text style={typography.helper}>{label}</Text>
        <Text style={typography.body}>{value}</Text>
      </View>
    </View>
  );
}

export function CountryDetailsScreen({ route }: Props) {
  // Only the cca3 code is passed through navigation; data is fetched by id.
  const { countryCode } = route.params;
  const {
    data: country,
    isLoading,
    isError,
    refetch,
  } = useGetCountryByCodeQuery(countryCode);

  if (isLoading) {
    return <LoadingState message="Loading country details..." />;
  }

  if (isError || !country) {
    return (
      <ErrorState
        title="Country Unavailable"
        message={`We couldn't load details for "${countryCode}". Check your connection and try again.`}
        onRetry={() => {
          refetch();
        }}
      />
    );
  }

  const flagUri = country.flags?.png;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          {flagUri ? (
            <Image
              source={{ uri: flagUri }}
              style={styles.flag}
              resizeMode="cover"
              accessibilityLabel={
                country.flags?.alt || `${country.name.common} flag`
              }
            />
          ) : (
            <View style={[styles.flag, styles.flagFallback]}>
              <Feather name="flag" size={36} color={colors.primary} />
            </View>
          )}
          <Text style={[typography.screenTitle, styles.centerText]}>
            {country.name.common}
          </Text>
          <Text style={[typography.meta, styles.centerText]}>
            {country.name.official}
          </Text>
          <View style={styles.codePill}>
            <Text style={styles.codePillText}>{country.cca3}</Text>
          </View>
        </View>

        {/* Favourite & Compare actions are added in Milestone 5. */}

        <View style={styles.infoCard}>
          <Text style={[typography.sectionTitle, styles.sectionTitle]}>
            Overview
          </Text>
          <InfoRow
            icon="map-pin"
            label="Capital"
            value={getCapitalLabel(country)}
          />
          <InfoRow
            icon="globe"
            label="Region"
            value={getRegionLabel(country)}
          />
          <InfoRow
            icon="map"
            label="Subregion"
            value={getSubregionLabel(country)}
          />
          <InfoRow
            icon="users"
            label="Population"
            value={getPopulationLabel(country)}
          />
        </View>

        <View style={styles.infoCard}>
          <Text style={[typography.sectionTitle, styles.sectionTitle]}>
            Travel Essentials
          </Text>
          <InfoRow
            icon="dollar-sign"
            label="Currencies"
            value={getCurrenciesLabel(country)}
          />
          <InfoRow
            icon="message-circle"
            label="Languages"
            value={getLanguagesLabel(country)}
          />
          <InfoRow
            icon="clock"
            label="Timezones"
            value={getTimezonesLabel(country)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  flag: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    marginBottom: spacing.md,
  },
  flagFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerText: {
    textAlign: 'center',
  },
  codePill: {
    marginTop: spacing.sm,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  codePillText: {
    ...typography.meta,
    color: colors.primary,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
    gap: 2,
  },
});
