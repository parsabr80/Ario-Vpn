import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ConnectButton } from '@/components/home/ConnectButton';
import { ConnectionStatus } from '@/components/home/ConnectionStatus';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ServerChip } from '@/components/home/ServerChip';
import { StatsRow } from '@/components/home/StatsRow';
import { Screen } from '@/components/ui/Screen';
import { Spacing } from '@/constants/theme';

/** Home — connection dashboard (parent composes feature children). */
export default function HomeScreen() {
  return (
    <Screen scroll>
      <HomeHeader />
      <ConnectionStatus />
      <View style={styles.focus}>
        <ConnectButton />
      </View>
      <ServerChip />
      <StatsRow />
    </Screen>
  );
}

const styles = StyleSheet.create({
  focus: {
    marginBottom: Spacing.sm,
  },
});
