import { useEffect, useRef, useState } from 'react';
import type {
  CartItem,
  CustomerDetails,
  DeliveryPreference,
  PaymentPreference,
  Product,
} from '../types/store';
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from '../types/store';
import { formatMoney } from '../utils/format';
import { routeHref } from '../utils/router';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
} from './Icons';

interface CheckoutConfirmation {
  orderId: string;
  whatsappUrl: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  products: Product[];
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (sku: string, delta: number) => void;
  onRemoveItem: (sku: string) => void;
  onCheckout: (customer: CustomerDetails) => CheckoutConfirmation;
  onGoToSellerView: () => void;
}

/** Pasos del carrito: detalle del pedido → datos del cliente → confirmación. */
type CartStep = 'cart' | 'checkout' | 'done';

const EMPTY_CUSTOMER: CustomerDetails = {
  name: '',
  phone: '',
  location: '',
  delivery: 'A coordinar',
  payment: 'A coordinar',
  notes: '',
};

const fieldClass =
  'mt-1.5 w-full border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none';

const labelClass = 'mono-meta block text-[10px] text-muted';

const primaryButtonClass =
  'mono-meta group flex w-full items-center justify-center gap-3 border border-ink bg-ink px-4 py-3.5 text-[11px] text-surface transition-colors duration-150 hover:bg-surface hover:text-ink';

const secondaryButtonClass =
  'mono-meta flex w-full items-center justify-center gap-3 border border-hairline bg-transparent px-4 py-3.5 text-[11px] text-ink transition-colors duration-150 hover:border-ink';

