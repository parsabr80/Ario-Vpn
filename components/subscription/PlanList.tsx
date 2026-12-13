import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { PlanCard } from '@/components/subscription/PlanCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MOCK_PLANS } from '@/constants/mock-data';
import { useVpn } from '@/context/vpn-context';
import type { SubscriptionPlan } from '@/types/vpn';

export function PlanList() {
  const { subscription } = useVpn();
  const [selectedId, setSelectedId] = useState(subscription.planId);

  const onSelect = (plan: SubscriptionPlan) => setSelectedId(plan.id);

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Available plans" />
      {MOCK_PLANS.map((plan) => (
        <PlanCard
          key={plan.id}
          plan={plan}
          selected={plan.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
});
