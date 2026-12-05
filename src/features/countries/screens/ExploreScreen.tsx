import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { ExploreStackParamList } from '../../../app/navigation/routeTypes';
import { EmptyState } from '../../../components';
import { colors, spacing, typography } from '../../../theme';

type Props = NativeStackScreenProps<ExploreStackParamList, 'ExploreList'>;

export function ExploreScreen(_props: Props) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={typography.screenTitle}>Explore Countries</Text>
        <Text style={typography.meta}>Discover destinations worldwide</Text>
      </View>
      <EmptyState
        iconName="compass"
        title="Country Discovery Ready"
        message="REST Countries API, search, filters, and infinite scroll will be added in Milestones 3 & 4."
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
