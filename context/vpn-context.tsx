import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { MOCK_SERVERS, MOCK_SUBSCRIPTION, MOCK_USER } from '@/constants/mock-data';
import type {
  ConnectionStats,
  ConnectionStatus,
  UserProfile,
  UserSubscription,
  VpnServer,
} from '@/types/vpn';

interface VpnContextValue {
  status: ConnectionStatus;
  selectedServer: VpnServer;
  servers: VpnServer[];
  stats: ConnectionStats;
  subscription: UserSubscription;
  user: UserProfile;
  selectServer: (server: VpnServer) => void;
  toggleConnection: () => void;
  connect: () => void;
  disconnect: () => void;
}

const defaultStats: ConnectionStats = {
  downloadSpeed: '0 KB/s',
  uploadSpeed: '0 KB/s',
  downloadTotal: '0 MB',
  uploadTotal: '0 MB',
  durationSeconds: 0,
};

const VpnContext = createContext<VpnContextValue | null>(null);

function formatSpeed(kbps: number) {
  if (kbps >= 1024) return `${(kbps / 1024).toFixed(1)} MB/s`;
  return `${kbps.toFixed(0)} KB/s`;
}

function formatData(mb: number) {
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  return `${mb.toFixed(1)} MB`;
}

export function VpnProvider({ children }: { children: React.ReactNode }) {
  const recommended =
    MOCK_SERVERS.find((s) => s.isRecommended && s.available) ?? MOCK_SERVERS[0];

  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [selectedServer, setSelectedServer] = useState<VpnServer>(recommended);
  const [stats, setStats] = useState<ConnectionStats>(defaultStats);

  const downloadAcc = useRef(0);
  const uploadAcc = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speedRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (speedRef.current) clearInterval(speedRef.current);
    timerRef.current = null;
    speedRef.current = null;
  }, []);

  const startLiveStats = useCallback(() => {
    clearTimers();
    downloadAcc.current = 0;
    uploadAcc.current = 0;

    timerRef.current = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        durationSeconds: prev.durationSeconds + 1,
      }));
    }, 1000);

    speedRef.current = setInterval(() => {
      const down = 80 + Math.random() * 420;
      const up = 30 + Math.random() * 140;
      downloadAcc.current += down / 1024;
      uploadAcc.current += up / 1024;

      setStats((prev) => ({
        ...prev,
        downloadSpeed: formatSpeed(down),
        uploadSpeed: formatSpeed(up),
        downloadTotal: formatData(downloadAcc.current),
        uploadTotal: formatData(uploadAcc.current),
      }));
    }, 1500);
  }, [clearTimers]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const connect = useCallback(() => {
    if (status === 'connecting' || status === 'disconnecting' || status === 'connected') {
      return;
    }
    setStatus('connecting');
    setTimeout(() => {
      setStatus('connected');
      setStats({ ...defaultStats });
      startLiveStats();
    }, 1600);
  }, [startLiveStats, status]);

  const disconnect = useCallback(() => {
    if (status === 'disconnecting' || status === 'disconnected' || status === 'connecting') {
      return;
    }
    setStatus('disconnecting');
    clearTimers();
    setTimeout(() => {
      setStatus('disconnected');
      setStats(defaultStats);
    }, 900);
  }, [clearTimers, status]);

  const toggleConnection = useCallback(() => {
    if (status === 'connected') disconnect();
    else if (status === 'disconnected') connect();
  }, [connect, disconnect, status]);

  const selectServer = useCallback(
    (server: VpnServer) => {
      if (!server.available) return;
      setSelectedServer(server);
      if (status === 'connected') {
        setStatus('connecting');
        clearTimers();
        setTimeout(() => {
          setStatus('connected');
          setStats({ ...defaultStats });
          startLiveStats();
        }, 1400);
      }
    },
    [clearTimers, startLiveStats, status]
  );

  const value = useMemo<VpnContextValue>(
    () => ({
      status,
      selectedServer,
      servers: MOCK_SERVERS,
      stats,
      subscription: MOCK_SUBSCRIPTION,
      user: MOCK_USER,
      selectServer,
      toggleConnection,
      connect,
      disconnect,
    }),
    [
      status,
      selectedServer,
      stats,
      selectServer,
      toggleConnection,
      connect,
      disconnect,
    ]
  );

  return <VpnContext.Provider value={value}>{children}</VpnContext.Provider>;
}

export function useVpn() {
  const ctx = useContext(VpnContext);
  if (!ctx) throw new Error('useVpn must be used within VpnProvider');
  return ctx;
}
