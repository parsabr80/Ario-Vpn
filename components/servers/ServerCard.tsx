import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { COUNTRY_FLAG } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme-color';
import type { VpnServer } from '@/types/vpn';
import { loadLabel, pingTone } from '@/utils/format';

export function ServerCard({
  server,
  selected,
  onSelect,
}: {
  server: VpnServer;
  selected: boolean;
  onSelect: (server: VpnServer) => void;
}) {
  const { colors } = useTheme();
  const flag = COUNTRY_FLAG[server.countryCode] ?? '🌐';
  const tone = pingTone(server.ping);
  const pingColor =
    tone === 'good' ? colors.success : tone === 'ok' ? colors.warning : colors.danger;

  return (
    <Card
      selected={selected}
      onPress={server.available ? () => onSelect(server) : undefined}
      style={[styles.card, !server.available && styles.disabled]}
    >
      <View style={styles.main}>
        <AppText variant="title" style={styles.flag}>
          {flag}
        </AppText>
        <View style={styles.copy}>
          <View style={styles.titleRow}>
            <AppText variant="bodyMedium">
              {server.city}
            </AppText>
            {selected ? <Ionicons name="checkmark-circle" size={18} color={colors.tint} /> : null}
          </View>
          <AppText variant="caption" tone="muted">
            {server.country} · Load {loadLabel(server.load)}
          </AppText>
          <View style={styles.badges}>
            {server.isRecommended ? <Badge label="Fastest" tone="tint" /> : null}
            {server.isPremium ? <Badge label="Premium" tone="warning" /> : null}
            {!server.available ? <Badge label="Unavailable" tone="neutral" /> : null}
          </View>
        </View>
        <View style={styles.ping}>
          <AppText variant="bodyMedium" style={{ color: pingColor }}>
            {server.ping}
          </AppText>
          <AppText variant="micro" tone="muted">
            ms
          </AppText>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  disabled: {
    opacity: 0.55,
  },
  main: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  flag: {
    lineHeight: 34,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: 2,
  },
  ping: {
    alignItems: 'flex-end',
    minWidth: 44,
  },
});
