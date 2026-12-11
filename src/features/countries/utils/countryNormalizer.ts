import type { Country } from '../types/country';

/**
 * Raw country payload returned by the free keyless APICountries endpoint
 * (https://www.apicountries.com/countries and /alpha/{code}).
 */
export type ApiCountryRaw = {
  alpha2Code?: string;
  alpha3Code?: string;
  cca3?: string;
  name?: string | { common?: string; official?: string };
  nativeName?: string;
  flags?: {
    png?: string;
    svg?: string;
    alt?: string;
  };
  capital?: string | string[];
  region?: string;
  subregion?: string;
  population?: number;
  currencies?:
    | Array<{ code?: string; name?: string; symbol?: string }>
    | Record<string, { name?: string; symbol?: string }>;
  languages?:
    | Array<{ iso639_1?: string; iso639_2?: string; name?: string }>
    | Record<string, string>;
  timezones?: string[];
};

export function normalizeApiCountry(raw: ApiCountryRaw): Country | null {
  const cca3 = (raw.alpha3Code ?? raw.cca3 ?? '').trim().toUpperCase();
  if (!cca3) {
    return null;
  }

  const commonName =
    typeof raw.name === 'string'
      ? raw.name.trim()
      : (raw.name?.common?.trim() ?? '');
  if (!commonName) {
    return null;
  }

  const officialName =
    typeof raw.name === 'string'
      ? raw.nativeName?.trim() && raw.nativeName.trim() !== commonName
        ? `${commonName} (${raw.nativeName.trim()})`
        : commonName
      : (raw.name?.official?.trim() || commonName);

  const capital = Array.isArray(raw.capital)
    ? raw.capital.map(c => c.trim()).filter(Boolean)
    : typeof raw.capital === 'string' && raw.capital.trim()
      ? [raw.capital.trim()]
      : undefined;

  let currencies: Record<string, { name?: string; symbol?: string }> | undefined;
  if (Array.isArray(raw.currencies)) {
    const map: Record<string, { name?: string; symbol?: string }> = {};
    raw.currencies.forEach((item, index) => {
      const key = item.code?.trim() || `CUR_${index}`;
      map[key] = { name: item.name, symbol: item.symbol };
    });
    if (Object.keys(map).length > 0) {
      currencies = map;
    }
  } else if (raw.currencies && typeof raw.currencies === 'object') {
    currencies = raw.currencies;
  }

  let languages: Record<string, string> | undefined;
  if (Array.isArray(raw.languages)) {
    const map: Record<string, string> = {};
    raw.languages.forEach((item, index) => {
      const name = item.name?.trim();
      if (name) {
        const key = item.iso639_2?.trim() || item.iso639_1?.trim() || `lang_${index}`;
        map[key] = name;
      }
    });
    if (Object.keys(map).length > 0) {
      languages = map;
    }
  } else if (raw.languages && typeof raw.languages === 'object') {
    languages = raw.languages;
  }

  const alpha2 = raw.alpha2Code?.trim().toLowerCase();
  const rawPng = raw.flags?.png?.trim();
  const resolvedPng =
    (!rawPng || rawPng.includes('upload.wikimedia.org')) && alpha2
      ? `https://flagcdn.com/w320/${alpha2}.png`
      : rawPng;

  return {
    cca3,
    name: {
      common: commonName,
      official: officialName,
    },
    flags: raw.flags
      ? { ...raw.flags, png: resolvedPng }
      : resolvedPng
        ? { png: resolvedPng }
        : undefined,
    capital,
    region: raw.region,
    subregion: raw.subregion,
    population: raw.population,
    currencies,
    languages,
    timezones: raw.timezones,
  };
}
