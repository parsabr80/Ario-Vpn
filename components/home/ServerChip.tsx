import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { AppText } from '@/components/ui/AppText';
import { COUNTRY_FLAG } from '@/constants/mock-data';
import { Radius, Spacing } from '@/constants/theme';
import { useVpn } from '@/context/vpn-context';
import { useTheme } from '@/hooks/use-theme-color';

export function ServerChip() {
  const { selectedServer, status } = useVpn();
  const { colors } = useTheme();
  const router = useRouter();
  const flag = COUNTRY_FLAG[selectedServer.countryCode] ?? '🌐';

  return (
    <Pressable
      onPress={() => router.push('/servers')}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={styles.left}>
        <AppText variant="title" style={styles.flag}>
          {flag}
        </AppText>
        <View style={styles.copy}>
          <AppText variant="bodyMedium">
            {selectedServer.city}, {selectedServer.country}
          </AppText>
          <AppText variant="caption" tone="muted">
            {status === 'connected' ? 'Current server' : 'Tap to change'} · {selectedServer.ping}{' '}
            ms
          </AppText>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: Radius.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing['2xl'],
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  flag: {
    lineHeight: 32,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
});
