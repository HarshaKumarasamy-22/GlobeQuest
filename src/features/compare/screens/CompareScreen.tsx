import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '../../../components';
import { colors, spacing, typography } from '../../../theme';

export function CompareScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={typography.screenTitle}>Compare</Text>
        <Text style={typography.meta}>Side-by-side country overview</Text>
      </View>
      <EmptyState
        iconName="columns"
        title="Select Up to Two Countries"
        message="Two-country comparison will be added in Milestone 5."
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
