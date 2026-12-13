import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import Constants from 'expo-constants';

import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { SettingsRow } from '@/components/profile/SettingsRow';
import { SettingsSection } from '@/components/profile/SettingsSection';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { SwitchRow } from '@/components/ui/SwitchRow';
import { Spacing } from '@/constants/theme';
import {
  useThemePreference,
  type ThemePreference,
} from '@/context/theme-preference';

/** Profile — account, preferences, and app info. */
export default function ProfileScreen() {
  const { preference, setPreference } = useThemePreference();
  const [autoConnect, setAutoConnect] = useState(true);
  const [autoServer, setAutoServer] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <Screen scroll>
      <View style={styles.header}>
        <AppText variant="micro" tone="muted">
          PROFILE
        </AppText>
        <AppText variant="title">Account & settings</AppText>
      </View>

      <ProfileHeader />

      <SettingsSection title="Appearance">
        <AppText variant="bodyMedium" style={styles.themeLabel}>
          Theme
        </AppText>
        <SegmentedControl<ThemePreference>
          value={preference}
          onChange={setPreference}
          options={[
            { label: 'System', value: 'system' },
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ]}
        />
      </SettingsSection>

      <SettingsSection title="Connection">
        <SwitchRow
          title="Auto-connect on launch"
          subtitle="Connect when the app opens"
          value={autoConnect}
          onValueChange={setAutoConnect}
        />
        <SwitchRow
          title="Automatic server selection"
          subtitle="Prefer the fastest available server"
          value={autoServer}
          onValueChange={setAutoServer}
        />
        <SwitchRow
          title="Connection notifications"
          subtitle="Status alerts on connect / disconnect"
          value={notifications}
          onValueChange={setNotifications}
        />
      </SettingsSection>

      <SettingsSection title="Account">
        <SettingsRow
          icon="language-outline"
          title="Language"
          value="English"
          onPress={() => Alert.alert('Language', 'Localization coming soon.')}
          showDivider
        />
        <SettingsRow
          icon="information-circle-outline"
          title="About Ario VPN"
          value={`v${version}`}
          onPress={() =>
            Alert.alert('Ario VPN', `Version ${version}\nSecure. Fast. Simple.`)
          }
          showDivider
        />
        <SettingsRow
          icon="log-out-outline"
          title="Log out"
          danger
          onPress={() =>
            Alert.alert('Log out', 'UI only for now — auth will wire later.')
          }
        />
      </SettingsSection>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
  },
  themeLabel: {
    marginBottom: Spacing.md,
  },
});
