import { useEffect, useState } from 'react';
import type { CurrencyCode, Product, ThemeMode } from '../types/store';
import { formatMoney } from '../utils/format';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  exchangeRateArs: number;
  themeMode: ThemeMode;
  onAddToCart: (sku: string) => void;
}

export function ProductCard({
  product,
  currency,
  exchangeRateArs,
  themeMode,
  onAddToCart,
}: ProductCardProps) {
  const [expandedMobile, setExpandedMobile] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const isDark = themeMode === 'nocturne';
  const hasNightPhoto = Boolean(product.imageNight);

  useEffect(() => {
    if (!justAdded) {
      return;
    }
    const timer = window.setTimeout(() => setJustAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleAdd = () => {
    onAddToCart(product.sku);
    setJustAdded(true);
  };

  return (
    <article
      className="catalog-card theme-surface-transition flex flex-col border-b border-r border-hairline bg-surface md:col-span-6 lg:col-span-4"
      data-expanded={expandedMobile ? 'true' : 'false'}
    >
      {/* Fotografía 4/5 margen 0px + Banda de detalles */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-elevated">
        <img
          src={product.imageDay}
          alt={product.name}
          loading="lazy"
          className={`photo-theme-transition h-full w-full object-cover ${
            isDark && !hasNightPhoto ? 'photo-warmth-dark' : ''
          }`}
        />
        {product.imageNight && (
          <img
            src={product.imageNight}
            alt={`${product.name} — Modo oscuro`}
            loading="lazy"
            aria-hidden={!isDark}
            className={`photo-theme-transition absolute inset-0 h-full w-full object-cover ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Botón [+] para ver detalles y agregar en mobile */}
        <button
          type="button"
          onClick={() => setExpandedMobile((prev) => !prev)}
          aria-expanded={expandedMobile}
          aria-label={
            expandedMobile
              ? `Ocultar detalles de ${product.name}`
              : `Ver detalles de ${product.name}`
          }
          className="mono-meta absolute right-0 top-0 z-20 border-b border-l border-hairline bg-elevated px-3 py-2 text-[11px] text-ink lg:hidden"
        >
          {expandedMobile ? '[−]' : '[+]'}
        </button>

        {/* Banda inferior con detalles simples y botón agregar */}
        <div className="catalog-spec-band absolute inset-x-0 bottom-0 z-10 border-t border-hairline bg-elevated p-4">
          <div className="flex items-center justify-between border-b border-hairline pb-2">
            <span className="mono-meta text-[11px] text-accent">{product.sku}</span>
            <span className="mono-meta text-[10px] text-muted">{product.lightingType}</span>
          </div>

          <ul className="mt-2.5 space-y-1 text-xs">
            <li className="text-ink">· {product.specs[0]}</li>
            <li className="text-muted">· {product.specs[1]}</li>
          </ul>

          <button
            type="button"
            onClick={handleAdd}
            className="mono-meta mt-3.5 w-full border border-ink bg-surface px-3 py-2 text-[11px] text-ink transition-colors duration-150 hover:bg-ink hover:text-surface"
          >
            {justAdded ? '[ ✓ AGREGADO ]' : '[ + AGREGAR ]'}
          </button>
        </div>
      </div>

      {/* Pie de tarjeta: Nombre, código y precio */}
      <div className="flex flex-1 flex-col justify-between gap-2 border-t border-hairline bg-surface px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-medium leading-snug text-ink">{product.name}</h3>
          <span className="mono-meta shrink-0 text-[10px] text-muted">{product.lightingType}</span>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-1">
          <span className="mono-meta text-[11px] text-muted">{product.sku}</span>
          <span className="mono-num text-[13px] font-medium text-ink">
            {formatMoney(product.priceUsd, currency, exchangeRateArs)}
          </span>
        </div>
      </div>
    </article>
  );
}
