// ConnectButton: دکمه‌ی اصلی اتصال/قطع VPN؛ مناسب داشبورد Home به‌عنوان تنها کنترل اصلی اتصال، با انیمیشن چهار وضعیت (connect / connecting / connected / disconnecting)
import React, { useEffect, useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  cancelAnimation,
  Easing,
  FadeIn,
  interpolate,
  interpolateColor,
  SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { AppText } from "@/components/ui/AppText";
import { Shadows } from "@/constants/theme";
import { useVpn } from "@/context/vpn-context";
import { useTheme } from "@/hooks/use-theme-color";

const SIZE = 196;
const AREA = SIZE * 1.5; // جا برای بزرگ شدن حلقه‌ها بدون clip شدن

const LABELS = {
  disconnected: "Connect",
  connecting: "Connecting",
  connected: "Disconnect",
  disconnecting: "Stopping",
} as const;

type RingProps = {
  pulse: SharedValue<number>;
  connectedP: SharedValue<number>;
  offset: number;
  idleColor: string;
  connectedColor: string;
};

function PulseRing({
  pulse,
  connectedP,
  offset,
  idleColor,
  connectedColor,
}: RingProps) {
  const style = useAnimatedStyle(() => {
    const p = (pulse.value + offset) % 1;
    return {
      opacity: interpolate(p, [0, 1], [0.5, 0]),
      borderColor: interpolateColor(
        connectedP.value,
        [0, 1],
        [idleColor, connectedColor],
      ),
      transform: [{ scale: interpolate(p, [0, 1], [1, 1.45]) }],
    };
  });

  return <Animated.View pointerEvents="none" style={[styles.ring, style]} />;
}

export function ConnectButton() {
  const { status, toggleConnection } = useVpn();
  const { colors } = useTheme();
  const reduceMotion = useReducedMotion();

  const connected = status === "connected";
  const busy = status === "connecting" || status === "disconnecting";

  const press = useSharedValue(1);
  const pulse = useSharedValue(0);
  const ringsP = useSharedValue(0); // نمایش حلقه‌ها
  const connectedP = useSharedValue(0); // 0 = قطع، 1 = وصل
  const busyP = useSharedValue(0); // نمایش کمان چرخان
  const spin = useSharedValue(0);

  // تغییر نرم بین وضعیت‌ها
  useEffect(() => {
    connectedP.value = withTiming(connected ? 1 : 0, { duration: 500 });
    busyP.value = withTiming(busy ? 1 : 0, { duration: 250 });
    ringsP.value = withTiming(connected || busy ? 1 : 0, { duration: 400 });
  }, [connected, busy, connectedP, busyP, ringsP]);

  // پالس حلقه‌ها: سریع‌تر هنگام connecting، آرام هنگام connected
  useEffect(() => {
    cancelAnimation(pulse);
    pulse.value = 0;
    if (reduceMotion || !(connected || busy)) return;
    pulse.value = withRepeat(
      withTiming(1, {
        duration: busy ? 1400 : 2800,
        easing: Easing.out(Easing.quad),
      }),
      -1,
      false,
    );
  }, [connected, busy, reduceMotion, pulse]);

  // کمان چرخان هنگام connecting/disconnecting
  useEffect(() => {
    cancelAnimation(spin);
    spin.value = 0;
    if (!busy) return;
    spin.value = withRepeat(
      withTiming(1, { duration: 900, easing: Easing.linear }),
      -1,
      false,
    );
  }, [busy, spin]);

  // هپتیک موفقیت هنگام اتصال کامل
  const prevStatus = useRef(status);
  useEffect(() => {
    if (prevStatus.current !== status && connected) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    prevStatus.current = status;
  }, [status, connected]);

  const onPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleConnection();
  };

  const ringsStyle = useAnimatedStyle(() => ({ opacity: ringsP.value }));
  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: press.value }],
  }));
  const connectedLayerStyle = useAnimatedStyle(() => ({
    opacity: connectedP.value,
  }));
  const powerIconStyle = useAnimatedStyle(() => ({
    opacity: (1 - connectedP.value) * (1 - busyP.value * 0.6),
  }));
  const shieldIconStyle = useAnimatedStyle(() => ({
    opacity: connectedP.value * (1 - busyP.value * 0.6),
  }));
  const spinnerStyle = useAnimatedStyle(() => ({
    opacity: busyP.value,
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));

  const label = LABELS[status];

  return (
    <View style={styles.area}>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, styles.center, ringsStyle]}
      >
        {[0, 0.5].map((offset) => (
          <PulseRing
            key={offset}
            offset={offset}
            pulse={pulse}
            connectedP={connectedP}
            idleColor={colors.tint}
            connectedColor={colors.danger}
          />
        ))}
      </Animated.View>

      <Animated.View style={[Shadows.glow, buttonStyle]}>
        <Pressable
          onPress={onPress}
          onPressIn={() =>
            (press.value = withSpring(0.94, { damping: 15, stiffness: 300 }))
          }
          onPressOut={() =>
            (press.value = withSpring(1, { damping: 10, stiffness: 180 }))
          }
          disabled={busy}
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ busy, disabled: busy }}
          style={styles.button}
        >
          <LinearGradient
            colors={[colors.gradientStart, colors.gradientEnd]}
            style={StyleSheet.absoluteFill}
          />
          <Animated.View style={[StyleSheet.absoluteFill, connectedLayerStyle]}>
            <LinearGradient
              colors={[
                colors.disconnectGradientStart,
                colors.disconnectGradientEnd,
              ]}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
          <LinearGradient
            colors={["rgba(255,255,255,0.22)", "rgba(255,255,255,0)"]}
            style={styles.gloss}
            pointerEvents="none"
          />

          <Animated.View
            style={[styles.spinner, spinnerStyle]}
            pointerEvents="none"
          />

          <View style={styles.content}>
            <View style={styles.iconBox}>
              <Animated.View style={[styles.iconLayer, powerIconStyle]}>
                <Ionicons name="power" size={44} color="#fff" />
              </Animated.View>
              <Animated.View style={[styles.iconLayer, shieldIconStyle]}>
                <Ionicons name="shield-checkmark" size={44} color="#fff" />
              </Animated.View>
            </View>
            <Animated.View key={label} entering={FadeIn.duration(220)}>
              <AppText variant="subtitle" style={styles.label}>
                {label}
              </AppText>
            </Animated.View>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    width: AREA,
    height: AREA,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  center: { alignItems: "center", justifyContent: "center" },
  ring: {
    position: "absolute",
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 2,
  },
  button: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  gloss: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: SIZE / 2,
  },
  spinner: {
    position: "absolute",
    width: SIZE - 20,
    height: SIZE - 20,
    borderRadius: (SIZE - 20) / 2,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.18)",
    borderTopColor: "#fff",
  },
  content: { alignItems: "center", gap: 6 },
  iconBox: { width: 44, height: 44 },
  iconLayer: { position: "absolute" },
  label: { color: "#fff" },
});
