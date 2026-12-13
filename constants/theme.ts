import { Platform } from 'react-native';

/**
 * Ario VPN design tokens — premium teal identity (trust / connectivity).
 * Avoids generic purple templates; supports light + dark.
 */
export const Colors = {
  light: {
    background: '#F3F6F9',
    backgroundSecondary: '#E8EEF4',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    text: '#0B1220',
    textSecondary: '#5A6577',
    textMuted: '#8A94A6',
    border: '#E2E8F0',
    tint: '#0F766E',
    tintSoft: '#CCFBF1',
    tintMuted: '#99F6E4',
    success: '#059669',
    warning: '#D97706',
    danger: '#DC2626',
    connecting: '#2563EB',
    icon: '#5A6577',
    tabBar: '#FFFFFF',
    tabBarBorder: '#E2E8F0',
    tabIconDefault: '#8A94A6',
    tabIconSelected: '#0F766E',
    overlay: 'rgba(11, 18, 32, 0.45)',
    glow: 'rgba(15, 118, 110, 0.28)',
    gradientStart: '#0F766E',
    gradientEnd: '#0D9488',
    disconnectGradientStart: '#B91C1C',
    disconnectGradientEnd: '#EF4444',
  },
  dark: {
    background: '#070B14',
    backgroundSecondary: '#0D1320',
    surface: '#121A2A',
    surfaceElevated: '#182234',
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    border: '#1E2A3E',
    tint: '#2DD4BF',
    tintSoft: '#134E4A',
    tintMuted: '#115E59',
    success: '#34D399',
    warning: '#FBBF24',
    danger: '#F87171',
    connecting: '#60A5FA',
    icon: '#94A3B8',
    tabBar: '#0A101C',
    tabBarBorder: '#1A2436',
    tabIconDefault: '#64748B',
    tabIconSelected: '#2DD4BF',
    overlay: 'rgba(0, 0, 0, 0.55)',
    glow: 'rgba(45, 212, 191, 0.22)',
    gradientStart: '#0F766E',
    gradientEnd: '#14B8A6',
    disconnectGradientStart: '#991B1B',
    disconnectGradientEnd: '#EF4444',
  },
} as const;

export type ThemeColors = typeof Colors.light;
export type ColorSchemeName = keyof typeof Colors;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 28,
  full: 999,
} as const;

export const Typography = {
  hero: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.4, lineHeight: 34 },
  title: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3, lineHeight: 28 },
  subtitle: { fontSize: 17, fontWeight: '600' as const, letterSpacing: -0.2, lineHeight: 24 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyMedium: { fontSize: 15, fontWeight: '500' as const, lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '500' as const, lineHeight: 18 },
  micro: { fontSize: 11, fontWeight: '600' as const, letterSpacing: 0.4, lineHeight: 14 },
  mono: { fontSize: 15, fontWeight: '600' as const, fontVariant: ['tabular-nums'] as const },
};

export const Shadows = {
  card: Platform.select({
    ios: {
      shadowColor: '#0B1220',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
    },
    android: { elevation: 4 },
    default: {},
  }),
  soft: Platform.select({
    ios: {
      shadowColor: '#0B1220',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
    },
    android: { elevation: 2 },
    default: {},
  }),
  glow: Platform.select({
    ios: {
      shadowColor: '#0D9488',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.45,
      shadowRadius: 24,
    },
    android: { elevation: 10 },
    default: {},
  }),
};

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'sans-serif',
    rounded: 'sans-serif-medium',
    mono: 'monospace',
  },
  web: {
    sans: "'Segoe UI', system-ui, -apple-system, sans-serif",
    rounded: "'Segoe UI', system-ui, sans-serif",
    mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  },
});
