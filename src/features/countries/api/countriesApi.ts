import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { Country } from '../types/country';
import { deduplicateAndSortCountries } from '../utils/countryMappers';

const REST_COUNTRIES_BASE_URL = 'https://restcountries.com/v3.1';
const COUNTRY_LIST_FIELDS =
  'name,flags,cca3,capital,region,subregion,population,currencies,languages,timezones';

export const countriesApi = createApi({
  reducerPath: 'countriesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: REST_COUNTRIES_BASE_URL,
  }),
  endpoints: builder => ({
    getAllCountries: builder.query<Country[], void>({
      query: () => `/all?fields=${COUNTRY_LIST_FIELDS}`,
      transformResponse: (response: Country[]) =>
        deduplicateAndSortCountries(Array.isArray(response) ? response : []),
    }),
    getCountryByCode: builder.query<Country, string>({
      query: countryCode => `/alpha/${encodeURIComponent(countryCode.trim())}`,
      transformResponse: (response: Country | Country[]) => {
        const item = Array.isArray(response) ? response[0] : response;
        if (!item) {
          throw new Error('Country not found.');
        }
        return item;
      },
    }),
  }),
});

export const { useGetAllCountriesQuery, useGetCountryByCodeQuery } =
  countriesApi;
