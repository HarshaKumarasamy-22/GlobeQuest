import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Country } from '../countries/types/country';

const FAVOURITES_KEY_PREFIX = '@globequest/favourites:';

export type FavouriteItem = {
  countryCode: string;
  savedAt: string;
  country: Country;
};

function getStorageKey(username?: string | null): string {
  const normalized = username?.trim().toLowerCase() || 'default';
  return `${FAVOURITES_KEY_PREFIX}${normalized}`;
}

export async function readFavouritesFromStorage(
  username?: string | null,
): Promise<FavouriteItem[]> {
  try {
    const raw = await AsyncStorage.getItem(getStorageKey(username));
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is FavouriteItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.countryCode === 'string' &&
        typeof item.savedAt === 'string' &&
        typeof item.country === 'object' &&
        item.country !== null,
    );
  } catch {
    return [];
  }
}

export async function writeFavouritesToStorage(
  items: FavouriteItem[],
  username?: string | null,
): Promise<void> {
  await AsyncStorage.setItem(getStorageKey(username), JSON.stringify(items));
}
