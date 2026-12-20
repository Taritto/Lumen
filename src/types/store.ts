export type ThemeMode = 'gallery' | 'nocturne';

/** Rutas navegables (hash routing: #/, #/catalogo, #/producto/SKU, #/quienes-somos, #/contacto, #/panel). */
export type AppRoute =
  | 'inicio'
  | 'catalogo'
  | 'producto'
  | 'quienes-somos'
  | 'contacto'
  | 'panel';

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
  price: number;
}

export interface Product {
  sku: string;
  name: string;
  lightingType: LightingType;
  /** Precio en pesos argentinos */
  price: number;
  specs: [string, string];
  /** Descripción completa para la vista de detalle */
  description: string;
  material: string;
  dimensions: string;
  lightSource: string;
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

export interface AboutContent {
  title: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
  image: string;
  imageAlt: string;
}

export interface ContactInfo {
  address: string;
  hours: string[];
  email: string;
  instagram: string;
}

export interface StoreConfig {
  id: string;
  name: string;
  tagline: string;
  whatsappPhone: string;
  lightingTypes: readonly LightingType[];
  themes: Record<ThemeMode, ThemeTokens>;
  hero: HeroContent;
  about: AboutContent;
  contact: ContactInfo;
  products: Product[];
}

export interface CartItem {
  sku: string;
  quantity: number;
}

export const DELIVERY_OPTIONS = ['A coordinar', 'Envío a domicilio', 'Retiro'] as const;
export type DeliveryPreference = (typeof DELIVERY_OPTIONS)[number];

export const PAYMENT_OPTIONS = [
  'A coordinar',
  'Transferencia',
  'Mercado Pago',
  'Efectivo',
] as const;
export type PaymentPreference = (typeof PAYMENT_OPTIONS)[number];

export interface CustomerDetails {
  name: string;
  phone: string;
  /** Solo se pide cuando la entrega es a domicilio */
  location: string;
  delivery: DeliveryPreference;
  payment: PaymentPreference;
  notes: string;
}

export interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
  customer: CustomerDetails;
  status: OrderStatus;
}

export interface SyncLog {
  timestamp: string;
  updatedSkus: number;
  deltaPercent: number;
}
