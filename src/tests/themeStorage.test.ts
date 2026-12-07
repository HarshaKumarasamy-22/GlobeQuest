import AsyncStorage from '@react-native-async-storage/async-storage';

import { readThemeMode, writeThemeMode } from '../theme/themeStorage';

describe('themeStorage persistence', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('defaults to light mode when no preference is stored', async () => {
    const mode = await readThemeMode();
    expect(mode).toBe('light');
  });

  it('persists and restores dark mode across restarts', async () => {
    await writeThemeMode('dark');
    const mode = await readThemeMode();
    expect(mode).toBe('dark');

    await writeThemeMode('light');
    expect(await readThemeMode()).toBe('light');
  });
});
