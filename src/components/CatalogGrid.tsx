import type { Product, ThemeMode } from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogGridProps {
  products: Product[];
  themeMode: ThemeMode;
  onAddToCart: (sku: string) => void;
  onResetFilters: () => void;
}

export function CatalogGrid({ products, themeMode, onAddToCart, onResetFilters }: CatalogGridProps) {
  return (
    <section aria-label="Lámparas" className="theme-surface-transition bg-surface">
      {/* Grilla 12 cols desktop sin gap, separada por bordes de 1px */}
      <div className="mx-auto max-w-[1440px] overflow-hidden">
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
              Ver todas
            </button>
          </div>
        ) : (
          <div className="-mb-px -mr-px grid grid-cols-1 gap-0 md:grid-cols-12">
            {products.map((product) => (
              <ProductCard
                key={product.sku}
                product={product}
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
