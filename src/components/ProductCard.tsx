import { useEffect, useState } from 'react';
import type { Product, ThemeMode } from '../types/store';
import { formatMoney } from '../utils/format';
import { productHref } from '../utils/router';
import { CheckIcon, PlusIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  themeMode: ThemeMode;
  onAddToCart: (sku: string) => void;
}

/**
 * Tarjeta del catálogo: toda la tarjeta lleva al detalle del producto y el botón "+" de la
 * esquina agrega al carrito sin salir del catálogo.
 */
export function ProductCard({ product, themeMode, onAddToCart }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const isDark = themeMode === 'nocturne';
  const hasNightPhoto = Boolean(product.imageNight);

  useEffect(() => {
    if (!justAdded) {
      return;
    }
    const timer = window.setTimeout(() => setJustAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleAdd = () => {
    onAddToCart(product.sku);
    setJustAdded(true);
  };

  return (
    <article
      className="catalog-card theme-surface-transition group relative flex flex-col border-b border-r border-hairline bg-surface md:col-span-6 lg:col-span-4"
    >
      {/* Fotografía 4/5 a sangre */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-elevated">
        <img
          src={product.imageDay}
          alt=""
          loading="lazy"
          className={`photo-theme-transition h-full w-full object-cover transition-transform duration-500 ease-gallery group-hover:scale-[1.03] ${
            isDark && !hasNightPhoto ? 'photo-warmth-dark' : ''
          }`}
        />
        {product.imageNight && (
          <img
            src={product.imageNight}
            alt=""
            loading="lazy"
            aria-hidden="true"
            className={`photo-theme-transition absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-gallery group-hover:scale-[1.03] ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Banda técnica al pasar el mouse (solo desktop) */}
        <div className="catalog-spec-band pointer-events-none absolute inset-x-0 bottom-0 hidden border-t border-hairline bg-elevated px-5 py-3 lg:block">
          <ul className="space-y-1 text-xs">
            <li className="text-ink">{product.specs[0]}</li>
            <li className="text-muted">{product.specs[1]}</li>
          </ul>
        </div>
      </div>

      {/* Pie de tarjeta: nombre, categoría y precio */}
      <div className="flex flex-1 flex-col justify-between gap-2 border-t border-hairline bg-surface px-5 py-4">
        <h3 className="text-[15px] font-medium leading-snug text-ink">
          {/* Enlace extendido: cubre toda la tarjeta */}
          <a
            href={productHref(product.sku)}
            className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:-outline-offset-1 focus-visible:after:outline-accent"
          >
            {product.name}
          </a>
        </h3>

        <div className="flex items-baseline justify-between gap-2 pt-1">
          <span className="mono-meta text-[10px] text-muted">{product.lightingType}</span>
          <span className="mono-num text-[13px] font-medium text-ink">
            {formatMoney(product.price)}
          </span>
        </div>
      </div>

      {/* Agregar rápido: por encima del enlace extendido */}
      <button
        type="button"
        onClick={handleAdd}
        aria-label={justAdded ? `${product.name} agregada al carrito` : `Agregar ${product.name} al carrito`}
        title="Agregar al carrito"
        className={`absolute right-0 top-0 z-20 flex h-11 w-11 items-center justify-center border-b border-l transition-colors duration-150 ${
          justAdded
            ? 'border-ink bg-ink text-surface'
            : 'border-hairline bg-elevated text-ink hover:border-ink hover:bg-ink hover:text-surface'
        }`}
      >
        {justAdded ? <CheckIcon size={18} /> : <PlusIcon size={18} />}
      </button>
    </article>
  );
}
