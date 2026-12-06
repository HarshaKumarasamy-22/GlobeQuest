import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { Country } from '../countries/types/country';
import {
  type FavouriteItem,
  readFavouritesFromStorage,
  writeFavouritesToStorage,
} from './favouritesStorage';

export type { FavouriteItem } from './favouritesStorage';

type FavouritesState = {
  items: FavouriteItem[];
  isLoaded: boolean;
};

const initialState: FavouritesState = {
  items: [],
  isLoaded: false,
};

function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

export const loadFavourites = createAsyncThunk<
  FavouriteItem[],
  string | undefined
>('favourites/load', async username => {
  return readFavouritesFromStorage(username);
});

export const toggleFavouriteAndPersist = createAsyncThunk<
  FavouriteItem[],
  { country: Country; username?: string | null }
>('favourites/togglePersist', async ({ country, username }, { getState }) => {
  const state = getState() as { favourites: FavouritesState };
  const code = normalizeCode(country.cca3);
  const exists = state.favourites.items.some(
    item => item.countryCode === code,
  );

  const nextItems = exists
    ? state.favourites.items.filter(item => item.countryCode !== code)
    : [
        {
          countryCode: code,
          savedAt: new Date().toISOString(),
          country: { ...country, cca3: code },
        },
        ...state.favourites.items,
      ];

  await writeFavouritesToStorage(nextItems, username);
  return nextItems;
});

export const removeFavouriteAndPersist = createAsyncThunk<
  FavouriteItem[],
  { countryCode: string; username?: string | null }
>(
  'favourites/removePersist',
  async ({ countryCode, username }, { getState }) => {
    const state = getState() as { favourites: FavouritesState };
    const code = normalizeCode(countryCode);
    const nextItems = state.favourites.items.filter(
      item => item.countryCode !== code,
    );
    await writeFavouritesToStorage(nextItems, username);
    return nextItems;
  },
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<Country>) {
      const code = normalizeCode(action.payload.cca3);
      if (!code || state.items.some(item => item.countryCode === code)) {
        return;
      }
      state.items.unshift({
        countryCode: code,
        savedAt: new Date().toISOString(),
        country: { ...action.payload, cca3: code },
      });
    },
    removeFavourite(state, action: PayloadAction<string>) {
      const code = normalizeCode(action.payload);
      state.items = state.items.filter(item => item.countryCode !== code);
    },
    toggleFavourite(state, action: PayloadAction<Country>) {
      const code = normalizeCode(action.payload.cca3);
      if (!code) {
        return;
      }
      const index = state.items.findIndex(item => item.countryCode === code);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.unshift({
          countryCode: code,
          savedAt: new Date().toISOString(),
          country: { ...action.payload, cca3: code },
        });
      }
    },
    clearFavouritesState(state) {
      state.items = [];
      state.isLoaded = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFavourites.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoaded = true;
      })
      .addCase(loadFavourites.rejected, state => {
        state.isLoaded = true;
      })
      .addCase(toggleFavouriteAndPersist.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(removeFavouriteAndPersist.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const {
  addFavourite,
  removeFavourite,
  toggleFavourite,
  clearFavouritesState,
} = favouritesSlice.actions;

export default favouritesSlice.reducer;
