import React from 'react';
import { StyleSheet, View } from 'react-native';

import { PlanList } from '@/components/subscription/PlanList';
import { SubscriptionStatusCard } from '@/components/subscription/SubscriptionStatusCard';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { Spacing } from '@/constants/theme';

/** Subscription — status, quotas, and plans. */
export default function SubscriptionScreen() {
  return (
    <Screen scroll>
      <View style={styles.header}>
        <AppText variant="micro" tone="muted">
          SUBSCRIPTION
        </AppText>
        <AppText variant="title">Your plan</AppText>
      </View>
      <SubscriptionStatusCard />
      <PlanList />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
  },
});
