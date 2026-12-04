import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { FavouritesStackParamList } from '../../../app/navigation/routeTypes';
import { EmptyState } from '../../../components';
import { colors, spacing, typography } from '../../../theme';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>;

export function FavouritesScreen(_props: Props) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={typography.screenTitle}>Favourites</Text>
        <Text style={typography.meta}>Your saved travel shortlist</Text>
      </View>
      <EmptyState
        iconName="heart"
        title="No Saved Countries Yet"
        message="Persistent favourites will be added in Milestone 5."
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
});