export function CartDrawer({
  isOpen,
  products,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onGoToSellerView,
}: CartDrawerProps) {
  const [step, setStep] = useState<CartStep>('cart');
  const [customer, setCustomer] = useState<CustomerDetails>(EMPTY_CUSTOMER);
  const [confirmation, setConfirmation] = useState<CheckoutConfirmation | null>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Cada vez que se abre el carrito arranca en el detalle del pedido
  useEffect(() => {
    if (isOpen) {
      setStep('cart');
    }
  }, [isOpen]);

  useEffect(() => {
    if (step === 'checkout') {
      firstFieldRef.current?.focus();
    }
  }, [step]);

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
  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );

  // Si el carrito queda vacío estando en el paso de datos, volvemos al detalle
  const currentStep: CartStep =
    step === 'checkout' && detailedItems.length === 0 ? 'cart' : step;

  const handleConfirm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (detailedItems.length === 0) {
      return;
    }
    const result = onCheckout(customer);
    setConfirmation(result);
    setCustomer(EMPTY_CUSTOMER);
    setStep('done');
    window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const updateCustomer = <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) =>
    setCustomer((prev) => ({ ...prev, [key]: value }));

  const headerTitle =
    currentStep === 'checkout'
      ? 'Confirmá tu pedido'
      : currentStep === 'done'
        ? 'Pedido enviado'
        : 'Tu carrito';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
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
            <h2 className="font-editorial text-2xl text-ink">{headerTitle}</h2>
            {currentStep === 'cart' && detailedItems.length > 0 && (
              <span className="mono-meta text-[11px] text-muted">
                {totalUnits} {totalUnits === 1 ? 'producto' : 'productos'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="flex h-9 w-9 items-center justify-center border border-hairline text-muted transition-colors duration-150 hover:border-ink hover:text-ink"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {/* Indicador de pasos */}
        {currentStep !== 'done' && detailedItems.length > 0 && (
          <ol className="mono-meta grid grid-cols-2 border-b border-hairline bg-surface text-[10px]">
            {[
              { id: 'cart', label: '1 · Detalle del pedido' },
              { id: 'checkout', label: '2 · Tus datos' },
            ].map((item, index) => {
              const isActive = currentStep === item.id;
              return (
                <li
                  key={item.id}
                  aria-current={isActive ? 'step' : undefined}
                  className={`border-b-2 px-6 py-2.5 ${index === 0 ? 'border-r border-r-hairline' : ''} ${
                    isActive ? 'border-b-accent text-ink' : 'border-b-transparent text-muted'
                  }`}
                >
                  {item.label}
                </li>
              );
            })}
          </ol>
        )}

        {/* ───────────── Paso 3: pedido confirmado ───────────── */}
        {currentStep === 'done' && confirmation && (
          <div className="flex-1 overflow-y-auto">
            <div className="border-b border-hairline bg-surface p-6">
              <p className="mono-meta text-[11px] text-accent">
                Pedido guardado · {confirmation.orderId}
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
                  className={primaryButtonClass}
                >
                  Abrir WhatsApp
                  <ArrowRightIcon size={16} />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToSellerView();
                  }}
                  className={secondaryButtonClass}
                >
                  Ver en el panel de pedidos
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ───────────── Paso 1: detalle del pedido ───────────── */}
        {currentStep === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto">
              {detailedItems.length === 0 ? (
                <div className="px-6 py-14">
                  <p className="font-editorial text-3xl text-ink">Tu carrito está vacío</p>
                  <p className="mt-2 text-sm text-muted">
                    Elegí una lámpara del catálogo y tocá Agregar para armar tu pedido.
                  </p>
                  <a
                    href={routeHref('catalogo')}
                    onClick={onClose}
                    className="mono-meta mt-6 inline-flex items-center gap-3 border border-ink px-4 py-2.5 text-[11px] text-ink transition-colors duration-150 hover:bg-ink hover:text-surface"
                  >
                    Ver catálogo
                    <ArrowRightIcon size={16} />
                  </a>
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
                            {product.sku} · {formatMoney(product.price)} c/u
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.sku)}
                          aria-label={`Quitar ${product.name}`}
                          className="text-muted hover:text-ink"
                        >
                          <CloseIcon size={14} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        {/* Control de cantidad [- 1 +] */}
                        <div className="mono-num inline-flex items-center border border-hairline bg-surface text-xs">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.sku, -1)}
                            aria-label={`Restar una unidad de ${product.name}`}
                            className="px-2 py-1.5 text-muted hover:bg-elevated hover:text-ink"
                          >
                            <MinusIcon size={12} />
                          </button>
                          <span className="border-x border-hairline px-3 py-1 text-ink">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.sku, 1)}
                            aria-label={`Sumar una unidad de ${product.name}`}
                            className="px-2 py-1.5 text-muted hover:bg-elevated hover:text-ink"
                          >
                            <PlusIcon size={12} />
                          </button>
                        </div>

                        <span className="mono-num text-xs font-medium text-ink">
                          {formatMoney(product.price * quantity)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
                </>
              )}
            </div>

            {detailedItems.length > 0 && (
              <div className="border-t border-hairline bg-surface p-6">
                <div className="mb-5 flex items-baseline justify-between">
                  <span className="mono-meta text-[11px] text-muted">Total</span>
                  <span className="mono-num text-lg font-medium text-ink">
                    {formatMoney(subtotal)}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className={primaryButtonClass}
                  >
                    Continuar con el pedido
                    <ArrowRightIcon
                      size={16}
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </button>
                  <button type="button" onClick={onClose} className={secondaryButtonClass}>
                    Seguir comprando
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ───────────── Paso 2: datos del cliente ───────────── */}
        {currentStep === 'checkout' && (
          <>
            <div className="flex-1 overflow-y-auto">
              <form id="checkout-form" onSubmit={handleConfirm} className="space-y-5 p-6">
                {/* Resumen corto del pedido */}
                <ul className="space-y-1 border-b border-hairline pb-5 text-sm text-ink">
                  {detailedItems.map(({ product, quantity }) => (
                    <li key={product.sku} className="flex items-baseline justify-between gap-3">
                      <span>
                        {product.name}
                        <span className="mono-num ml-1.5 text-muted">× {quantity}</span>
                      </span>
                      <span className="mono-num text-xs text-muted">
                        {formatMoney(product.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div>
                  <label htmlFor="checkout-name" className={labelClass}>
                    Nombre y apellido
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="checkout-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={customer.name}
                    onChange={(event) => updateCustomer('name', event.target.value)}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="checkout-phone" className={labelClass}>
                    Teléfono
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={customer.phone}
                    onChange={(event) => updateCustomer('phone', event.target.value)}
                    placeholder="Ej. 351 555 0192"
                    className={fieldClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <SelectField
                    id="checkout-delivery"
                    label="Entrega preferida"
                    value={customer.delivery}
                    options={DELIVERY_OPTIONS}
                    onChange={(value) => updateCustomer('delivery', value as DeliveryPreference)}
                  />
                  <SelectField
                    id="checkout-payment"
                    label="Pago preferido"
                    value={customer.payment}
                    options={PAYMENT_OPTIONS}
                    onChange={(value) => updateCustomer('payment', value as PaymentPreference)}
                  />
                </div>

                {customer.delivery === 'Envío a domicilio' && (
                  <div>
                    <label htmlFor="checkout-location" className={labelClass}>
                      Barrio o ciudad
                    </label>
                    <input
                      id="checkout-location"
                      type="text"
                      autoComplete="address-level2"
                      value={customer.location}
                      onChange={(event) => updateCustomer('location', event.target.value)}
                      placeholder="Ej. Nueva Córdoba"
                      className={fieldClass}
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="checkout-notes" className={labelClass}>
                    Nota para tu pedido <span className="normal-case tracking-normal">(opcional)</span>
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={3}
                    value={customer.notes}
                    onChange={(event) => updateCustomer('notes', event.target.value)}
                    placeholder="Horario de entrega, consulta..."
                    className={`${fieldClass} resize-none`}
                  />
                </div>
              </form>
            </div>

            <div className="border-t border-hairline bg-surface p-6">
              <div className="mb-5 flex items-baseline justify-between">
                <span className="mono-meta text-[11px] text-muted">Total de productos</span>
                <span className="mono-num text-lg font-medium text-ink">
                  {formatMoney(subtotal)}
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                <button type="submit" form="checkout-form" className={primaryButtonClass}>
                  Confirmar pedido
                  <ArrowRightIcon
                    size={16}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className={secondaryButtonClass}
                >
                  <ArrowLeftIcon size={16} />
                  Volver al carrito
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}

/** Select nativo con flecha propia, para respetar las líneas rectas de la interfaz. */
function SelectField({ id, label, value, options, onChange }: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${fieldClass} cursor-pointer appearance-none pr-9`}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          size={14}
          className="pointer-events-none absolute right-3 top-1/2 mt-[3px] -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
}
