export type Country = {
  cca3: string;
  name: {
    common: string;
    official: string;
  };
  flags?: {
    png?: string;
    svg?: string;
    alt?: string;
  };
  capital?: string[];
  region?: string;
  subregion?: string;
  population?: number;
  currencies?: Record<string, { name?: string; symbol?: string }>;
  languages?: Record<string, string>;
  timezones?: string[];
};

export const REGION_FILTERS = [
  'All',
  'Africa',
  'Americas',
  'Asia',
  'Europe',
  'Oceania',
] as const;

export type RegionFilter = (typeof REGION_FILTERS)[number];

export type CountryFilterOptions = {
  query: string;
  region: RegionFilter;
  language: string | null;
  currency: string | null;
};
