# Puriva Studio — Expo App

Puriva Studio is a premium Expo (React Native) experience for a women's yoga & pilates athleisure brand. The app ships with a mock API layer, deterministic demo data, and a checkout simulation that all run locally in Expo Go.

## Getting started

```bash
npm install
npm run dev
```

Scan the QR code with Expo Go on iOS or Android. If your device cannot reach the metro server use:

```bash
npm run dev:tunnel
```

### Tooling scripts

- `npm run lint` — ESLint with Prettier formatting
- `npm run typecheck` — TypeScript strict mode
- `npm run test` — Jest + React Native Testing Library
- `npm run seed` — Reset the deterministic mock database
- `npm run reset` — Clear caches and reinstall dependencies

## Project structure

```
app/
  (tabs)/        # expo-router tabs (home, catalog, lookbooks, settings)
  onboarding/    # onboarding flow (welcome → profile)
  checkout/      # checkout wizard
  product/       # PDP routes
  _mock/         # deterministic seeds and helpers
components/      # UI, commerce, fit-finder primitives
lib/             # stores, i18n, mock API, utilities
translations/    # fr-BE and en dictionaries
lib/media.ts     # runtime SVG placeholders (no binary assets)
```

## Mock data & API layer

- Deterministic seeds in `app/_mock` power catalog, lookbooks, bundles, reviews, and user profile.
- `lib/mockApi.ts` simulates latency and toggled failures for developer tooling.
- Fit Finder uses a rule-based algorithm with Zod validation and dedicated tests.

## Testing & CI

- Jest configuration lives in `jest.config.js` with Expo preset.
- GitHub Actions workflow (`.github/workflows/ci.yml`) runs linting, type-checking, and tests.

## Git & GitHub

Initialise a repository and push to GitHub:

```bash
git init
git add .
git commit -m "chore: bootstrap puriva studio"
# Optionally, if gh CLI is configured
gh repo create puriva-studio-expo --public --source . --push
```

## Accessibility & UX notes

- Accessible labels, roles, and focus-aware layouts are used throughout.
- Hero, PDP media, and skeleton states ensure smooth transitions.
- Theme + language toggles persist locally. Developer tools let you simulate latency and errors.

## Legal placeholders

- Returns within 14 days, price reduction (Omnibus), and cookie messaging surfaces are present in UI copy.

## Assets

Placeholder imagery is generated at runtime via inline SVG data URIs (`lib/media.ts`) so the repository contains no binary files. Swap these sources for brand-ready visuals before production rollout.
