# GlobeQuest — Explore. Plan. Discover.

Cross-platform **Travel & Countries** discovery mobile application built with **React Native CLI + TypeScript** for **IN3210 Mobile Applications Development (Assignment 2)**.

- **Student Index Number:** `234078G`
- **Assigned Domain (`8`):** Travel & Countries
- **Mandatory Twist (`7`):** Infinite Scroll (client-side batching, loading-more indicator, pull-to-refresh, duplicate prevention)

---

## Features

### Core Features
- **Authentication & Secure Session (`DummyJSON` + `react-native-keychain`):**
  - Login and Registration forms built with `react-hook-form` and `zod` schema validation (`src/utils/validation.ts`).
  - Passwords include visibility toggle (`eye` / `eye-off` Feather icons) and inline validation feedback.
  - Auth token is stored exclusively in native Keychain/Keystore via `react-native-keychain` (never in `AsyncStorage` or `MMKV`, and never logged).
  - Automatic session restoration on launch via `GET /auth/me` and full Keychain cleanup on logout.
  - Demo registration calls `POST https://dummyjson.com/users/add` (simulated by DummyJSON without persistent server storage) and redirects cleanly to Login.
- **Typed Navigation (`React Navigation`):**
  - Separate unauthenticated `AuthNavigator` (`Login` ↔ `Register`) and authenticated `MainTabNavigator` (`Explore`, `Favourites`, `Compare`, `Profile`).
  - Nested stacks for `Explore → CountryDetails` and `Favourites → CountryDetails` receiving only `{ countryCode: string }` (`cca3`).
- **Country Discovery & Filters (`Explore`):**
  - Search countries by common name, official name, or capital.
  - Horizontal region filter chips (`All`, `Africa`, `Americas`, `Asia`, `Europe`, `Oceania`) plus a filter modal for **Language** and **Currency**.
  - Loading state, Error state with Retry, and Empty state with one-tap filter reset.
- **Infinite Scroll Twist:**
  - Reveals 15 countries per batch as the user scrolls (`onEndReached`), displays a `"Loading more countries..."` footer indicator, shows an end-of-list state once all matches load, prevents duplicate `cca3` entries, and resets batches on search, filter change, or pull-to-refresh.
- **Country Details:**
  - Receives `{ countryCode }` (`cca3`) from route params and fetches fresh details (`GET /alpha/{cca3}`).
  - Displays flag, common & official names, capital, region, subregion, population, currencies, languages, and timezones with safe `'Not available'` fallbacks for missing API fields.
- **Persistent Favourites (`AsyncStorage`):**
  - Add/remove countries directly from Explore cards or Country Details.
  - Favourites tab displays saved destinations, navigates to Details by `countryCode`, and persists across app restarts scoped per authenticated username.
- **Two-Country Compare:**
  - Select up to two countries from Country Details or directly inside the Compare tab picker modal.
  - Displays a factual side-by-side comparison table across Capital, Region, Subregion, Population, Currencies, Languages, and Timezones.
- **Profile:**
  - Shows user avatar/initials, full name, username, email, saved/compare counts, and Logout.

### Bonus Feature (+5 Marks)
- **Persistent Dark Mode Toggle:** Theme switch on the Profile screen toggles the entire app between the editorial warm off-white Light palette and a Deep Indigo Dark palette, persisted across app restarts in `AsyncStorage` (`src/theme/themeStorage.ts`).

---

## API Choice & Justification

The assignment brief suggests `restcountries.com` (`v3.1`) and explicitly allows another free API in the same domain if justified:

