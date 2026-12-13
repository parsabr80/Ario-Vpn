import { useEffect, useState } from 'react';

import { useThemePreference } from '@/context/theme-preference';

/**
 * To support static rendering, this value needs to be rehydrated after hydration.
 */
export function useColorScheme(): 'light' | 'dark' {
  const { resolved } = useThemePreference();
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  if (!hasHydrated) return 'dark';
  return resolved;
}
