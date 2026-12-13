import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme-color';
import type { SubscriptionPlan } from '@/types/vpn';

export function PlanCard({
  plan,
  selected,
  onSelect,
}: {
  plan: SubscriptionPlan;
  selected: boolean;
  onSelect: (plan: SubscriptionPlan) => void;
}) {
  const { colors } = useTheme();

  return (
    <Card selected={selected} onPress={() => onSelect(plan)} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <AppText variant="subtitle">{plan.name}</AppText>
          <View style={styles.badges}>
            {plan.popular ? <Badge label="Best value" tone="tint" /> : null}
            {plan.savePercent ? (
              <Badge label={`Save ${plan.savePercent}%`} tone="success" />
            ) : null}
          </View>
        </View>
        <View style={styles.price}>
          <AppText variant="title">
            ${plan.price.toFixed(2)}
          </AppText>
          <AppText variant="caption" tone="muted">
            {plan.periodLabel}
          </AppText>
        </View>
      </View>

      <View style={styles.features}>
        {plan.features.map((feature) => (
          <View key={feature} style={styles.feature}>
            <Ionicons name="checkmark-circle" size={16} color={colors.tint} />
            <AppText variant="caption" tone="secondary">
              {feature}
            </AppText>
          </View>
        ))}
      </View>

      <Pressable
        onPress={() => onSelect(plan)}
        style={[
          styles.cta,
          {
            backgroundColor: selected ? colors.tint : colors.backgroundSecondary,
          },
        ]}
      >
        <AppText
          variant="bodyMedium"
          style={{ color: selected ? '#FFFFFF' : colors.text }}
        >
          {selected ? 'Selected' : 'Choose plan'}
        </AppText>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    gap: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  titleBlock: {
    flex: 1,
    gap: Spacing.sm,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  price: {
    alignItems: 'flex-end',
  },
  features: {
    gap: Spacing.sm,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  cta: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: 12,
  },
});
