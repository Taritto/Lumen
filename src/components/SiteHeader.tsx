import { useEffect, useRef, useState } from 'react';
import type { AppRoute, StoreConfig, ThemeMode } from '../types/store';
import { routeHref } from '../utils/router';
import { BagIcon, CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface SiteHeaderProps {
  store: StoreConfig;
  route: AppRoute;
  themeMode: ThemeMode;
  cartCount: number;
  onToggleTheme: () => void;
  onOpenCart: () => void;
}

export const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: 'inicio', label: 'Inicio' },
  { route: 'catalogo', label: 'Catálogo' },
  { route: 'quienes-somos', label: 'Quiénes somos' },
  { route: 'contacto', label: 'Contacto' },
];

const iconButtonClass =
  'relative flex h-10 w-10 items-center justify-center border border-hairline text-ink transition-colors duration-150 hover:border-ink hover:bg-elevated';

export function SiteHeader({
  store,
  route,
  themeMode,
  cartCount,
  onToggleTheme,
  onOpenCart,
}: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isDark = themeMode === 'nocturne';

  // Cuando sube la cantidad del carrito, reiniciamos la animación del ícono
  const previousCount = useRef(cartCount);
  const [bumpKey, setBumpKey] = useState(0);
  useEffect(() => {
    if (cartCount > previousCount.current) {
      setBumpKey((prev) => prev + 1);
    }
    previousCount.current = cartCount;
  }, [cartCount]);

  // Cerrar el menú móvil al cambiar de ruta
  useEffect(() => {
    setIsMenuOpen(false);
  }, [route]);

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

  return (
    <header
      ref={headerRef}
      className="theme-surface-transition sticky top-0 z-40 border-b border-hairline bg-surface"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Marca */}
        <a
          href={routeHref('inicio')}
          className="font-editorial text-[26px] tracking-[-0.02em] text-ink sm:text-[30px]"
          aria-label={`${store.name} — Inicio`}
        >
          {store.name}
        </a>

        {/* Navegación principal (desktop) */}
        <nav aria-label="Principal" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch">
            {NAV_ITEMS.map((item) => {
              const isActive = route === item.route || (route === 'producto' && item.route === 'catalogo');
              return (
                <li key={item.route} className="flex">
                  <a
                    href={routeHref(item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`mono-meta flex items-center border-b px-5 text-[11px] transition-colors duration-150 ${
                      isActive
                        ? 'border-accent text-ink'
                        : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Acciones: tema, carrito y menú móvil */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className={iconButtonClass}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={isDark ? 'Modo claro' : 'Modo oscuro'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            key={`cart-${bumpKey}`}
            type="button"
            onClick={onOpenCart}
            className={`${iconButtonClass} ${bumpKey > 0 ? 'cart-flash' : ''}`}
            aria-label={
              cartCount > 0
                ? `Abrir carrito, ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}`
                : 'Abrir carrito, vacío'
            }
            title="Carrito"
          >
            <BagIcon />
            {cartCount > 0 && (
              <span className="cart-bump-badge mono-num absolute -right-px -top-px flex h-[18px] min-w-[18px] items-center justify-center bg-ink px-1 text-[10px] leading-none text-surface">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`${iconButtonClass} lg:hidden`}
            aria-expanded={isMenuOpen}
            aria-controls="site-mobile-menu"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      <nav
        id="site-mobile-menu"
        aria-label="Principal móvil"
        aria-hidden={!isMenuOpen}
        className={`absolute inset-x-0 top-full border-b border-hairline bg-elevated transition-[opacity,clip-path] duration-[180ms] ease-gallery lg:hidden ${
          isMenuOpen
            ? 'pointer-events-auto opacity-100 [clip-path:inset(0_0_0_0)]'
            : 'pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]'
        }`}
      >
        <ul className="divide-y divide-hairline">
          {NAV_ITEMS.map((item) => {
            const isActive = route === item.route || (route === 'producto' && item.route === 'catalogo');
            return (
              <li key={item.route}>
                <a
                  href={routeHref(item.route)}
                  tabIndex={isMenuOpen ? 0 : -1}
                  aria-current={isActive ? 'page' : undefined}
                  className={`mono-meta flex items-center justify-between px-4 py-4 text-[12px] sm:px-6 ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
