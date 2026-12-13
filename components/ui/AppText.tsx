import React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';

import { Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme-color';

type Variant = keyof typeof Typography;
type Tone = 'primary' | 'secondary' | 'muted' | 'tint' | 'success' | 'danger' | 'warning';

export type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  center?: boolean;
};

export function AppText({
  variant = 'body',
  tone = 'primary',
  center,
  style,
  ...rest
}: AppTextProps) {
  const { colors } = useTheme();

  const toneColor: Record<Tone, string> = {
    primary: colors.text,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    tint: colors.tint,
    success: colors.success,
    danger: colors.danger,
    warning: colors.warning,
  };

  return (
    <Text
      style={[
        Typography[variant] as TextStyle,
        { color: toneColor[tone] },
        center && { textAlign: 'center' },
        style,
      ]}
      {...rest}
    />
  );
}
