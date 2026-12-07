import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Feather, { FeatherIconName } from '@react-native-vector-icons/feather';

import {
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../theme';
import { AppButton } from './AppButton';

type EmptyStateProps = {
  iconName?: FeatherIconName;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  iconName = 'globe',
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );

  return (
    <View style={styles.container}>
      <View style={styles.iconBadge}>
        <Feather name={iconName} size={28} color={colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <AppButton
          title={actionLabel}
          variant="outline"
          onPress={onAction}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors, typography: ThemeTypography) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xl,
      backgroundColor: colors.background,
    },
    iconBadge: {
      width: 56,
      height: 56,
      borderRadius: radius.pill,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.md,
    },
    title: {
      ...typography.sectionTitle,
      textAlign: 'center',
      marginBottom: spacing.xs,
    },
    message: {
      ...typography.meta,
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
    button: {
      minWidth: 160,
    },
  });
}
