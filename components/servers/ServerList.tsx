import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { ServerCard } from '@/components/servers/ServerCard';
import { AppText } from '@/components/ui/AppText';
import { SearchInput } from '@/components/ui/SearchInput';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Spacing } from '@/constants/theme';
import { useVpn } from '@/context/vpn-context';
import type { VpnServer } from '@/types/vpn';

type Filter = 'all' | 'fast' | 'available';

export function ServerList() {
  const { servers, selectedServer, selectServer } = useVpn();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return servers
      .filter((s) => {
        if (filter === 'available' && !s.available) return false;
        if (filter === 'fast' && s.ping >= 60) return false;
        if (!q) return true;
        return (
          s.city.toLowerCase().includes(q) ||
          s.country.toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.ping - b.ping);
  }, [filter, query, servers]);

  const onSelect = (server: VpnServer) => selectServer(server);

  return (
    <View style={styles.root}>
      <SearchInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search country or city"
      />
      <View style={styles.filter}>
        <SegmentedControl
          value={filter}
          onChange={setFilter}
          options={[
            { label: 'All', value: 'all' },
            { label: 'Fast', value: 'fast' },
            { label: 'Online', value: 'available' },
          ]}
        />
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <AppText tone="muted" center style={styles.empty}>
            No servers match your search
          </AppText>
        }
        renderItem={({ item }) => (
          <ServerCard
            server={item}
            selected={item.id === selectedServer.id}
            onSelect={onSelect}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  filter: {
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  list: {
    paddingBottom: Spacing['4xl'],
  },
  empty: {
    marginTop: Spacing['3xl'],
  },
});
