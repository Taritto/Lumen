import type { CustomerDetails, OrderItem, StoreConfig } from '../types/store';

export function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

/** Formatea un monto en pesos argentinos: $ 504.000 */
export function formatMoney(amount: number): string {
  const formatted = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `$ ${formatted}`;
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

export function buildWhatsAppUrl(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppCheckoutUrl(params: {
  store: StoreConfig;
  orderId: string;
  items: OrderItem[];
  total: number;
  customer: CustomerDetails;
}): string {
  const { store, orderId, items, total, customer } = params;

  const lines: string[] = [
    `Pedido ${orderId} — ${store.name}`,
    '',
    ...items.map(
      (item) =>
        `• ${item.name} (${item.sku}) × ${item.quantity} — ${formatMoney(
          item.unitPrice * item.quantity,
        )}`,
    ),
    '',
    `Total: ${formatMoney(total)}`,
  ];

  const customerLines: string[] = [];
  if (customer.name.trim()) {
    customerLines.push(`Nombre: ${customer.name.trim()}`);
  }
  if (customer.phone.trim()) {
    customerLines.push(`Teléfono: ${customer.phone.trim()}`);
  }
  customerLines.push(`Entrega: ${customer.delivery}`);
  if (customer.location.trim()) {
    customerLines.push(`Localidad: ${customer.location.trim()}`);
  }
  customerLines.push(`Pago: ${customer.payment}`);
  if (customer.notes.trim()) {
    customerLines.push(`Nota: ${customer.notes.trim()}`);
  }

  if (customerLines.length > 0) {
    lines.push('', ...customerLines);
  }

  return buildWhatsAppUrl(store.whatsappPhone, lines.join('\n'));
}
