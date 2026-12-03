import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import tokens from './tokens.json';

export type ThemeMode = 'light' | 'dark';

type ThemeValue = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  colors: typeof tokens.light;
  isThemeReady: boolean;
  storageError: string | null;
};

const STORAGE_KEY = '@tideline/theme';
const ThemeContext = createContext<ThemeValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('light');
  const [isThemeReady, setIsThemeReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const choiceVersion = useRef(0);
  const writeQueue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let mounted = true;
    const versionAtStart = choiceVersion.current;

    const restorePreference = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted || choiceVersion.current !== versionAtStart) return;
        if (stored === 'light' || stored === 'dark') {
          setModeState(stored);
        } else if (stored !== null) {
          // Invalid values safely fall back to the default light theme.
          // The next explicit user choice will replace the invalid value.
          setModeState('light');
        }
      } catch {
        if (mounted && choiceVersion.current === versionAtStart) {
          setStorageError('Your saved theme could not be loaded. Light mode is active.');
        }
      } finally {
        if (mounted) setIsThemeReady(true);
      }
    };

    void restorePreference();
    return () => {
      mounted = false;
    };
  }, []);

  const setMode = useCallback((nextMode: ThemeMode) => {
    const version = ++choiceVersion.current;
    setModeState(nextMode);
    setStorageError(null);

    // Serialize writes so rapid toggles always leave the latest choice on disk.
    writeQueue.current = writeQueue.current
      .catch(() => undefined)
      .then(() => AsyncStorage.setItem(STORAGE_KEY, nextMode))
      .catch(() => {
        // Do not revert the live UI when storage is unavailable.
        if (choiceVersion.current === version) {
          setStorageError('Theme changed, but your preference could not be saved.');
        }
      });
  }, []);

  return (
    <ThemeContext.Provider
      value={{ mode, setMode, colors: tokens[mode], isThemeReady, storageError }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('ThemeProvider is required');
  return value;
}