- **Why not `restcountries.com/v3.1` directly?** As of testing in December 2026, `https://restcountries.com/v3.1/all` has been deprecated and returns `{ "success": false, "errors": [{ "code": "countries.version_deprecated" }] }`, while the newer `api.restcountries.com/countries/v5` requires registered API keys (`Authorization key required`) and returns only a single mock Canada object with the public `rc_live_demo` key.
- **Chosen Alternative:** **[APICountries](https://www.apicountries.com)** (`GET https://www.apicountries.com/countries` and `GET https://www.apicountries.com/alpha/{cca3}`), which is free, requires no API key or hardcoded secrets, returns all 250 countries with flags, capitals, regions, subregions, populations, currencies, languages, and timezones, and supports alpha-3 single-country lookups.
- **Auth API:** **[DummyJSON](https://dummyjson.com)** (`POST /auth/login`, `POST /users/add`, `GET /auth/me`).

---

## Architecture & Folder Structure

GlobeQuest follows a **feature-based architecture** with strict separation between UI, API fetching, state management, and persistence:

```text
src/
  app/
    navigation/
      AuthNavigator.tsx
      ExploreStackNavigator.tsx
      FavouritesStackNavigator.tsx
      MainTabNavigator.tsx
      RootNavigator.tsx
      routeTypes.ts
    hooks.ts
    store.ts
  components/
    AppButton.tsx
    AppTextInput.tsx
    EmptyState.tsx
    ErrorState.tsx
    LoadingState.tsx
  features/
    auth/
      api/authApi.ts
      screens/LoginScreen.tsx
      screens/RegisterScreen.tsx
      authSlice.ts
      authStorage.ts
      types.ts
    countries/
      api/countriesApi.ts
      components/CountryCard.tsx
      components/CountryFilterSheet.tsx
      screens/CountryDetailsScreen.tsx
      screens/ExploreScreen.tsx
      types/country.ts
      utils/countryMappers.ts
      utils/countryNormalizer.ts
    favourites/
      screens/FavouritesScreen.tsx
      favouritesSlice.ts
      favouritesStorage.ts
    compare/
      components/CountryPickerModal.tsx
      screens/CompareScreen.tsx
      compareSlice.ts
    profile/
      screens/ProfileScreen.tsx
  hooks/
    useInfiniteBatches.ts
  theme/
    colors.ts
    spacing.ts
    typography.ts
    themeStorage.ts
    ThemeContext.tsx
  utils/
    pagination.ts
    validation.ts
  tests/
    countryMappers.test.ts
    favouritesSlice.test.ts
    pagination.test.ts
    themeStorage.test.ts
    validation.test.ts
```

---

## State-Management Choice

**Redux Toolkit + RTK Query + Async Thunks** was chosen for state management:
- **RTK Query** (`authApi`, `countriesApi`) manages server state, response normalization, caching, and request lifecycle flags (`isLoading`, `isFetching`, `isError`, `refetch`) without hand-written fetch boilerplate.
- **Redux slices** (`authSlice`, `favouritesSlice`, `compareSlice`) keep client state predictable, typed, and straightforward to unit-test with pure reducers.
- **Async thunks** (`restoreAuthSession`, `logoutAuthSession`, `loadFavourites`, `toggleFavouriteAndPersist`, `removeFavouriteAndPersist`) isolate asynchronous Keychain and AsyncStorage side effects outside React screen components.

---

## Key Decisions

1. **Client-Side Batching with `cca3` Deduplication for Infinite Scroll:** Because free country collection endpoints return the full dataset rather than cursor/page endpoints, `useInfiniteBatches` and `getNextBatch` reveal 15 normalized countries at a time using a `Set` of `cca3` codes and a ref-based concurrency guard so rapid scrolling never appends duplicate cards or fires overlapping loads, while filter/search changes cleanly reset back to the first batch.
2. **Adapter Normalization (`countryNormalizer.ts`):** External API responses are transformed at the API boundary into one strict internal `Country` model. When `restcountries.com/v3.1` became deprecated, migrating to `apicountries.com` required changing only the adapter and base URL without modifying any screen or UI component.
3. **Dual Storage Separation for Security & Privacy:** Authentication tokens are persisted exclusively in native Android Keystore / iOS Keychain (`react-native-keychain`) via `authStorage.ts`, whereas non-sensitive favourites (`@globequest/favourites:{username}`) and UI theme preferences (`@globequest/theme_mode`) use `AsyncStorage`. Scoping favourites by username ensures one user's shortlist is never exposed to another account.
4. **Centralized Theme Tokens & Dynamic Theme Context:** All spacing (`minTouchTarget = 48`), radii, typography, and light/dark palettes live in `src/theme/`, allowing every screen and Feather icon to switch cleanly between Light and Dark modes without per-screen magic constants.

---

## Setup & Running Locally

### Prerequisites
- **Node.js** `>= 22.11.0`
- **Java JDK 17** (`JAVA_HOME` configured)
- **Android Studio + Android SDK** (`ANDROID_HOME` configured, API 35/36/37, Platform-Tools, Emulator or USB device)
- *(iOS requires macOS + Xcode + CocoaPods)*

### 1. Install Dependencies
```sh
npm install
```

### 2. Start Metro Bundler
```sh
npm start
```
*(If port `8081` is occupied on your machine, start Metro on an alternate port such as `npx react-native start --port 8089` and point the device debug host or `adb reverse tcp:8081 tcp:8089` accordingly.)*

### 3. Run on Android
```sh
npx react-native run-android
```

### 4. Demo Login Credentials
DummyJSON test account:
- **Username:** `emilys`
- **Password:** `emilyspass`
*(You can also tap **Use demo** on the Login screen to pre-fill credentials, or test validation errors and simulated registration on the Register screen.)*

### 5. Run Type Checks, Linter, and Tests
```sh
npx tsc --noEmit
npm run lint
npm test
```

---

## Screenshots

> Add captured emulator/device screenshots under `docs/screenshots/` before final submission:

| Screen | File |
| :--- | :--- |
| Login | `docs/screenshots/01-login.png` |
| Explore (Home) | `docs/screenshots/02-explore.png` |
| Infinite Scroll (Loading More / End) | `docs/screenshots/03-infinite-scroll.png` |
| Country Details | `docs/screenshots/04-details.png` |
| Favourites | `docs/screenshots/05-favourites.png` |
| Compare & Dark Mode | `docs/screenshots/06-compare-dark.png` |
