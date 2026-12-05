import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import type {
  ExploreStackParamList,
  FavouritesStackParamList,
} from '../../../app/navigation/routeTypes';
import { colors, radius, spacing, typography } from '../../../theme';

type Props =
  | NativeStackScreenProps<ExploreStackParamList, 'CountryDetails'>
  | NativeStackScreenProps<FavouritesStackParamList, 'CountryDetails'>;

export function CountryDetailsScreen({ route }: Props) {
  const { countryCode } = route.params;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.card}>
        <Text style={typography.sectionTitle}>Country Code: {countryCode}</Text>
        <Text style={styles.subtitle}>
          Country details will load directly by cca3 identifier in Milestone 4.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  subtitle: {
    ...typography.meta,
    marginTop: spacing.sm,
  },
});
