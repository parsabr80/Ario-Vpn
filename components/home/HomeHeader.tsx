import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Spacing } from '@/constants/theme';
import { useVpn } from '@/context/vpn-context';

export function HomeHeader() {
  const { subscription } = useVpn();
  const active = subscription.status === 'active' || subscription.status === 'trial';

  return (
    <View style={styles.row}>
      <View>
        <AppText variant="micro" tone="muted">
          ARIO VPN
        </AppText>
        <AppText variant="title">Secure Connection</AppText>
      </View>
      <Badge
        label={active ? 'Premium' : 'Expired'}
        tone={active ? 'tint' : 'danger'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing['2xl'],
  },
});
