import type { Country } from '../features/countries/types/country';
import favouritesReducer, {
  addFavourite,
  clearFavouritesState,
  removeFavourite,
  toggleFavourite,
} from '../features/favourites/favouritesSlice';

const makeCountry = (cca3: string, commonName: string): Country => ({
  cca3,
  name: { common: commonName, official: commonName },
  region: 'Asia',
  capital: ['Capital'],
  population: 1000000,
});

describe('favouritesSlice reducer', () => {
  it('adds a country to favourites once', () => {
    const lka = makeCountry('LKA', 'Sri Lanka');
    const state = favouritesReducer(undefined, addFavourite(lka));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].countryCode).toBe('LKA');
    expect(state.items[0].country.name.common).toBe('Sri Lanka');
  });

  it('does not duplicate a country when added more than once', () => {
    const jpn = makeCountry('jpn', 'Japan');
    const first = favouritesReducer(undefined, addFavourite(jpn));
    const second = favouritesReducer(first, addFavourite(jpn));

    expect(second.items).toHaveLength(1);
    expect(second.items[0].countryCode).toBe('JPN');
  });

  it('removes an existing favourite by countryCode', () => {
    const lka = makeCountry('LKA', 'Sri Lanka');
    const jpn = makeCountry('JPN', 'Japan');
    let state = favouritesReducer(undefined, addFavourite(lka));
    state = favouritesReducer(state, addFavourite(jpn));
    state = favouritesReducer(state, removeFavourite('lka'));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].countryCode).toBe('JPN');
  });

  it('toggles a country on and off and clears state on logout', () => {
    const fra = makeCountry('FRA', 'France');
    const added = favouritesReducer(undefined, toggleFavourite(fra));
    expect(added.items).toHaveLength(1);

    const removed = favouritesReducer(added, toggleFavourite(fra));
    expect(removed.items).toHaveLength(0);

    const readded = favouritesReducer(removed, addFavourite(fra));
    const cleared = favouritesReducer(readded, clearFavouritesState());
    expect(cleared.items).toHaveLength(0);
    expect(cleared.isLoaded).toBe(false);
  });
});
