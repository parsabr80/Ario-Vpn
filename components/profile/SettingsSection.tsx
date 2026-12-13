import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Spacing } from '@/constants/theme';

export function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.wrap}>
      <AppText variant="caption" tone="muted" style={styles.title}>
        {title.toUpperCase()}
      </AppText>
      <Card elevated style={styles.card}>
        {children}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
    letterSpacing: 0.8,
  },
  card: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
});
