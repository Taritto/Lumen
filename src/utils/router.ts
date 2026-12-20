import { useEffect, useState } from 'react';
import type { AppRoute } from '../types/store';

/**
 * Router mínimo por hash (#/catalogo). Sin dependencias y compatible con GitHub Pages.
 * "quienes-somos" y "contacto" muestran la home y se desplazan a su sección.
 */
const ROUTES: readonly AppRoute[] = ['inicio', 'catalogo', 'quienes-somos', 'contacto', 'panel'];

export const HOME_SECTION_IDS: Partial<Record<AppRoute, string>> = {
  'quienes-somos': 'quienes-somos',
  contacto: 'contacto',
};

function parseHash(hash: string): AppRoute {
  const path = hash.replace(/^#\/?/, '').split(/[/?]/)[0] ?? '';
  return (ROUTES as readonly string[]).includes(path) ? (path as AppRoute) : 'inicio';
}

export function routeHref(route: AppRoute): string {
  return route === 'inicio' ? '#/' : `#/${route}`;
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

export function useHashRoute(): [AppRoute, number] {
  const [state, setState] = useState(() => ({ route: parseHash(window.location.hash), tick: 0 }));

  useEffect(() => {
    const handle = () =>
      setState((prev) => ({ route: parseHash(window.location.hash), tick: prev.tick + 1 }));
    window.addEventListener('hashchange', handle);
    return () => window.removeEventListener('hashchange', handle);
  }, []);

  return [state.route, state.tick];
}
