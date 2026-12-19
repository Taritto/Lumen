import type { CurrencyCode, CustomerDetails, OrderItem, StoreConfig } from '../types/store';

export function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatMoney(
  priceUsd: number,
  currency: CurrencyCode,
  exchangeRateArs: number,
): string {
  if (currency === 'USD') {
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(priceUsd));
    return `USD ${formatted}`;
  }

  const amountArs = Math.round(priceUsd * exchangeRateArs);
  const formatted = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amountArs);
  return `ARS ${formatted}`;
}

export function formatTimestamp(date: Date): string {
  const year = date.getFullYear();
  const month = padTwoDigits(date.getMonth() + 1);
  const day = padTwoDigits(date.getDate());
  const hours = padTwoDigits(date.getHours());
  const minutes = padTwoDigits(date.getMinutes());
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = padTwoDigits(date.getMonth() + 1);
  const day = padTwoDigits(date.getDate());
  return `${year}-${month}-${day}`;
}

export function computePriceDeltaPercent(current: number, previous: number | undefined): number | null {
  if (previous === undefined || previous <= 0) {
    return null;
  }
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export function buildWhatsAppCheckoutUrl(params: {
  store: StoreConfig;
  orderId: string;
  items: OrderItem[];
  currency: CurrencyCode;
  totalUsd: number;
  customer: CustomerDetails;
}): string {
  const { store, orderId, items, currency, totalUsd, customer } = params;

  const lines: string[] = [
    `PEDIDO ${orderId} — ${store.name}`,
    '--------------------------------',
    ...items.map((item) => {
      const lineSubtotal = formatMoney(
        item.unitPriceUsd * item.quantity,
        currency,
        store.exchangeRateArs,
      );
      return `• [${item.sku}] ${item.name} × ${item.quantity} — ${lineSubtotal}`;
    }),
    '--------------------------------',
    `MONEDA: ${currency}${currency === 'ARS' ? ` (Ref. 1 USD = ${store.exchangeRateArs} ARS)` : ''}`,
    `TOTAL: ${formatMoney(totalUsd, currency, store.exchangeRateArs)}`,
  ];

  const customerLines: string[] = [];
  if (customer.name.trim()) {
    customerLines.push(`CLIENTE: ${customer.name.trim()}`);
  }
  if (customer.location.trim()) {
    customerLines.push(`LOCALIDAD: ${customer.location.trim()}`);
  }
  if (customer.notes.trim()) {
    customerLines.push(`NOTAS: ${customer.notes.trim()}`);
  }

  if (customerLines.length > 0) {
    lines.push('--------------------------------', ...customerLines);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${store.whatsappPhone}?text=${encoded}`;
}
