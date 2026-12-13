import { useThemePreference } from '@/context/theme-preference';

/** Resolves light/dark from user preference (system / light / dark). */
export function useColorScheme(): 'light' | 'dark' {
  return useThemePreference().resolved;
}
