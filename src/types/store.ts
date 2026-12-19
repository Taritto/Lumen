export type ThemeMode = 'gallery' | 'nocturne';

export type CurrencyCode = 'ARS' | 'USD';

export type AppView = 'client' | 'seller';

export type OrderStatus = 'NUEVO' | 'COORDINANDO' | 'CERRADO';

export type LightingType =
  | 'COLGANTES'
  | 'APLIQUES'
  | 'DE PIE'
  | 'SOBREMESA'
  | 'PLAFONES'
  | 'EXTERIOR';

export const LIGHTING_TYPES: readonly LightingType[] = [
  'COLGANTES',
  'APLIQUES',
  'DE PIE',
  'SOBREMESA',
  'PLAFONES',
  'EXTERIOR',
] as const;

export interface ThemeTokens {
  bgSurface: string;
  bgElevated: string;
  textPrimary: string;
  textMuted: string;
  borderHairline: string;
  accent: string;
}

export interface PriceHistoryEntry {
  date: string;
  priceUsd: number;
}

export interface Product {
  sku: string;
  name: string;
  lightingType: LightingType;
  priceUsd: number;
  specs: [string, string];
  imageDay: string;
  imageNight?: string;
  priceHistory: PriceHistoryEntry[];
}

export interface HeroContent {
  indexLabel: string;
  title: string;
  subtitle: string;
  featuredSku: string;
  imageDay: string;
  imageNight?: string;
  imageAlt: string;
}

export interface StoreConfig {
  id: string;
  name: string;
  tagline: string;
  whatsappPhone: string;
  exchangeRateArs: number;
  lightingTypes: readonly LightingType[];
  themes: Record<ThemeMode, ThemeTokens>;
  hero: HeroContent;
  products: Product[];
}

export interface CartItem {
  sku: string;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  location: string;
  notes: string;
}

export interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  unitPriceUsd: number;
}

export interface Order {
  id: string;
  createdAt: string;
  currency: CurrencyCode;
  exchangeRateArs: number;
  items: OrderItem[];
  totalUsd: number;
  customer: CustomerDetails;
  status: OrderStatus;
}

export interface SyncLog {
  timestamp: string;
  updatedSkus: number;
  deltaPercent: number;
}
