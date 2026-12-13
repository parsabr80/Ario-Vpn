import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Radius, Spacing } from '@/constants/theme';
import { useVpn } from '@/context/vpn-context';
import { useTheme } from '@/hooks/use-theme-color';

export function ProfileHeader() {
  const { user, subscription } = useVpn();
  const { colors } = useTheme();
  const initial = user.displayName.charAt(0).toUpperCase();

  return (
    <Card style={styles.card}>
      <View style={[styles.avatar, { backgroundColor: colors.tintSoft }]}>
        <AppText variant="title" tone="tint">
          {initial}
        </AppText>
      </View>
      <View style={styles.copy}>
        <AppText variant="subtitle">{user.displayName}</AppText>
        <AppText variant="caption" tone="muted">
          {user.email}
        </AppText>
        <AppText variant="micro" tone="secondary" style={styles.account}>
          ID {user.accountId} · {subscription.planName}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    marginBottom: Spacing['2xl'],
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  account: {
    marginTop: 4,
  },
});
