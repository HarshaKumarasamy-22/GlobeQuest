import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Feather from '@react-native-vector-icons/feather';

import {
  radius,
  spacing,
  type ThemeColors,
  type ThemeTypography,
  useTheme,
} from '../theme';
import { AppButton } from './AppButton';

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
};

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retryLabel = 'Try again',
}: ErrorStateProps) {
  const { colors, typography } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, typography),
    [colors, typography],
  );

  return (
    <View style={styles.container}>
      <View style={styles.iconBadge}>
        <Feather name="alert-circle" size={28} color={colors.danger} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <AppButton
          title={retryLabel}
          iconName="refresh-cw"
          onPress={onRetry}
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
      backgroundColor: colors.dangerLight,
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
