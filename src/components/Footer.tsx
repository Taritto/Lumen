import type { StoreConfig } from '../types/store';
import { routeHref } from '../utils/router';
import { ArrowRightIcon } from './Icons';
import { NAV_ITEMS } from './SiteHeader';

interface FooterProps {
  store: StoreConfig;
}

/** Footer único, compartido por todas las vistas. */
export function Footer({ store }: FooterProps) {
  return (
    <footer className="theme-surface-transition border-t border-hairline bg-surface text-ink">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {/* Marca */}
          <div className="flex flex-col justify-between gap-3 px-4 py-10 sm:px-6 lg:px-8">
            <a href={routeHref('inicio')} className="font-editorial text-3xl tracking-[-0.02em] text-ink">
              {store.name}
            </a>
            <p className="text-sm text-muted">{store.tagline}</p>
          </div>

          {/* Navegación */}
          <nav aria-label="Secciones" className="px-4 py-10 sm:px-6 lg:px-8">
            <p className="mono-meta text-[10px] text-muted">Secciones</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a href={routeHref(item.route)} className="text-ink hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div className="px-4 py-10 sm:px-6 lg:px-8">
            <p className="mono-meta text-[10px] text-muted">Contacto</p>
            <div className="mt-3 space-y-1.5 text-sm text-ink">
              <p>{store.contact.address}</p>
              <p className="text-muted">{store.contact.hours.join(' · ')}</p>
              <a
                href={`https://wa.me/${store.whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-meta inline-flex items-center gap-2 pt-2 text-[11px] text-accent transition-colors duration-150 hover:text-ink"
              >
                WhatsApp
                <ArrowRightIcon size={14} />
              </a>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col justify-between gap-3 px-4 py-10 sm:px-6 lg:px-8">
            <p className="mono-meta text-[10px] text-muted">Legal</p>
            <p className="text-sm text-muted">© 2026 {store.name} · Precios en pesos argentinos</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
