import type { Product } from '../types/store';

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

/** Recorte ampliado de una foto de Unsplash, para mostrar un detalle del material. */
function detailCrop(src: string): string {
  const url = new URL(src);
  url.searchParams.set('crop', 'focalpoint');
  url.searchParams.set('fp-x', '0.5');
  url.searchParams.set('fp-y', '0.45');
  url.searchParams.set('fp-z', '2.2');
  return url.toString();
}

/** Fotos de la galería del detalle: principal, encendida (si existe) y un detalle ampliado. */
export function getProductImages(product: Product): ProductImage[] {
  const images: ProductImage[] = [
    { src: product.imageDay, alt: product.name, label: 'Principal' },
  ];
  if (product.imageNight) {
    images.push({ src: product.imageNight, alt: `${product.name} encendida`, label: 'Encendida' });
  }
  images.push({
    src: detailCrop(product.imageDay),
    alt: `Detalle de ${product.name}`,
    label: 'Detalle',
  });
  return images;
}
