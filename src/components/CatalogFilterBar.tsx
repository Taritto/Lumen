import type { LightingType, Product } from '../types/store';
import { CloseIcon, SearchIcon } from './Icons';

interface CatalogFilterBarProps {
  lightingTypes: readonly LightingType[];
  products: Product[];
  activeType: LightingType | null;
  searchQuery: string;
  onSelectType: (type: LightingType | null) => void;
  onChangeSearch: (query: string) => void;
}

const capitalize = (value: string) => value.charAt(0) + value.slice(1).toLowerCase();

export function CatalogFilterBar({
  lightingTypes,
  products,
  activeType,
  searchQuery,
  onSelectType,
  onChangeSearch,
}: CatalogFilterBarProps) {
  const countFor = (type: LightingType | null) =>
    type === null ? products.length : products.filter((p) => p.lightingType === type).length;

  const chipClass = (isActive: boolean) =>
    `mono-meta inline-flex items-center gap-2 border px-3 py-2 text-[11px] transition-colors duration-150 ${
      isActive
        ? 'border-ink bg-ink text-surface'
        : 'border-hairline text-muted hover:border-ink hover:text-ink'
    }`;

  return (
    <section
      aria-label="Filtros del catálogo"
      className="theme-surface-transition sticky top-16 z-30 border-b border-hairline bg-elevated"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Categorías */}
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5 lg:flex-wrap lg:overflow-visible">
          <button
            type="button"
            onClick={() => onSelectType(null)}
            aria-pressed={activeType === null}
            className={chipClass(activeType === null)}
          >
            Todas
            <span className="mono-num opacity-60">{countFor(null)}</span>
          </button>
          {lightingTypes.map((type) => {
            const isActive = activeType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onSelectType(isActive ? null : type)}
                aria-pressed={isActive}
                className={`${chipClass(isActive)} shrink-0 whitespace-nowrap`}
              >
                {capitalize(type)}
                <span className="mono-num opacity-60">{countFor(type)}</span>
              </button>
            );
          })}
        </div>

        {/* Buscador */}
        <div className="flex w-full items-center gap-2 border border-hairline bg-surface px-3 focus-within:border-ink lg:max-w-xs">
          <SearchIcon size={16} className="shrink-0 text-muted" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onChangeSearch(event.target.value)}
            placeholder="Buscar lámpara..."
            aria-label="Buscar lámpara"
            className="w-full bg-transparent py-2 text-sm text-ink placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              aria-label="Limpiar búsqueda"
              className="shrink-0 text-muted hover:text-ink"
            >
              <CloseIcon size={14} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
