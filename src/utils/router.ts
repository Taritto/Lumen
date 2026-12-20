import { useEffect, useState } from 'react';
import type { AppRoute } from '../types/store';

/**
 * Router mínimo por hash (#/catalogo, #/producto/LUM-COL-01). Sin dependencias y compatible
 * con GitHub Pages. "quienes-somos" y "contacto" muestran la home y se desplazan a su sección.
 */
const ROUTES: readonly AppRoute[] = [
  'inicio',
  'catalogo',
  'producto',
  'quienes-somos',
  'contacto',
  'panel',
];

export const HOME_SECTION_IDS: Partial<Record<AppRoute, string>> = {
  'quienes-somos': 'quienes-somos',
  contacto: 'contacto',
};

export interface RouteState {
  route: AppRoute;
  /** Parámetro de la ruta, por ejemplo el SKU en #/producto/LUM-COL-01 */
  param: string | null;
  /** Se incrementa en cada navegación, incluso a la misma ruta */
  tick: number;
}

function parseHash(hash: string): Omit<RouteState, 'tick'> {
  const [path = '', param] = hash.replace(/^#\/?/, '').split('/');
  const route = (ROUTES as readonly string[]).includes(path) ? (path as AppRoute) : 'inicio';
  return { route, param: param ? decodeURIComponent(param) : null };
}

export function routeHref(route: AppRoute): string {
  return route === 'inicio' ? '#/' : `#/${route}`;
}

export function productHref(sku: string): string {
  return `#/producto/${encodeURIComponent(sku)}`;
}

export function navigate(route: AppRoute): void {
  const target = routeHref(route);
  if (window.location.hash === target) {
    // Misma ruta: forzamos el evento para que se vuelva a aplicar el scroll.
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }
  window.location.hash = target;
}

export function useHashRoute(): RouteState {
  const [state, setState] = useState<RouteState>(() => ({
    ...parseHash(window.location.hash),
    tick: 0,
  }));

  useEffect(() => {
    const handle = () =>
      setState((prev) => ({ ...parseHash(window.location.hash), tick: prev.tick + 1 }));
    window.addEventListener('hashchange', handle);
    return () => window.removeEventListener('hashchange', handle);
  }, []);

  return state;
}
