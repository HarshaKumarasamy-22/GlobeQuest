import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Feather from '@react-native-vector-icons/feather';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { AppButton, EmptyState, LoadingState } from '../../../components';
import {
  minTouchTarget,
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../../../theme';
import { useGetAllCountriesQuery } from '../../countries/api/countriesApi';
import type { Country } from '../../countries/types/country';
import {
  getCapitalLabel,
  getCurrenciesLabel,
  getLanguagesLabel,
  getPopulationLabel,
  getRegionLabel,
  getSubregionLabel,
  getTimezonesLabel,
} from '../../countries/utils/countryMappers';
import {
  clearCompare,
  removeCompareCountry,
  setCompareSlot,
} from '../compareSlice';
import { CountryPickerModal } from '../components/CountryPickerModal';

type ComparisonRow = {
  label: string;
  firstValue: string;
  secondValue: string;
};

export function CompareScreen() {
  const dispatch = useAppDispatch();
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );
  const selectedCodes = useAppSelector(state => state.compare.selectedCodes);
  const { data: countries = [], isLoading } = useGetAllCountriesQuery();
  const [activeSlot, setActiveSlot] = useState<0 | 1 | null>(null);

  const countriesByCode = useMemo(() => {
    const map = new Map<string, Country>();
    for (const country of countries) {
      map.set(country.cca3, country);
    }
    return map;
  }, [countries]);

  const firstCountry = selectedCodes[0]
    ? countriesByCode.get(selectedCodes[0])
    : undefined;
  const secondCountry = selectedCodes[1]
    ? countriesByCode.get(selectedCodes[1])
    : undefined;

  const comparisonRows: ComparisonRow[] = useMemo(() => {
    if (!firstCountry || !secondCountry) {
      return [];
    }
    return [
      {
        label: 'Capital',
        firstValue: getCapitalLabel(firstCountry),
        secondValue: getCapitalLabel(secondCountry),
      },
      {
        label: 'Region',
        firstValue: getRegionLabel(firstCountry),
        secondValue: getRegionLabel(secondCountry),
      },
      {
        label: 'Subregion',
        firstValue: getSubregionLabel(firstCountry),
        secondValue: getSubregionLabel(secondCountry),
      },
      {
        label: 'Population',
        firstValue: getPopulationLabel(firstCountry),
        secondValue: getPopulationLabel(secondCountry),
      },
      {
        label: 'Currencies',
        firstValue: getCurrenciesLabel(firstCountry),
        secondValue: getCurrenciesLabel(secondCountry),
      },
      {
        label: 'Languages',
        firstValue: getLanguagesLabel(firstCountry),
        secondValue: getLanguagesLabel(secondCountry),
      },
      {
        label: 'Timezones',
        firstValue: getTimezonesLabel(firstCountry),
        secondValue: getTimezonesLabel(secondCountry),
      },
    ];
  }, [firstCountry, secondCountry]);

  if (isLoading && countries.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <LoadingState message="Loading countries for comparison..." />
      </SafeAreaView>
    );
  }

  const renderSlotCard = (slotIndex: 0 | 1, country?: Country) => {
    if (!country) {
      return (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Select country ${slotIndex + 1}`}
          onPress={() => setActiveSlot(slotIndex)}
          style={({ pressed }) => [
            styles.slotEmpty,
            pressed && styles.slotPressed,
          ]}
        >
          <View style={styles.slotAddBadge}>
            <Feather name="plus" size={20} color={colors.primary} />
          </View>
          <Text style={typography.cardTitle}>Country {slotIndex + 1}</Text>
          <Text style={typography.helper}>Tap to choose</Text>
        </Pressable>
      );
    }

    return (
      <View style={styles.slotFilled}>
        <View style={styles.slotActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Replace ${country.name.common}`}
            onPress={() => setActiveSlot(slotIndex)}
            style={styles.slotActionButton}
          >
            <Feather name="repeat" size={16} color={colors.primary} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Remove ${country.name.common} from comparison`}
            onPress={() => dispatch(removeCompareCountry(country.cca3))}
            style={styles.slotActionButton}
          >
            <Feather name="x" size={16} color={colors.danger} />
          </Pressable>
        </View>

        {country.flags?.png ? (
          <Image
            source={{ uri: country.flags.png }}
            style={styles.slotFlag}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.slotFlag, styles.slotFlagFallback]}>
            <Feather name="flag" size={20} color={colors.primary} />
          </View>
        )}

        <Text
          style={[typography.cardTitle, styles.slotName]}
          numberOfLines={2}
        >
          {country.name.common}
        </Text>
        <Text style={typography.helper}>{country.cca3}</Text>
      </View>
    );
  };

  const excludedCode =
    activeSlot === 0 ? secondCountry?.cca3 : firstCountry?.cca3;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={typography.screenTitle}>Compare</Text>
            <Text style={typography.meta}>
              Factual side-by-side country overview ({selectedCodes.length}/2
              selected)
            </Text>
          </View>
          {selectedCodes.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear selected countries"
              onPress={() => dispatch(clearCompare())}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.slotsRow}>
          {renderSlotCard(0, firstCountry)}
          {renderSlotCard(1, secondCountry)}
        </View>

        {firstCountry && secondCountry ? (
          <View style={styles.tableCard}>
            <View style={styles.tableHeaderRow}>
              <Text style={styles.tableHeaderName} numberOfLines={1}>
                {firstCountry.name.common}
              </Text>
              <Text style={styles.tableHeaderDivider}>vs</Text>
              <Text
                style={[styles.tableHeaderName, styles.alignRight]}
                numberOfLines={1}
              >
                {secondCountry.name.common}
              </Text>
            </View>

            {comparisonRows.map(row => (
              <View key={row.label} style={styles.tableRow}>
                <Text style={styles.rowLabel}>{row.label}</Text>
                <View style={styles.rowValues}>
                  <Text style={styles.rowValueLeft}>{row.firstValue}</Text>
                  <View style={styles.verticalDivider} />
                  <Text style={styles.rowValueRight}>{row.secondValue}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyWrapper}>
            <EmptyState
              iconName="columns"
              title={
                selectedCodes.length === 1
                  ? 'Select One More Country'
                  : 'Select Two Countries to Compare'
              }
              message="Choose two destinations above or tap Add to Compare on any country details screen to compare key facts side by side."
              actionLabel={
                selectedCodes.length === 0
                  ? 'Choose first country'
                  : 'Choose second country'
              }
              onAction={() =>
                setActiveSlot(selectedCodes.length === 0 ? 0 : 1)
              }
            />
          </View>
        )}

        {firstCountry && secondCountry ? (
          <AppButton
            title="Clear Comparison"
            variant="outline"
            iconName="trash-2"
            onPress={() => dispatch(clearCompare())}
          />
        ) : null}
      </ScrollView>

      <CountryPickerModal
        visible={activeSlot !== null}
        countries={countries}
        excludedCode={excludedCode}
        onSelect={code => {
          if (activeSlot !== null) {
            dispatch(setCompareSlot({ slot: activeSlot, countryCode: code }));
          }
          setActiveSlot(null);
        }}
        onClose={() => setActiveSlot(null)}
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
    content: {
      padding: spacing.lg,
      gap: spacing.lg,
      flexGrow: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    headerText: {
      flex: 1,
    },
    clearButton: {
      minHeight: minTouchTarget,
      paddingHorizontal: spacing.md,
      justifyContent: 'center',
    },
    clearButtonText: {
      ...typography.button,
      color: colors.danger,
    },
    slotsRow: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    slotEmpty: {
      flex: 1,
      minHeight: 152,
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.primary,
      padding: spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
    },
    slotPressed: {
      backgroundColor: colors.surfaceMuted,
    },
    slotAddBadge: {
      width: 44,
      height: 44,
      borderRadius: radius.pill,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.xs,
    },
    slotFilled: {
      flex: 1,
      minHeight: 152,
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.md,
      alignItems: 'center',
      gap: spacing.xs,
    },
    slotActions: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.xs,
    },
    slotActionButton: {
      width: minTouchTarget,
      height: minTouchTarget,
      borderRadius: radius.pill,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    slotFlag: {
      width: 72,
      height: 48,
      borderRadius: radius.sm,
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border,
    },
    slotFlagFallback: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    slotName: {
      textAlign: 'center',
      marginTop: spacing.xs,
    },
    tableCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.lg,
      gap: spacing.md,
    },
    tableHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingBottom: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      gap: spacing.sm,
    },
    tableHeaderName: {
      ...typography.cardTitle,
      color: colors.primary,
      flex: 1,
    },
    alignRight: {
      textAlign: 'right',
    },
    tableHeaderDivider: {
      ...typography.helper,
      fontWeight: '700',
    },
    tableRow: {
      paddingVertical: spacing.xs,
      borderBottomWidth: 1,
      borderBottomColor: colors.surfaceMuted,
      gap: spacing.xs,
    },
    rowLabel: {
      ...typography.helper,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
    rowValues: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.md,
    },
    rowValueLeft: {
      ...typography.body,
      flex: 1,
    },
    rowValueRight: {
      ...typography.body,
      flex: 1,
      textAlign: 'right',
    },
    verticalDivider: {
      width: 1,
      alignSelf: 'stretch',
      backgroundColor: colors.border,
    },
    emptyWrapper: {
      flex: 1,
    },
  });
}
