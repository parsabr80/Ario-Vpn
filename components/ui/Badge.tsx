import React from "react";
import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme-color";

type BadgeTone = "tint" | "success" | "warning" | "danger" | "neutral";

export function Badge({
  label,
  tone = "tint",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const { colors, isDark } = useTheme();

  const map: Record<BadgeTone, { bg: string; fg: string }> = {
    tint: { bg: colors.tintSoft, fg: colors.tint },
    success: { bg: isDark ? "#064E3B" : "#D1FAE5", fg: colors.success },
    warning: { bg: isDark ? "#78350F" : "#FEF3C7", fg: colors.warning },
    danger: { bg: isDark ? "#7F1D1D" : "#FEE2E2", fg: colors.danger },
    neutral: { bg: colors.backgroundSecondary, fg: colors.textSecondary },
  };

  const { bg, fg } = map[tone];

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <AppText variant="micro" style={{ color: fg }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    alignSelf: "flex-start",
  },
});
