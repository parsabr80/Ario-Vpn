import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme-color';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export function SettingsRow({
  icon,
  title,
  value,
  onPress,
  danger,
  showDivider,
}: {
  icon: IconName;
  title: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  showDivider?: boolean;
}) {
  const { colors } = useTheme();

  return (
    <>
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        style={({ pressed }) => [styles.row, pressed && onPress ? { opacity: 0.7 } : null]}
      >
        <View style={styles.left}>
          <Ionicons
            name={icon}
            size={18}
            color={danger ? colors.danger : colors.icon}
          />
          <AppText variant="bodyMedium" tone={danger ? 'danger' : 'primary'}>
            {title}
          </AppText>
        </View>
        <View style={styles.right}>
          {value ? (
            <AppText variant="caption" tone="muted">
              {value}
            </AppText>
          ) : null}
          {onPress ? (
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          ) : null}
        </View>
      </Pressable>
      {showDivider ? (
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
});
