import { useEffect, useState } from 'react';
import type { Product, StoreConfig, ThemeMode } from '../types/store';
import { buildWhatsAppUrl, formatMoney } from '../utils/format';
import { getProductImages } from '../utils/product';
import { routeHref } from '../utils/router';
import { ArrowRightIcon, CheckIcon, MinusIcon, PlusIcon } from './Icons';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  store: StoreConfig;
  products: Product[];
  sku: string | null;
  themeMode: ThemeMode;
  onAddToCart: (sku: string, quantity?: number) => void;
}

/** Vista de detalle del producto (#/producto/SKU). */
export function ProductDetailPage({
  store,
  products,
  sku,
  themeMode,
  onAddToCart,
}: ProductDetailPageProps) {
  const product = products.find((item) => item.sku === sku);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  // Al pasar de un producto a otro, volver a la primera foto y a cantidad 1
  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    setJustAdded(false);
  }, [sku]);

  useEffect(() => {
    if (!justAdded) {
      return;
    }
    const timer = window.setTimeout(() => setJustAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  if (!product) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8">
        <p className="mono-meta text-[11px] text-muted">Producto no encontrado</p>
        <h1 className="mt-4 text-[44px] text-ink">No encontramos esta lámpara</h1>
        <a
          href={routeHref('catalogo')}
          className="mono-meta mt-8 inline-flex items-center gap-3 border border-ink px-4 py-2.5 text-[11px] text-ink hover:bg-ink hover:text-surface"
        >
          Volver al catálogo
          <ArrowRightIcon size={16} />
        </a>
      </main>
    );
  }

  const images = getProductImages(product);
  const currentImage = images[activeImage] ?? images[0];
  const isDark = themeMode === 'nocturne';

  const related = [
    ...products.filter((p) => p.lightingType === product.lightingType && p.sku !== product.sku),
    ...products.filter((p) => p.lightingType !== product.lightingType),
  ].slice(0, 3);

  const whatsappUrl = buildWhatsAppUrl(
    store.whatsappPhone,
    `Hola, quería consultar por ${product.name} (${product.sku}) — ${formatMoney(product.price)}.`,
  );

  const handleAdd = () => {
    onAddToCart(product.sku, quantity);
    setJustAdded(true);
  };

  const details = [
    { label: 'Material', value: product.material },
    { label: 'Medidas', value: product.dimensions },
    { label: 'Luz', value: product.lightSource },
    { label: 'Categoría', value: product.lightingType.charAt(0) + product.lightingType.slice(1).toLowerCase() },
    { label: 'Código', value: product.sku },
  ];

  return (
    <main>
      {/* Migas de pan */}
      <nav aria-label="Ubicación" className="border-b border-hairline">
        <ol className="mono-meta mx-auto flex max-w-[1440px] flex-wrap items-center gap-2 px-4 py-3 text-[11px] text-muted sm:px-6 lg:px-8">
          <li>
            <a href={routeHref('catalogo')} className="hover:text-ink">
              Catálogo
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>{product.lightingType}</li>
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <section className="theme-surface-transition border-b border-hairline bg-surface">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          {/* Galería */}
          <div className="border-b border-hairline lg:col-span-7 lg:border-b-0 lg:border-r">
            {/* La foto nunca supera el alto visible: 100svh menos barra demo + header (100px),
                migas de pan (~43px) y, en desktop, la fila de miniaturas (97px) */}
            <div className="relative aspect-[4/5] max-h-[calc(100svh-143px)] w-full overflow-hidden bg-elevated lg:aspect-auto lg:h-[calc(100svh-240px)] lg:max-h-none lg:min-h-[420px]">
              <img
                key={currentImage?.src}
                src={currentImage?.src}
                alt={currentImage?.alt}
                className={`h-full w-full object-cover ${
                  isDark && currentImage?.label !== 'Encendida' ? 'photo-warmth-dark' : ''
                }`}
              />
              <span className="mono-meta absolute bottom-0 left-0 border-r border-t border-hairline bg-elevated px-3 py-1.5 text-[10px] text-muted">
                {activeImage + 1} / {images.length} · {currentImage?.label}
              </span>
            </div>

            {/* Miniaturas */}
            <div className="flex border-t border-hairline">
              {images.map((image, index) => {
                const isActive = index === activeImage;
                return (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Ver foto: ${image.label}`}
                    aria-pressed={isActive}
                    className={`relative aspect-square w-1/4 shrink-0 overflow-hidden border-r border-hairline bg-elevated lg:h-24 lg:w-24 ${
                      isActive ? '' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    {isActive && (
                      <span className="pointer-events-none absolute inset-0 border-2 border-ink" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Información y compra */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-8 px-4 py-10 sm:px-6 lg:sticky lg:top-16 lg:px-10 lg:py-12">
              <div>
                <p className="mono-meta text-[11px] text-muted">{product.lightingType}</p>
                <h1 className="mt-3 text-[40px] text-ink sm:text-[52px]">{product.name}</h1>
                <p className="mono-num mt-5 text-[22px] text-ink">{formatMoney(product.price)}</p>
              </div>

              <p className="text-[15px] leading-relaxed text-muted">{product.description}</p>

              {/* Compra */}
              <div className="flex flex-col gap-3">
                <div className="flex items-stretch gap-3">
                  <div className="mono-num inline-flex items-stretch border border-hairline bg-surface text-sm">
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      aria-label="Restar una unidad"
                      className="px-3 text-muted hover:bg-elevated hover:text-ink"
                    >
                      <MinusIcon size={14} />
                    </button>
                    <span className="flex min-w-10 items-center justify-center border-x border-hairline px-3 text-ink" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => prev + 1)}
                      aria-label="Sumar una unidad"
                      className="px-3 text-muted hover:bg-elevated hover:text-ink"
                    >
                      <PlusIcon size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="mono-meta flex flex-1 items-center justify-center gap-2 border border-ink bg-ink px-4 py-3.5 text-[11px] text-surface transition-colors duration-150 hover:bg-surface hover:text-ink"
                  >
                    {justAdded ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
                    {justAdded ? 'Agregado al carrito' : 'Agregar al carrito'}
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-meta group flex items-center justify-center gap-3 border border-ink px-4 py-3.5 text-[11px] text-ink transition-colors duration-150 hover:bg-ink hover:text-surface"
                >
                  Consultar por WhatsApp
                  <ArrowRightIcon
                    size={16}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              {/* Ficha técnica */}
              <dl className="divide-y divide-hairline border-y border-hairline">
                {details.map((detail) => (
                  <div key={detail.label} className="grid grid-cols-3 gap-4 py-3.5">
                    <dt className="mono-meta text-[10px] text-muted">{detail.label}</dt>
                    <dd className="col-span-2 text-sm text-ink">{detail.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mono-meta text-[10px] leading-relaxed text-muted">
                Envíos a todo el país · Pago y entrega a coordinar por WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      {related.length > 0 && (
        <section aria-labelledby="relacionados-title" className="bg-surface">
          <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-4 border-b border-hairline px-4 pb-6 pt-14 sm:px-6 lg:px-8">
            <h2 id="relacionados-title" className="text-[32px] text-ink sm:text-[40px]">
              También te puede gustar
            </h2>
            <a
              href={routeHref('catalogo')}
              className="mono-meta hidden items-center gap-2 text-[11px] text-muted hover:text-ink sm:inline-flex"
            >
              Ver todo el catálogo
              <ArrowRightIcon size={14} />
            </a>
          </div>
          <div className="mx-auto max-w-[1440px] overflow-hidden">
            <div className="-mb-px -mr-px grid grid-cols-1 md:grid-cols-12">
              {related.map((item) => (
                <ProductCard
                  key={item.sku}
                  product={item}
                  themeMode={themeMode}
                  onAddToCart={(relatedSku) => onAddToCart(relatedSku)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
