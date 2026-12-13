export type ConnectionStatus =
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'disconnecting';

export type ServerLoad = 'low' | 'medium' | 'high';

export interface VpnServer {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  city: string;
  ping: number;
  load: ServerLoad;
  isRecommended?: boolean;
  isPremium?: boolean;
  available: boolean;
}

export type PlanId = 'monthly' | 'quarterly' | 'yearly';

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  price: number;
  currency: string;
  periodLabel: string;
  months: number;
  features: string[];
  popular?: boolean;
  savePercent?: number;
}

export interface UserSubscription {
  planId: PlanId;
  planName: string;
  status: 'active' | 'expired' | 'trial';
  expiresAt: string;
  remainingDays: number;
  trafficUsedGb: number;
  trafficLimitGb: number | null;
  deviceLimit: number;
  devicesUsed: number;
}

export interface ConnectionStats {
  downloadSpeed: string;
  uploadSpeed: string;
  downloadTotal: string;
  uploadTotal: string;
  durationSeconds: number;
}

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  accountId: string;
}
