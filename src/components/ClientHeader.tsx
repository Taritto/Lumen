import { useEffect, useMemo, useRef, useState } from 'react';
import type { CurrencyCode, LightingType, Product, StoreConfig, ThemeMode } from '../types/store';
import { padTwoDigits } from '../utils/format';

interface ClientHeaderProps {
  store: StoreConfig;
  products: Product[];
  activeType: LightingType | null;
  searchQuery: string;
  themeMode: ThemeMode;
  currency: CurrencyCode;
  cartCount: number;
  onSelectType: (type: LightingType | null) => void;
  onChangeSearch: (query: string) => void;
  onChangeTheme: (mode: ThemeMode) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onOpenCart: () => void;
}

export function ClientHeader({
  store,
  products,
  activeType,
  searchQuery,
  themeMode,
  currency,
  cartCount,
  onSelectType,
  onChangeSearch,
  onChangeTheme,
  onChangeCurrency,
  onOpenCart,
}: ClientHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const countByType = useMemo(() => {
    const counts = new Map<LightingType, number>();
    for (const type of store.lightingTypes) {
      counts.set(type, 0);
    }
    for (const product of products) {
      counts.set(product.lightingType, (counts.get(product.lightingType) ?? 0) + 1);
    }
    return counts;
  }, [products, store.lightingTypes]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const handlePointerDownOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDownOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDownOutside);
    };
  }, [isMenuOpen]);

  const scrollToCatalog = () => {
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (type: LightingType | null) => {
    onSelectType(type);
    setIsMenuOpen(false);
    scrollToCatalog();
  };

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      scrollToCatalog();
    }
  };

  const triggerLabelDesktop = activeType
    ? `[ CATEGORÍAS: ${activeType} ${isMenuOpen ? '▴' : '▾'} ]`
    : `[ CATEGORÍAS ${isMenuOpen ? '▴' : '▾'} ]`;

  const triggerLabelMobile = activeType
    ? `[ ${activeType} ${isMenuOpen ? '▴' : '▾'} ]`
    : `[ CATEGORÍAS ${isMenuOpen ? '▴' : '▾'} ]`;

  return (
    <header
      ref={headerRef}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          setIsMenuOpen(false);
        }
      }}
      className="theme-surface-transition sticky top-0 z-40 border-b border-hairline bg-surface"
    >
      {/* Fila principal (3 zonas en desktop: Izquierda Logo+Categorías, Centro Buscador, Derecha Controles) */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* ZONA IZQUIERDA: Logo + Disparador de Categorías */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => handleSelectCategory(null)}
            className="font-editorial text-[24px] tracking-[-0.02em] text-ink sm:text-[30px]"
            aria-label={`${store.name} — Ver todas las lámparas`}
          >
            {store.name}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') {
                setIsMenuOpen(true);
              }
            }}
            aria-expanded={isMenuOpen}
            aria-controls="header-categories-dropdown"
            className={`mono-meta whitespace-nowrap border px-2.5 py-1.5 text-[10px] transition-colors duration-150 sm:px-3 sm:text-[11px] ${
              isMenuOpen || activeType !== null
                ? 'border-ink bg-elevated text-accent'
                : 'border-hairline bg-surface text-ink hover:border-ink hover:bg-elevated'
            }`}
          >
            <span className="hidden sm:inline">{triggerLabelDesktop}</span>
            <span className="sm:hidden">{triggerLabelMobile}</span>
          </button>
        </div>

        {/* ZONA CENTRO: Buscador inline (desktop) */}
        <div className="hidden max-w-md flex-1 items-center border border-hairline bg-elevated px-3 focus-within:border-ink lg:flex">
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onChangeSearch(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Buscar lámpara..."
            aria-label="Buscar lámpara"
            className="w-full bg-transparent py-1.5 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              aria-label="Limpiar búsqueda"
              className="mono-meta ml-2 shrink-0 px-1 text-[11px] text-muted hover:text-ink"
            >
              X
            </button>
          )}
        </div>

        {/* ZONA DERECHA: Tema, Moneda y Carrito */}
        <div className="mono-meta flex shrink-0 items-center justify-end gap-x-2 text-[10px] sm:gap-x-3.5 sm:text-[11px]">
          <div className="hidden items-center gap-1 md:flex" role="group" aria-label="Tema visual">
            <span className="text-muted">[</span>
            <button
              type="button"
              onClick={() => onChangeTheme('gallery')}
              aria-pressed={themeMode === 'gallery'}
              className={`px-0.5 transition-colors duration-150 ${
                themeMode === 'gallery' ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              CLARO
            </button>
            <span className="text-muted">|</span>
            <button
              type="button"
              onClick={() => onChangeTheme('nocturne')}
              aria-pressed={themeMode === 'nocturne'}
              className={`px-0.5 transition-colors duration-150 ${
                themeMode === 'nocturne' ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              OSCURO
            </button>
            <span className="text-muted">]</span>
          </div>

          <div className="hidden items-center gap-1 sm:flex" role="group" aria-label="Moneda">
            <span className="text-muted">[</span>
            <button
              type="button"
              onClick={() => onChangeCurrency('ARS')}
              aria-pressed={currency === 'ARS'}
              className={`px-0.5 transition-colors duration-150 ${
                currency === 'ARS' ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              ARS
            </button>
            <span className="text-muted">|</span>
            <button
              type="button"
              onClick={() => onChangeCurrency('USD')}
              aria-pressed={currency === 'USD'}
              className={`px-0.5 transition-colors duration-150 ${
                currency === 'USD' ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              USD
            </button>
            <span className="text-muted">]</span>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="whitespace-nowrap border border-hairline bg-elevated px-2.5 py-1.5 text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-surface"
          >
            [ CARRITO: {padTwoDigits(cartCount)} ]
          </button>
        </div>
      </div>

      {/* Buscador móvil en fila propia con borde 1px */}
      <div className="border-t border-hairline bg-surface px-4 py-2 sm:px-6 lg:hidden">
        <div className="flex items-center border border-hairline bg-elevated px-3 focus-within:border-ink">
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onChangeSearch(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Buscar lámpara..."
            aria-label="Buscar lámpara"
            className="w-full bg-transparent py-1.5 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              aria-label="Limpiar búsqueda"
              className="mono-meta ml-2 shrink-0 px-1 text-[11px] text-muted hover:text-ink"
            >
              X
            </button>
          )}
        </div>
      </div>

      {/* Panel desplegable horizontal de ancho completo (transición seca 180ms) */}
      <div
        id="header-categories-dropdown"
        aria-hidden={!isMenuOpen}
        className={`absolute inset-x-0 top-full z-40 border-b border-hairline bg-elevated transition-[opacity,clip-path] duration-[180ms] ease-gallery ${
          isMenuOpen
            ? 'pointer-events-auto opacity-100 [clip-path:inset(0_0_0_0)]'
            : 'pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]'
        }`}
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-center justify-between border-b border-hairline px-4 py-2 sm:px-6 lg:px-8">
            <span className="mono-meta text-[10px] text-muted">ELEGÍ UNA CATEGORÍA</span>
            <button
              type="button"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="mono-meta text-[10px] text-muted hover:text-ink"
            >
              [ CERRAR X ]
            </button>
          </div>

          <div className="overflow-hidden">
            <div className="-mb-px -mr-px grid grid-cols-2 gap-0 sm:grid-cols-3 lg:grid-cols-7">
              <button
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => handleSelectCategory(null)}
                aria-pressed={activeType === null}
                className={`flex flex-col justify-between gap-3 border-b border-r border-hairline px-4 py-4 text-left transition-colors duration-150 sm:px-5 ${
                  activeType === null
                    ? 'bg-ink text-surface'
                    : 'bg-elevated text-ink hover:bg-surface'
                }`}
              >
                <span className="mono-meta text-[11px]">TODOS</span>
                <span
                  className={`mono-num text-[11px] ${
                    activeType === null ? 'text-surface opacity-80' : 'text-muted'
                  }`}
                >
                  {padTwoDigits(products.length)}
                </span>
              </button>

              {store.lightingTypes.map((type) => {
                const isActive = activeType === type;
                const count = countByType.get(type) ?? 0;
                return (
                  <button
                    key={type}
                    type="button"
                    tabIndex={isMenuOpen ? 0 : -1}
                    onClick={() => handleSelectCategory(type)}
                    aria-pressed={isActive}
                    className={`flex flex-col justify-between gap-3 border-b border-r border-hairline px-4 py-4 text-left transition-colors duration-150 sm:px-5 ${
                      isActive
                        ? 'bg-ink text-surface'
                        : 'bg-elevated text-ink hover:bg-surface'
                    }`}
                  >
                    <span className="mono-meta text-[11px]">{type}</span>
                    <span
                      className={`mono-num text-[11px] ${
                        isActive ? 'text-surface opacity-80' : 'text-muted'
                      }`}
                    >
                      {padTwoDigits(count)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Controles de Tema y Moneda en mobile */}
          <div className="mono-meta flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-4 py-3 text-[11px] md:hidden">
            <div className="flex items-center gap-1" role="group" aria-label="Tema visual móvil">
              <span className="text-muted">[</span>
              <button
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => onChangeTheme('gallery')}
                aria-pressed={themeMode === 'gallery'}
                className={themeMode === 'gallery' ? 'text-accent' : 'text-muted hover:text-ink'}
              >
                CLARO
              </button>
              <span className="text-muted">|</span>
              <button
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => onChangeTheme('nocturne')}
                aria-pressed={themeMode === 'nocturne'}
                className={themeMode === 'nocturne' ? 'text-accent' : 'text-muted hover:text-ink'}
              >
                OSCURO
              </button>
              <span className="text-muted">]</span>
            </div>

            <div className="flex items-center gap-1 sm:hidden" role="group" aria-label="Moneda móvil">
              <span className="text-muted">[</span>
              <button
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => onChangeCurrency('ARS')}
                aria-pressed={currency === 'ARS'}
                className={currency === 'ARS' ? 'text-accent' : 'text-muted hover:text-ink'}
              >
                ARS
              </button>
              <span className="text-muted">|</span>
              <button
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => onChangeCurrency('USD')}
                aria-pressed={currency === 'USD'}
                className={currency === 'USD' ? 'text-accent' : 'text-muted hover:text-ink'}
              >
                USD
              </button>
              <span className="text-muted">]</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
