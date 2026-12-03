# Tideline Appearance Settings

React Native / Expo SDK 54 feature implementing Light and Dark appearance settings.

## Setup
1. Install Node.js 20.19.4+ and npm.
2. Run `npm install`.
3. Run `npx expo install --check`. If Expo reports version mismatches, run `npx expo install --fix`.
4. Run `npm run typecheck`.
5. Run `npm start`, then launch on an Android or iOS native device/simulator.

## Implementation
- `src/ThemeContext.tsx` is the single global theme state provider.
- The provider restores and persists `light` or `dark` with AsyncStorage using `@tideline/theme`.
- `src/Appearance.tsx` provides the accessible native switch and live preview.
- `App.tsx` applies the shared palette to navigation chrome and the status bar.
- `src/tokens.json` remains the single source of light and dark color tokens.

## Persistence and failure behavior
The provider defaults to light mode when no valid preference exists. A stale asynchronous restore does not overwrite a newer user choice. Storage read/write failures do not crash the app or revert the live selection. The Appearance screen displays a brief inline message when persistence fails.

## Verification
See `TEST_MATRIX_completed.csv` and `Technical_Summary.md`. Native simulator/device testing and a genuine screen recording must be completed by the assigned freelancer. No native test is claimed by this source package.
