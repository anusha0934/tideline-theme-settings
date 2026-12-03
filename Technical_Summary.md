# Technical Summary: Tideline Appearance Settings

## Architecture
The existing `ThemeContext` remains the only global theme provider. It exposes `mode`, `setMode`, the selected shared `colors` palette, restoration readiness, and a storage error message. The Appearance screen consumes this provider. No duplicate global theme state was introduced.

## Persistence
- Storage library: `@react-native-async-storage/async-storage` (already listed in the supplied package).
- Key: `@tideline/theme`.
- Values: `light` or `dark` only.
- Default: light when no valid value is stored.
- Restore: asynchronous read on provider mount.
- Save: asynchronous write after each selection.

A monotonically increasing choice version prevents an in-flight restore from replacing a more recent user selection. Preference writes are serialized through a promise queue, so rapid toggles persist in selection order and the final stored value matches the latest choice. A failed write leaves the live UI selection intact and reports an inline message. A failed read keeps the light default and reports an inline message. Invalid stored values fall back to light and trigger a best-effort repair write.

## UI and accessibility
The Appearance screen uses a React Native `Switch` with the accessible name `Dark mode`, switch role, checked state, and a hint. The shared token palette drives screen surfaces, text, borders, switch track, preview and navigation. The screen uses a scroll view and flexible text layout for smaller screens and larger font settings. The Home screen and navigation chrome also consume the same theme.

## Dependencies
The starter package already declares Expo SDK 54, React Native 0.81.5, React 19.1.0, AsyncStorage 2.2.0, React Navigation 7 and safe-area-context. `expo-status-bar` is used for a theme-aware status bar and is provided by the Expo SDK dependency set.

## Verification status
This source-only handoff has not been run on an Android or iOS simulator/device in this environment. Do not represent the test matrix as passed. Complete the native test matrix, capture device/OS details and a genuine MP4 recording before client submission.
