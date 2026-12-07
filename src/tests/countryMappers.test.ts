import {
  deduplicateAndSortCountries,
  filterCountries,
  getCapitalLabel,
  getCurrenciesLabel,
  getLanguagesLabel,
  NOT_AVAILABLE,
} from '../features/countries/utils/countryMappers';
import { normalizeApiCountry } from '../features/countries/utils/countryNormalizer';

describe('countryMappers and normalizer', () => {
  it('normalizes APICountries records and skips entries without alpha3Code', () => {
    const valid = normalizeApiCountry({
      alpha3Code: 'lka',
      name: 'Sri Lanka',
      capital: 'Sri Jayawardenepura Kotte',
      region: 'Asia',
      population: 21919000,
      currencies: [{ code: 'LKR', name: 'Sri Lankan rupee', symbol: 'Rs' }],
      languages: [{ iso639_2: 'tam', name: 'Tamil' }],
    });
    const invalid = normalizeApiCountry({ name: 'Nowhere' });

    expect(invalid).toBeNull();
    expect(valid?.cca3).toBe('LKA');
    expect(valid?.capital).toEqual(['Sri Jayawardenepura Kotte']);
    expect(getCurrenciesLabel(valid!)).toBe('Sri Lankan rupee (Rs)');
    expect(getLanguagesLabel(valid!)).toBe('Tamil');
  });

  it('renders safe fallback values when optional country fields are omitted', () => {
    const minimal = normalizeApiCountry({
      alpha3Code: 'ATA',
      name: 'Antarctica',
      region: 'Polar',
    });

    expect(minimal).not.toBeNull();
    expect(getCapitalLabel(minimal!)).toBe(NOT_AVAILABLE);
    expect(getCurrenciesLabel(minimal!)).toBe(NOT_AVAILABLE);
    expect(getLanguagesLabel(minimal!)).toBe(NOT_AVAILABLE);
  });

  it('deduplicates by cca3, sorts alphabetically, and filters by region/query/language', () => {
    const lka = normalizeApiCountry({
      alpha3Code: 'LKA',
      name: 'Sri Lanka',
      region: 'Asia',
      languages: [{ name: 'Tamil' }],
    })!;
    const fra = normalizeApiCountry({
      alpha3Code: 'FRA',
      name: 'France',
      region: 'Europe',
      languages: [{ name: 'French' }],
    })!;
    const duplicateFra = normalizeApiCountry({
      alpha3Code: 'fra',
      name: 'France Duplicate',
      region: 'Europe',
    })!;

    const cleaned = deduplicateAndSortCountries([lka, fra, duplicateFra]);
    expect(cleaned.map(c => c.cca3)).toEqual(['FRA', 'LKA']);

    const asianTamil = filterCountries(cleaned, {
      query: 'lanka',
      region: 'Asia',
      language: 'Tamil',
      currency: null,
    });
    expect(asianTamil.map(c => c.cca3)).toEqual(['LKA']);
  });
});
