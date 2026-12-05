import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { Country } from '../types/country';
import { deduplicateAndSortCountries } from '../utils/countryMappers';
import {
  type ApiCountryRaw,
  normalizeApiCountry,
} from '../utils/countryNormalizer';

/**
 * REST Countries v3.1 was deprecated and v5 requires registered API keys.
 * APICountries provides free, keyless access to the full 250-country dataset
 * and alpha-3 lookup endpoint in the same domain.
 */
const COUNTRIES_API_BASE_URL = 'https://www.apicountries.com';

export const countriesApi = createApi({
  reducerPath: 'countriesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: COUNTRIES_API_BASE_URL,
  }),
  endpoints: builder => ({
    getAllCountries: builder.query<Country[], void>({
      query: () => '/countries',
      transformResponse: (response: unknown) => {
        if (!Array.isArray(response)) {
          throw new Error('Unexpected response from countries API.');
        }
        const normalized = (response as ApiCountryRaw[])
          .map(normalizeApiCountry)
          .filter((item): item is Country => item !== null);
        return deduplicateAndSortCountries(normalized);
      },
    }),
    getCountryByCode: builder.query<Country, string>({
      query: countryCode => `/alpha/${encodeURIComponent(countryCode.trim())}`,
      transformResponse: (response: unknown) => {
        const raw = Array.isArray(response) ? response[0] : response;
        if (!raw || typeof raw !== 'object') {
          throw new Error('Country not found.');
        }
        const normalized = normalizeApiCountry(raw as ApiCountryRaw);
        if (!normalized) {
          throw new Error('Country details could not be parsed.');
        }
        return normalized;
      },
    }),
  }),
});

export const { useGetAllCountriesQuery, useGetCountryByCodeQuery } =
  countriesApi;
