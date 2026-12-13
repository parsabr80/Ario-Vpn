import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Radius, Spacing } from '@/constants/theme';
import { useVpn } from '@/context/vpn-context';
import { useTheme } from '@/hooks/use-theme-color';

export function SubscriptionStatusCard() {
  const { subscription } = useVpn();
  const { colors } = useTheme();
  const traffic =
    subscription.trafficLimitGb == null
      ? `${subscription.trafficUsedGb.toFixed(1)} GB used · Unlimited`
      : `${subscription.trafficUsedGb.toFixed(1)} / ${subscription.trafficLimitGb} GB`;

  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.top}>
        <View>
          <AppText variant="micro" style={styles.onAccent}>
            CURRENT PLAN
          </AppText>
          <AppText variant="title" style={styles.onAccentStrong}>
            {subscription.planName}
          </AppText>
        </View>
        <Badge
          label={subscription.status.toUpperCase()}
          tone={subscription.status === 'active' ? 'success' : 'warning'}
        />
      </View>

      <View style={styles.meta}>
        <Meta label="Expires" value={subscription.expiresAt} />
        <Meta label="Remaining" value={`${subscription.remainingDays} days`} />
        <Meta
          label="Devices"
          value={`${subscription.devicesUsed}/${subscription.deviceLimit}`}
        />
      </View>

      <AppText variant="caption" style={styles.onAccent}>
        {traffic}
      </AppText>
    </LinearGradient>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaItem}>
      <AppText variant="micro" style={styles.onAccent}>
        {label}
      </AppText>
      <AppText variant="bodyMedium" style={styles.onAccentStrong}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.lg,
    marginBottom: Spacing['2xl'],
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  metaItem: {
    gap: 4,
  },
  onAccent: {
    color: 'rgba(255,255,255,0.78)',
  },
  onAccentStrong: {
    color: '#FFFFFF',
  },
});
