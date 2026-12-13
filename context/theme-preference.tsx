import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme as useSystemScheme } from 'react-native';

export type ThemePreference = 'system' | 'light' | 'dark';

interface ThemePreferenceContextValue {
  preference: ThemePreference;
  setPreference: (next: ThemePreference) => void;
  resolved: 'light' | 'dark';
}

const ThemePreferenceContext = createContext<ThemePreferenceContextValue | null>(null);

export function ThemePreferenceProvider({ children }: { children: React.ReactNode }) {
  const system = useSystemScheme() ?? 'dark';
  const [preference, setPreference] = useState<ThemePreference>('system');

  const resolved = preference === 'system' ? system : preference;

  const value = useMemo(
    () => ({ preference, setPreference, resolved }),
    [preference, resolved]
  );

  return (
    <ThemePreferenceContext.Provider value={value}>
      {children}
    </ThemePreferenceContext.Provider>
  );
}

export function useThemePreference() {
  const ctx = useContext(ThemePreferenceContext);
  if (!ctx) throw new Error('useThemePreference must be used within ThemePreferenceProvider');
  return ctx;
}
