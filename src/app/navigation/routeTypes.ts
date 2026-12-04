import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type ExploreStackParamList = {
  ExploreList: undefined;
  CountryDetails: { countryCode: string };
};

export type FavouritesStackParamList = {
  FavouritesList: undefined;
  CountryDetails: { countryCode: string };
};

export type MainTabParamList = {
  ExploreTab: NavigatorScreenParams<ExploreStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
  CompareTab: undefined;
  ProfileTab: undefined;
};
