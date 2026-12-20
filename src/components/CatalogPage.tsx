import type { LightingType, Product, StoreConfig, ThemeMode } from '../types/store';
import { CatalogFilterBar } from './CatalogFilterBar';
import { CatalogGrid } from './CatalogGrid';

interface CatalogPageProps {
  store: StoreConfig;
  products: Product[];
  filteredProducts: Product[];
  themeMode: ThemeMode;
  activeType: LightingType | null;
  searchQuery: string;
  onSelectType: (type: LightingType | null) => void;
  onChangeSearch: (query: string) => void;
  onAddToCart: (sku: string) => void;
}

/** Vista independiente del catálogo (#/catalogo). */
export function CatalogPage({
  store,
  products,
  filteredProducts,
  themeMode,
  activeType,
  searchQuery,
  onSelectType,
  onChangeSearch,
  onAddToCart,
}: CatalogPageProps) {
  const count = filteredProducts.length;

  return (
    <main>
      {/* Encabezado de la vista */}
      <section className="theme-surface-transition border-b border-hairline bg-surface">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-4 pb-8 pt-12 sm:px-6 lg:px-8 lg:pt-16">
          <div>
            <p className="mono-meta text-[11px] text-muted">Catálogo</p>
            <h1 className="mt-4 text-[48px] text-ink sm:text-[64px]">Todas las lámparas</h1>
          </div>
          <p className="mono-meta text-[11px] text-muted" role="status" aria-live="polite">
            {count} {count === 1 ? 'lámpara' : 'lámparas'}
            {activeType && <span className="text-accent"> · {activeType.toLowerCase()}</span>}
            {searchQuery.trim() && <span> · “{searchQuery.trim()}”</span>}
          </p>
        </div>
      </section>

      <CatalogFilterBar
        lightingTypes={store.lightingTypes}
        products={products}
        activeType={activeType}
        searchQuery={searchQuery}
        onSelectType={onSelectType}
        onChangeSearch={onChangeSearch}
      />

      <CatalogGrid
        products={filteredProducts}
        themeMode={themeMode}
        onAddToCart={onAddToCart}
        onResetFilters={() => {
          onSelectType(null);
          onChangeSearch('');
        }}
      />
    </main>
  );
}
