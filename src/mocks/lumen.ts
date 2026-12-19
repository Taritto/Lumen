import { LIGHTING_TYPES, type StoreConfig } from '../types/store';

export const LUMEN_STORE: StoreConfig = {
  id: 'lumen',
  name: 'LUMEN',
  tagline: 'Lámparas para cada ambiente de tu casa.',
  whatsappPhone: '5491155550192',
  exchangeRateArs: 1200,
  lightingTypes: LIGHTING_TYPES,
  themes: {
    gallery: {
      bgSurface: '#F4F1EA',
      bgElevated: '#EAE5DA',
      textPrimary: '#141413',
      textMuted: '#57534A',
      borderHairline: '#D6CFC2',
      accent: '#7E5229',
    },
    nocturne: {
      bgSurface: '#0E0E0D',
      bgElevated: '#1A1917',
      textPrimary: '#F2EFE9',
      textMuted: '#A39E93',
      borderHairline: '#2E2C28',
      accent: '#D99B52',
    },
  },
  hero: {
    indexLabel: 'COLECCIÓN 2026',
    title: 'Iluminación simple para cada espacio',
    subtitle: 'Lámparas para cada ambiente. Elegí y pedí directo por WhatsApp.',
    featuredSku: 'LUM-COL-01',
    imageDay:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&h=1120&q=85',
    imageNight:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1400&h=1120&q=85',
    imageAlt: 'Ambiente con lámpara colgante LUMEN',
  },
  products: [
    {
      sku: 'LUM-COL-01',
      name: 'Colgante Monolito 38 cm',
      lightingType: 'COLGANTES',
      priceUsd: 420,
      specs: ['Hormigón gris · 38 cm', 'Luz cálida · LED incluido'],
      imageDay:
        'https://images.unsplash.com/photo-1693691469493-cec106bc9805?auto=format&fit=crop&w=960&h=1200&q=80',
      imageNight:
        'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-10', priceUsd: 385 },
        { date: '2026-09-18', priceUsd: 405 },
        { date: '2026-11-24', priceUsd: 420 },
      ],
    },
    {
      sku: 'LUM-COL-02',
      name: 'Colgante Campana Latón',
      lightingType: 'COLGANTES',
      priceUsd: 510,
      specs: ['Latón cepillado · 45 cm', 'Luz cálida · Rosca común E27'],
      imageDay:
        'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-18', priceUsd: 475 },
        { date: '2026-10-02', priceUsd: 495 },
        { date: '2026-12-01', priceUsd: 510 },
      ],
    },
    {
      sku: 'LUM-APL-01',
      name: 'Aplique de Pared Yeso',
      lightingType: 'APLIQUES',
      priceUsd: 265,
      specs: ['Yeso blanco · 32 cm', 'Luz suave · Apto baño'],
      imageDay:
        'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=960&h=1200&q=80',
      imageNight:
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-10', priceUsd: 245 },
        { date: '2026-10-05', priceUsd: 255 },
        { date: '2026-12-01', priceUsd: 265 },
      ],
    },
    {
      sku: 'LUM-APL-02',
      name: 'Aplique Cilindro Bronce',
      lightingType: 'APLIQUES',
      priceUsd: 295,
      specs: ['Bronce oscuro · 24 cm', 'Doble luz · Arriba y abajo'],
      imageDay:
        'https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-05', priceUsd: 270 },
        { date: '2026-11-11', priceUsd: 295 },
      ],
    },
    {
      sku: 'LUM-PIE-01',
      name: 'Lámpara de Pie Arco Bronce',
      lightingType: 'DE PIE',
      priceUsd: 680,
      specs: ['Bronce y piedra · 1,78 m', 'Luz cálida · Intensidad regulable'],
      imageDay:
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=960&h=1200&q=80',
      imageNight:
        'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-02', priceUsd: 640 },
        { date: '2026-10-20', priceUsd: 660 },
        { date: '2026-12-03', priceUsd: 680 },
      ],
    },
    {
      sku: 'LUM-PIE-02',
      name: 'Lámpara de Pie Trípode Nogal',
      lightingType: 'DE PIE',
      priceUsd: 590,
      specs: ['Madera nogal y lino · 1,52 m', 'Luz cálida · Rosca común E27'],
      imageDay:
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-12', priceUsd: 550 },
        { date: '2026-10-18', priceUsd: 570 },
        { date: '2026-12-02', priceUsd: 590 },
      ],
    },
    {
      sku: 'LUM-SOB-01',
      name: 'Velador Hongo Piedra',
      lightingType: 'SOBREMESA',
      priceUsd: 340,
      specs: ['Piedra natural · 31 cm', 'Luz cálida · Encendido táctil'],
      imageDay:
        'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-22', priceUsd: 315 },
        { date: '2026-11-15', priceUsd: 340 },
      ],
    },
    {
      sku: 'LUM-SOB-02',
      name: 'Lámpara de Escritorio Negra',
      lightingType: 'SOBREMESA',
      priceUsd: 245,
      specs: ['Hierro negro · 42 cm', 'Brazo móvil · Luz directa'],
      imageDay:
        'https://images.unsplash.com/photo-1534105615256-13940a56ff44?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-14', priceUsd: 225 },
        { date: '2026-11-28', priceUsd: 245 },
      ],
    },
    {
      sku: 'LUM-PLA-01',
      name: 'Plafón Disco Alabastro',
      lightingType: 'PLAFONES',
      priceUsd: 460,
      specs: ['Alabastro natural · 40 cm', 'Luz pareja · Para techo'],
      imageDay:
        'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-08', priceUsd: 425 },
        { date: '2026-09-29', priceUsd: 445 },
        { date: '2026-12-04', priceUsd: 460 },
      ],
    },
    {
      sku: 'LUM-EXT-01',
      name: 'Baliza Exterior Hormigón',
      lightingType: 'EXTERIOR',
      priceUsd: 315,
      specs: ['Hormigón exterior · 65 cm', 'Apto lluvia · Ideal jardín'],
      imageDay:
        'https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-20', priceUsd: 290 },
        { date: '2026-11-30', priceUsd: 315 },
      ],
    },
  ],
};
