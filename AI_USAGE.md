# AI Usage Log (`AI_USAGE.md`)

This document describes how AI coding assistants (Antigravity IDE / Gemini & Claude models) were used during the development of **GlobeQuest** (`IN3210 Assignment 2`, Index `234078G`), and highlights concrete cases where AI-generated output was reviewed, corrected, or changed.

---

## 1. What AI Was Used For
- **Project Planning & Scaffolding:** Breaking the SRS into incremental feature milestones, designing the feature-based folder structure (`src/app`, `src/components`, `src/features/*`, `src/theme`, `src/utils`), and configuring typed React Navigation parameter lists.
- **Boilerplate & UI Implementation:** Drafting React Hook Form + Zod validation forms, RTK Query endpoints, Redux slices (`authSlice`, `favouritesSlice`, `compareSlice`), reusable styled components using Feather icons, and Light/Dark theme context tokens.
- **Debugging Environment & Tooling Issues:** Diagnosing Windows Android emulator graphics (`-gpu host`) and DNS (`-dns-server 8.8.8.8,1.1.1.1`) issues, Docker port `8081` conflicts with Metro, and Babel/Jest configuration.
- **Unit Testing:** Drafting unit tests for validation rules, client-side pagination batches, favourites reducer operations, country mappers/normalizers, and theme persistence.

---

## 2. Corrections & Changes Made to AI Output

### Case 1: Fixing the Deprecated `restcountries.com/v3.1` Endpoint & Silent Empty-State Bug
- **What AI initially generated:** Following the assignment SRS literally, the initial `countriesApi.ts` targeted `https://restcountries.com/v3.1/all?fields=...` and used `Array.isArray(response) ? response : []` inside `transformResponse`.
- **Why it failed in real testing:** When tested on the live Android emulator, `ExploreScreen` showed `"No Matching Countries (0 of 0)"` instead of either countries or an error screen. Checking the live API response revealed that `restcountries.com/v3.1` had been deprecated (`{ "success": false, "data": null, "errors": [{ "code": "countries.version_deprecated" }] }`) with an HTTP payload that `Array.isArray(...) ? ... : []` silently converted into an empty list instead of surfacing an error.
- **What we changed and why:**
  1. Updated `transformResponse` in `src/features/countries/api/countriesApi.ts` to **throw an Error** when the response is not an array, so RTK Query sets `isError = true` and renders `ErrorState` with a Retry button.
  2. Built `src/features/countries/utils/countryNormalizer.ts` and switched the API base URL to free, keyless `https://www.apicountries.com` (`/countries` and `/alpha/{cca3}`), keeping all UI screens decoupled from the upstream schema change.

### Case 2: Fixing `StatusBar` Typing & `zod` v4 Metro Babel Transform in React Native 0.88.1
- **What AI initially generated:** `App.tsx` passed `backgroundColor={colors.background}` to `<StatusBar />`, and `zod@4.6.7` was installed for validation without adding an export-namespace Babel transform.
- **Why it failed:** `npx tsc --noEmit` rejected `backgroundColor` because React Native `0.88.1` TypeScript definitions align with Android edge-to-edge behavior, and Metro threw a runtime `TransformError` on `node_modules/zod/v4/classic/external.js` (`export * as core from "../core/index.js"`).
- **What we changed and why:** Removed `backgroundColor` from `<StatusBar />` in `App.tsx` and added `'@babel/plugin-transform-export-namespace-from'` to `babel.config.js`, followed by a Metro `--reset-cache` restart and emulator verification.

### Case 3: Preventing Jest Worker Leaks in `__tests__/App.test.tsx`
- **What AI/template had:** The default `__tests__/App.test.tsx` mounted `<App />` synchronously without unmounting the component tree.
- **Why it needed fixing:** Once `RootNavigator` dispatched async Keychain session restoration and `ThemeProvider` read `AsyncStorage` on mount, Jest reported open scheduler timer handles and timed out under concurrent runs.
- **What we changed and why:** Updated `__tests__/App.test.tsx` to wrap mounting and `tree?.unmount()` inside `async` `ReactTestRenderer.act(...)` blocks so all 6 Jest test suites (21 tests) exit cleanly without `--forceExit`.

---

## 3. Ownership & Verification
Every file, architectural decision, test case, and fix in this repository was reviewed, type-checked (`npx tsc --noEmit`), linted (`npm run lint`), and tested (`npm test`), and core flows were verified on the Android emulator.
