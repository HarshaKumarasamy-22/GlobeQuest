import { StyleSheet } from 'react-native';

import { lightColors, type ThemeColors } from './colors';

export function createTypography(palette: ThemeColors) {
  return StyleSheet.create({
    screenTitle: {
      fontSize: 26,
      fontWeight: '700',
      lineHeight: 32,
      color: palette.textPrimary,
      letterSpacing: -0.3,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      lineHeight: 24,
      color: palette.textPrimary,
    },
    cardTitle: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 22,
      color: palette.textPrimary,
    },
    body: {
      fontSize: 15,
      fontWeight: '400',
      lineHeight: 22,
      color: palette.textPrimary,
    },
    meta: {
      fontSize: 13,
      fontWeight: '500',
      lineHeight: 18,
      color: palette.textSecondary,
    },
    helper: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 16,
      color: palette.textMuted,
    },
    button: {
      fontSize: 15,
      fontWeight: '600',
      lineHeight: 20,
    },
  });
}

export type ThemeTypography = ReturnType<typeof createTypography>;
export const typography = createTypography(lightColors);
