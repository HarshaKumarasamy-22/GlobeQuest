import React, { useMemo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Feather from '@react-native-vector-icons/feather';

import {
  minTouchTarget,
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../../../theme';
import type { Country } from '../types/country';
import {
  getCapitalLabel,
  getPopulationLabel,
  getRegionLabel,
} from '../utils/countryMappers';

type CountryCardProps = {
  country: Country;
  onPress: (countryCode: string) => void;
  isFavourite?: boolean;
  onToggleFavourite?: (country: Country) => void;
};

function CountryCardComponent({
  country,
  onPress,
  isFavourite = false,
  onToggleFavourite,
}: CountryCardProps) {
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );

  const flagUri = country.flags?.png;
  const regionLabel = getRegionLabel(country);
  const capitalLabel = getCapitalLabel(country);
  const populationLabel = getPopulationLabel(country);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View details for ${country.name.common}`}
      onPress={() => onPress(country.cca3)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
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
        <View style={styles.flagFallback}>
          <Feather name="flag" size={22} color={colors.primary} />
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={[typography.cardTitle, styles.title]} numberOfLines={1}>
            {country.name.common}
          </Text>
          <View style={styles.regionPill}>
            <Text style={styles.regionPillText}>{regionLabel}</Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <Feather name="map-pin" size={13} color={colors.textSecondary} />
          <Text style={styles.metaText} numberOfLines={1}>
            {capitalLabel}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <Feather name="users" size={13} color={colors.textMuted} />
          <Text style={styles.helperText} numberOfLines={1}>
            Pop. {populationLabel}
          </Text>
        </View>
      </View>

      {onToggleFavourite ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isFavourite
              ? `Remove ${country.name.common} from favourites`
              : `Add ${country.name.common} to favourites`
          }
          accessibilityState={{ selected: isFavourite }}
          hitSlop={4}
          onPress={event => {
            event.stopPropagation();
            onToggleFavourite(country);
          }}
          style={[
            styles.favouriteButton,
            isFavourite && styles.favouriteButtonActive,
          ]}
        >
          <Feather
            name="heart"
            size={18}
            color={isFavourite ? colors.danger : colors.textMuted}
          />
        </Pressable>
      ) : (
        <View style={styles.chevronContainer}>
          <Feather name="chevron-right" size={20} color={colors.textMuted} />
        </View>
      )}
    </Pressable>
  );
}

export const CountryCard = React.memo(CountryCardComponent);

function createStyles(colors: ThemeColors, typography: ThemeTypography) {
  return StyleSheet.create({
    card: {
      minHeight: minTouchTarget * 1.8,
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginBottom: spacing.md,
    },
    cardPressed: {
      backgroundColor: colors.surfaceMuted,
    },
    flag: {
      width: 76,
      height: 54,
      borderRadius: radius.md,
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border,
    },
    flagFallback: {
      width: 76,
      height: 54,
      borderRadius: radius.md,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      flex: 1,
      gap: spacing.xs,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    title: {
      flex: 1,
    },
    regionPill: {
      backgroundColor: colors.primaryLight,
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radius.pill,
    },
    regionPillText: {
      ...typography.helper,
      color: colors.primary,
      fontWeight: '600',
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    metaText: {
      ...typography.meta,
      flex: 1,
    },
    helperText: {
      ...typography.helper,
      flex: 1,
    },
    favouriteButton: {
      width: minTouchTarget,
      height: minTouchTarget,
      borderRadius: radius.pill,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    favouriteButtonActive: {
      backgroundColor: colors.dangerLight,
    },
    chevronContainer: {
      width: 24,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}
