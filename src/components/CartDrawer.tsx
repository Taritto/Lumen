import { useEffect, useState } from 'react';
import type {
  CartItem,
  CurrencyCode,
  CustomerDetails,
  Product,
  StoreConfig,
} from '../types/store';
import { formatMoney, padTwoDigits } from '../utils/format';

interface CheckoutConfirmation {
  orderId: string;
  whatsappUrl: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  store: StoreConfig;
  products: Product[];
  cartItems: CartItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQuantity: (sku: string, delta: number) => void;
  onRemoveItem: (sku: string) => void;
  onCheckout: (customer: CustomerDetails) => CheckoutConfirmation;
  onGoToSellerView: () => void;
}

export function CartDrawer({
  isOpen,
  store,
  products,
  cartItems,
  currency,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onGoToSellerView,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    location: '',
    notes: '',
  });
  const [confirmation, setConfirmation] = useState<CheckoutConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const productMap = new Map(products.map((product) => [product.sku, product]));
  const detailedItems = cartItems
    .map((item) => {
      const product = productMap.get(item.sku);
      if (!product) {
        return null;
      }
      return {
        product,
        quantity: item.quantity,
      };
    })
    .filter((entry): entry is { product: Product; quantity: number } => entry !== null);

  const totalUnits = detailedItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotalUsd = detailedItems.reduce(
    (sum, entry) => sum + entry.product.priceUsd * entry.quantity,
    0,
  );

  const handleConfirmWhatsApp = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (detailedItems.length === 0) {
      return;
    }
    const result = onCheckout(customer);
    setConfirmation(result);
    setCustomer({ name: '', location: '', notes: '' });
    window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
    >
      {/* Scrim plano sin blur */}
      <button
        type="button"
        aria-label="Cerrar carrito"
        onClick={onClose}
        className="flex-1 cursor-default bg-[#0E0E0D]/55"
      />

      {/* Panel derecho: fondo --bg-elevated, borde izquierdo 1px */}
      <aside className="theme-surface-transition flex h-full w-full max-w-md flex-col border-l border-hairline bg-elevated text-ink">
        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-editorial text-2xl text-ink">Tu carrito</h2>
            <span className="mono-meta text-[11px] text-muted">
              {padTwoDigits(totalUnits)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mono-meta text-[11px] text-muted transition-colors duration-150 hover:text-ink"
          >
            [ CERRAR X ]
          </button>
        </div>

        {/* Guía breve de 1 línea */}
        <div className="border-b border-hairline bg-surface px-6 py-2.5">
          <p className="text-xs text-muted">
            Revisá tus productos y tocá el botón para pedir por WhatsApp.
          </p>
        </div>

        {/* Contenido scrollable */}
        <div className="flex-1 overflow-y-auto">
          {confirmation && detailedItems.length === 0 ? (
            <div className="border-b border-hairline bg-surface p-6">
              <p className="mono-meta text-[11px] text-accent">
                PEDIDO GUARDADO · {confirmation.orderId}
              </p>
              <p className="mt-2 font-editorial text-3xl text-ink">
                Listo para enviar por WhatsApp
              </p>
              <p className="mt-2 text-sm text-muted">
                Ya quedó registrado en el panel de ventas. Si no se abrió WhatsApp, tocá el botón
                de abajo.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-meta border border-ink bg-ink px-4 py-2.5 text-center text-[11px] text-surface transition-colors duration-150 hover:bg-surface hover:text-ink"
                >
                  [ ABRIR WHATSAPP ]
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToSellerView();
                  }}
                  className="mono-meta border border-hairline bg-elevated px-4 py-2.5 text-[11px] text-ink transition-colors duration-150 hover:border-ink"
                >
                  [ VER EN PEDIDOS ]
                </button>
              </div>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="px-6 py-14">
              <p className="font-editorial text-3xl text-ink">Tu carrito está vacío</p>
              <p className="mt-2 text-sm text-muted">
                Elegí una lámpara del catálogo y tocá Agregar para armar tu pedido.
              </p>
            </div>
          ) : (
            <>
              {/* Lista de ítems */}
              <ul className="divide-y divide-hairline border-b border-hairline">
                {detailedItems.map(({ product, quantity }) => (
                  <li key={product.sku} className="bg-elevated px-6 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-ink">{product.name}</p>
                        <p className="mono-meta mt-0.5 text-[10px] text-muted">
                          {product.sku} ·{' '}
                          {formatMoney(product.priceUsd, currency, store.exchangeRateArs)} C/U
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.sku)}
                        aria-label={`Quitar ${product.name}`}
                        className="mono-meta text-[10px] text-muted hover:text-ink"
                      >
                        [ X ]
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Control de cantidad [- 1 +] */}
                      <div className="mono-num inline-flex items-center border border-hairline bg-surface text-xs">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.sku, -1)}
                          aria-label={`Restar una unidad de ${product.name}`}
                          className="px-2.5 py-1 text-muted hover:bg-elevated hover:text-ink"
                        >
                          -
                        </button>
                        <span className="border-x border-hairline px-3 py-1 text-ink">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.sku, 1)}
                          aria-label={`Sumar una unidad de ${product.name}`}
                          className="px-2.5 py-1 text-muted hover:bg-elevated hover:text-ink"
                        >
                          +
                        </button>
                      </div>

                      <span className="mono-num text-xs font-medium text-ink">
                        {formatMoney(
                          product.priceUsd * quantity,
                          currency,
                          store.exchangeRateArs,
                        )}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Subtotal y datos opcionales */}
              <form id="whatsapp-checkout-form" onSubmit={handleConfirmWhatsApp} className="p-6">
                <div className="border-b border-hairline pb-4">
                  <div className="flex items-baseline justify-between">
                    <span className="mono-meta text-[11px] text-muted">TOTAL ({currency})</span>
                    <span className="mono-num text-lg font-medium text-ink">
                      {formatMoney(subtotalUsd, currency, store.exchangeRateArs)}
                    </span>
                  </div>
                  <p className="mono-meta mt-1 text-[10px] text-muted">
                    {currency === 'ARS'
                      ? `${formatMoney(subtotalUsd, 'USD', store.exchangeRateArs)} · 1 USD = ${store.exchangeRateArs} ARS`
                      : `${formatMoney(subtotalUsd, 'ARS', store.exchangeRateArs)} · 1 USD = ${store.exchangeRateArs} ARS`}
                  </p>
                </div>

                <div className="mt-5 space-y-3.5">
                  <p className="mono-meta text-[10px] text-muted">TUS DATOS (OPCIONALES)</p>

                  <div>
                    <label htmlFor="cart-customer-name" className="mono-meta block text-[10px] text-muted">
                      NOMBRE
                    </label>
                    <input
                      id="cart-customer-name"
                      type="text"
                      value={customer.name}
                      onChange={(event) =>
                        setCustomer((prev) => ({ ...prev, name: event.target.value }))
                      }
                      placeholder="Tu nombre"
                      className="mt-1 w-full border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cart-customer-location"
                      className="mono-meta block text-[10px] text-muted"
                    >
                      BARRIO O CIUDAD
                    </label>
                    <input
                      id="cart-customer-location"
                      type="text"
                      value={customer.location}
                      onChange={(event) =>
                        setCustomer((prev) => ({ ...prev, location: event.target.value }))
                      }
                      placeholder="Ej. Palermo, CABA"
                      className="mt-1 w-full border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="cart-customer-notes" className="mono-meta block text-[10px] text-muted">
                      COMENTARIOS
                    </label>
                    <textarea
                      id="cart-customer-notes"
                      rows={2}
                      value={customer.notes}
                      onChange={(event) =>
                        setCustomer((prev) => ({ ...prev, notes: event.target.value }))
                      }
                      placeholder="Horario de entrega o consulta..."
                      className="mt-1 w-full resize-none border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer CTA */}
        {detailedItems.length > 0 && (
          <div className="border-t border-hairline bg-surface p-6">
            <button
              type="submit"
              form="whatsapp-checkout-form"
              className="mono-meta w-full border border-ink bg-ink px-4 py-3.5 text-[11px] text-surface transition-colors duration-150 hover:bg-surface hover:text-ink"
            >
              [ PEDIR POR WHATSAPP ]
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
