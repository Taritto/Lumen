import type { StoreConfig } from '../types/store';

interface FooterProps {
  store: StoreConfig;
}

export function Footer({ store }: FooterProps) {
  return (
    <footer className="theme-surface-transition border-t border-hairline bg-surface text-ink">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {/* Columna 1: Marca */}
          <div className="flex flex-col justify-between gap-3 px-4 py-8 sm:px-6 lg:px-8">
            <p className="font-editorial text-3xl tracking-[-0.02em] text-ink">{store.name}</p>
            <p className="text-sm text-muted">{store.tagline}</p>
          </div>

          {/* Columna 2: Contacto */}
          <div className="px-4 py-8 sm:px-6 lg:px-8">
            <p className="mono-meta text-[10px] text-muted">CONTACTO</p>
            <div className="mt-3 space-y-1.5 text-sm text-ink">
              <p>Av. Córdoba 4820, Palermo</p>
              <p className="text-muted">Lun a Vie 10 a 19 · Sáb 10 a 14</p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${store.whatsappPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-meta text-[11px] text-accent transition-colors duration-150 hover:text-ink"
                >
                  [ WHATSAPP → ]
                </a>
              </div>
            </div>
          </div>

          {/* Columna 3: Legal */}
          <div className="flex flex-col justify-between gap-3 px-4 py-8 sm:px-6 lg:px-8">
            <p className="mono-meta text-[10px] text-muted">LEGAL</p>
            <p className="text-sm text-ink">© 2026 LUMEN — Catálogo online</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
