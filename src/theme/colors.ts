export const colors = {
  background: '#F8F7FC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1EFFA',
  primary: '#5145B5',
  primaryPressed: '#3F3499',
  primaryLight: '#EAE7FB',
  textPrimary: '#141936',
  textSecondary: '#5B617A',
  textMuted: '#878DA3',
  border: '#E3E1EF',
  danger: '#D64550',
  dangerLight: '#FDECEF',
  success: '#1E8E64',
  white: '#FFFFFF',
} as const;

export type ThemeColors = typeof colors;
