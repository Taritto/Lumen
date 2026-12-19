import type { CurrencyCode, LightingType, Product, ThemeMode } from '../types/store';
import { padTwoDigits } from '../utils/format';
import { ProductCard } from './ProductCard';

interface CatalogGridProps {
  products: Product[];
  currency: CurrencyCode;
  exchangeRateArs: number;
  themeMode: ThemeMode;
  activeType: LightingType | null;
  searchQuery: string;
  onAddToCart: (sku: string) => void;
  onResetFilters: () => void;
}

export function CatalogGrid({
  products,
  currency,
  exchangeRateArs,
  themeMode,
  activeType,
  searchQuery,
  onAddToCart,
  onResetFilters,
}: CatalogGridProps) {
  return (
    <section
      id="catalogo"
      aria-label="Catálogo de lámparas"
      className="theme-surface-transition bg-surface"
    >
      {/* Cabecera de sección */}
      <div className="border-b border-hairline">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="mono-meta text-[11px] text-muted">CATÁLOGO</span>
            {activeType && (
              <span className="mono-meta text-[11px] text-accent">· {activeType}</span>
            )}
            {searchQuery.trim() && (
              <span className="mono-meta text-[11px] text-muted">
                · &ldquo;{searchQuery.trim()}&rdquo;
              </span>
            )}
          </div>
          <span className="mono-meta text-[11px] text-muted">
            {padTwoDigits(products.length)} {products.length === 1 ? 'LÁMPARA' : 'LÁMPARAS'}
          </span>
        </div>
      </div>

      {/* Grilla 12 cols desktop sin gap, separada por bordes de 1px */}
      <div className="mx-auto max-w-[1440px] overflow-hidden border-b border-hairline">
        {products.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-4 px-6 py-16 sm:flex-row sm:items-center lg:px-8">
            <div>
              <p className="font-editorial text-3xl text-ink">No encontramos lámparas</p>
              <p className="mt-1 text-sm text-muted">
                Probá con otro nombre o cambiá la categoría.
              </p>
            </div>
            <button
              type="button"
              onClick={onResetFilters}
              className="mono-meta border border-ink px-4 py-2 text-[11px] text-ink transition-colors duration-150 hover:bg-ink hover:text-surface"
            >
              [ VER TODAS ]
            </button>
          </div>
        ) : (
          <div className="-mb-px -mr-px grid grid-cols-1 gap-0 md:grid-cols-12">
            {products.map((product) => (
              <ProductCard
                key={product.sku}
                product={product}
                currency={currency}
                exchangeRateArs={exchangeRateArs}
                themeMode={themeMode}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
