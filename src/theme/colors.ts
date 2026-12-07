export const lightColors = {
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
};

export type ThemeColors = {
  [K in keyof typeof lightColors]: string;
};

export const darkColors: ThemeColors = {
  background: '#0F1226',
  surface: '#181D38',
  surfaceMuted: '#22284B',
  primary: '#7D73E6',
  primaryPressed: '#675CD4',
  primaryLight: '#282B54',
  textPrimary: '#F3F4FA',
  textSecondary: '#B3B9D1',
  textMuted: '#8890AE',
  border: '#2B3157',
  danger: '#F06A74',
  dangerLight: '#3B1E28',
  success: '#34B885',
  white: '#FFFFFF',
};

export const colors: ThemeColors = lightColors;
