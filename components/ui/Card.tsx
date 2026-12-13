import React from 'react';
import { Pressable, StyleSheet, View, type ViewProps } from 'react-native';

import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme-color';

type CardProps = ViewProps & {
  onPress?: () => void;
  elevated?: boolean;
  selected?: boolean;
  children: React.ReactNode;
};

export function Card({
  children,
  onPress,
  elevated = true,
  selected,
  style,
  ...rest
}: CardProps) {
  const { colors } = useTheme();

  const body = (
    <View
      style={[
        styles.base,
        elevated && Shadows.card,
        {
          backgroundColor: colors.surface,
          borderColor: selected ? colors.tint : colors.border,
          borderWidth: selected ? 1.5 : 1,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );

  if (!onPress) return body;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.92 : 1 }]}
      accessibilityRole="button"
    >
      {body}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
});
