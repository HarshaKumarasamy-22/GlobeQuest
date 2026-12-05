import type { Country, CountryFilterOptions } from '../types/country';

export const NOT_AVAILABLE = 'Not available';

export function deduplicateAndSortCountries(countries: Country[]): Country[] {
  const seen = new Set<string>();
  const unique: Country[] = [];

  for (const country of countries) {
    const code = country.cca3?.trim().toUpperCase();
    if (!code || seen.has(code)) {
      continue;
    }
    seen.add(code);
    unique.push({
      ...country,
      cca3: code,
    });
  }

  return unique.sort((a, b) =>
    a.name.common.localeCompare(b.name.common, 'en', { sensitivity: 'base' }),
  );
}

export function getCapitalLabel(country: Country): string {
  if (!country.capital || country.capital.length === 0) {
    return NOT_AVAILABLE;
  }
  const clean = country.capital.map(item => item.trim()).filter(Boolean);
  return clean.length > 0 ? clean.join(', ') : NOT_AVAILABLE;
}

export function getRegionLabel(country: Country): string {
  const region = country.region?.trim();
  return region ? region : NOT_AVAILABLE;
}

export function getSubregionLabel(country: Country): string {
  const subregion = country.subregion?.trim();
  return subregion ? subregion : NOT_AVAILABLE;
}

export function getPopulationLabel(country: Country): string {
  if (
    typeof country.population !== 'number' ||
    Number.isNaN(country.population)
  ) {
    return NOT_AVAILABLE;
  }
  return country.population.toLocaleString('en-US');
}

export function getCurrenciesLabel(country: Country): string {
  if (!country.currencies) {
    return NOT_AVAILABLE;
  }
  const entries = Object.entries(country.currencies)
    .map(([code, info]) => {
      const name = info?.name?.trim();
      const symbol = info?.symbol?.trim();
      if (name && symbol) {
        return `${name} (${symbol})`;
      }
      if (name) {
        return name;
      }
      return code;
    })
    .filter(Boolean);

  return entries.length > 0 ? entries.join(', ') : NOT_AVAILABLE;
}

export function getLanguagesLabel(country: Country): string {
  if (!country.languages) {
    return NOT_AVAILABLE;
  }
  const names = Object.values(country.languages)
    .map(lang => lang.trim())
    .filter(Boolean);

  return names.length > 0 ? names.join(', ') : NOT_AVAILABLE;
}

export function getTimezonesLabel(country: Country): string {
  if (!country.timezones || country.timezones.length === 0) {
    return NOT_AVAILABLE;
  }
  const zones = country.timezones.map(zone => zone.trim()).filter(Boolean);
  return zones.length > 0 ? zones.join(', ') : NOT_AVAILABLE;
}

export function getAvailableLanguages(countries: Country[]): string[] {
  const set = new Set<string>();
  for (const country of countries) {
    if (!country.languages) {
      continue;
    }
    for (const lang of Object.values(country.languages)) {
      const trimmed = lang.trim();
      if (trimmed) {
        set.add(trimmed);
      }
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function getAvailableCurrencies(countries: Country[]): string[] {
  const set = new Set<string>();
  for (const country of countries) {
    if (!country.currencies) {
      continue;
    }
    for (const [code, info] of Object.entries(country.currencies)) {
      const name = info?.name?.trim();
      set.add(name || code);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function filterCountries(
  countries: Country[],
  filters: CountryFilterOptions,
): Country[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return countries.filter(country => {
    if (filters.region !== 'All' && country.region !== filters.region) {
      return false;
    }

    if (filters.language) {
      const countryLangs = country.languages
        ? Object.values(country.languages).map(l => l.trim())
        : [];
      if (!countryLangs.includes(filters.language)) {
        return false;
      }
    }

    if (filters.currency) {
      const countryCurrencies = country.currencies
        ? Object.entries(country.currencies).map(
            ([code, info]) => info?.name?.trim() || code,
          )
        : [];
      if (!countryCurrencies.includes(filters.currency)) {
        return false;
      }
    }

    if (normalizedQuery.length > 0) {
      const commonName = country.name.common.toLowerCase();
      const officialName = country.name.official.toLowerCase();
      const capitalMatch = (country.capital ?? []).some(cap =>
        cap.toLowerCase().includes(normalizedQuery),
      );
      if (
        !commonName.includes(normalizedQuery) &&
        !officialName.includes(normalizedQuery) &&
        !capitalMatch
      ) {
        return false;
      }
    }

    return true;
  });
}
