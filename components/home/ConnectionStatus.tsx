import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Spacing } from '@/constants/theme';
import { useVpn } from '@/context/vpn-context';
import { useTheme } from '@/hooks/use-theme-color';
import type { ConnectionStatus as Status } from '@/types/vpn';
import { formatDuration } from '@/utils/format';

const STATUS_COPY: Record<Status, string> = {
  disconnected: 'Disconnected',
  connecting: 'Connecting…',
  connected: 'Connected',
  disconnecting: 'Disconnecting…',
};

export function ConnectionStatus() {
  const { status, stats } = useVpn();
  const { colors } = useTheme();
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (status === 'connecting' || status === 'disconnecting') {
      pulse.value = withRepeat(withTiming(0.35, { duration: 700 }), -1, true);
    } else {
      pulse.value = withTiming(1, { duration: 200 });
    }
  }, [pulse, status]);

  const dotStyle = useAnimatedStyle(() => ({ opacity: pulse.value }));

  const tone =
    status === 'connected'
      ? colors.success
      : status === 'disconnected'
        ? colors.textMuted
        : colors.connecting;

  return (
    <View style={styles.wrap}>
      <View style={styles.statusRow}>
        <Animated.View style={[styles.dot, { backgroundColor: tone }, dotStyle]} />
        <AppText variant="subtitle" style={{ color: tone }}>
          {STATUS_COPY[status]}
        </AppText>
      </View>
      {status === 'connected' ? (
        <AppText variant="mono" tone="secondary" style={styles.timer}>
          {formatDuration(stats.durationSeconds)}
        </AppText>
      ) : (
        <AppText variant="caption" tone="muted" style={styles.timer}>
          Tap the button to secure your traffic
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  timer: {
    letterSpacing: 0.5,
  },
});
