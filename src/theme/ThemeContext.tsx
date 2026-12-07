import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { darkColors, lightColors, type ThemeColors } from './colors';
import {
  readThemeMode,
  type ThemeMode,
  writeThemeMode,
} from './themeStorage';
import { createTypography, type ThemeTypography } from './typography';

type ThemeContextValue = {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  typography: ThemeTypography;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
};

const defaultContext: ThemeContextValue = {
  mode: 'light',
  isDark: false,
  colors: lightColors,
  typography: createTypography(lightColors),
  toggleTheme: () => {},
  setThemeMode: () => {},
};

const ThemeContext = createContext<ThemeContextValue>(defaultContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    let active = true;
    readThemeMode().then(savedMode => {
      if (active) {
        setMode(savedMode);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const setThemeMode = useCallback((nextMode: ThemeMode) => {
    setMode(nextMode);
    writeThemeMode(nextMode).catch(() => {});
  }, []);

  const toggleTheme = useCallback(() => {
    setMode(prev => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      writeThemeMode(next).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(() => {
    const palette = mode === 'dark' ? darkColors : lightColors;
    return {
      mode,
      isDark: mode === 'dark',
      colors: palette,
      typography: createTypography(palette),
      toggleTheme,
      setThemeMode,
    };
  }, [mode, toggleTheme, setThemeMode]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
