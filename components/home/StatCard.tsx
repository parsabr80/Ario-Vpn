import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme-color';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string;
  icon: IconName;
  accent: string;
}) {
  const { colors } = useTheme();

  return (
    <Card elevated style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: colors.backgroundSecondary }]}>
        <Ionicons name={icon} size={16} color={accent} />
      </View>
      <AppText variant="caption" tone="muted">
        {label}
      </AppText>
      <AppText variant="bodyMedium" numberOfLines={1}>
        {value}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: Spacing.xs,
    minWidth: 0,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
});
