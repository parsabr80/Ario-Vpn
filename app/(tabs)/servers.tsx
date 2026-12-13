import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ServerList } from '@/components/servers/ServerList';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { Spacing } from '@/constants/theme';

/** Servers — selection, search, latency & load. */
export default function ServersScreen() {
  return (
    <Screen padded={false} style={styles.screen}>
      <View style={styles.header}>
        <AppText variant="micro" tone="muted">
          SERVERS
        </AppText>
        <AppText variant="title">Choose location</AppText>
        <AppText variant="caption" tone="secondary" style={styles.sub}>
          Pick a server by ping, load, or region
        </AppText>
      </View>
      <View style={styles.list}>
        <ServerList />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  sub: {
    marginTop: Spacing.xs,
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
});
