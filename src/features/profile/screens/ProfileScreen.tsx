import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppSelector } from '../../../app/hooks';
import { colors, radius, spacing, typography } from '../../../theme';

export function ProfileScreen() {
  const user = useAppSelector(state => state.auth.user);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={typography.screenTitle}>Profile</Text>
      </View>
      <View style={styles.card}>
        <Text style={typography.sectionTitle}>
          {user ? `${user.firstName} ${user.lastName}` : 'Traveller'}
        </Text>
        <Text style={styles.subtitle}>
          {user ? `@${user.username}` : 'Session details appear after login.'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
  },
  header: {
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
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
    marginTop: spacing.xs,
  },
});
