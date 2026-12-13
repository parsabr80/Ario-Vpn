import React from 'react';
import { StyleSheet, View } from 'react-native';

import { StatCard } from '@/components/home/StatCard';
import { Spacing } from '@/constants/theme';
import { useVpn } from '@/context/vpn-context';
import { useTheme } from '@/hooks/use-theme-color';

export function StatsRow() {
  const { stats } = useVpn();
  const { colors } = useTheme();

  return (
    <View style={styles.column}>
      <View style={styles.row}>
        <StatCard
          label="Download"
          value={stats.downloadSpeed}
          icon="arrow-down"
          accent={colors.tint}
        />
        <StatCard
          label="Upload"
          value={stats.uploadSpeed}
          icon="arrow-up"
          accent={colors.warning}
        />
      </View>
      <View style={styles.row}>
        <StatCard
          label="Downloaded"
          value={stats.downloadTotal}
          icon="cloud-download-outline"
          accent={colors.connecting}
        />
        <StatCard
          label="Uploaded"
          value={stats.uploadTotal}
          icon="cloud-upload-outline"
          accent={colors.success}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  column: {
    gap: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
});
