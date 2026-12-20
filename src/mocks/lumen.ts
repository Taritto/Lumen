import { LIGHTING_TYPES, type StoreConfig } from '../types/store';

export const LUMEN_STORE: StoreConfig = {
  id: 'lumen',
  name: 'LUMEN',
  tagline: 'Lámparas para cada ambiente de tu casa.',
  whatsappPhone: '5491155550192',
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
  about: {
    title: 'Lámparas elegidas una por una',
    paragraphs: [
      'Somos Lumen, una tienda virtual de iluminación en Córdoba. Seleccionamos lámparas de diseño en materiales nobles —latón, piedra, alabastro, madera— pensadas para durar y para que cada ambiente se sienta cálido.',
      'Te asesoramos según el espacio, la altura y el tipo de luz que necesitás, y coordinamos la entrega o el retiro directamente por WhatsApp.',
    ],
    facts: [
      { label: 'Ubicación', value: 'Córdoba Capital' },
      { label: 'Envíos', value: 'A todo el país' },
      { label: 'Atención', value: 'Por WhatsApp, en el día' },
    ],
    image:
      'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=1200&h=1400&q=80',
    imageAlt: 'Detalle de una lámpara colgante encendida',
  },
  contact: {
    address: 'Av. Córdoba 111, Córdoba Capital',
    hours: ['Lun a Vie 10 a 19 h', 'Sáb 10 a 14 h'],
    email: 'hola@lumen.com.ar',
    instagram: '@lumen.iluminacion',
  },
  products: [
    {
      sku: 'LUM-COL-01',
      name: 'Colgante Monolito 38 cm',
      lightingType: 'COLGANTES',
      price: 504000,
      specs: ['Hormigón gris · 38 cm', 'Luz cálida · LED incluido'],
      imageDay:
        'https://images.unsplash.com/photo-1693691469493-cec106bc9805?auto=format&fit=crop&w=960&h=1200&q=80',
      imageNight:
        'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-10', price: 462000 },
        { date: '2026-09-18', price: 486000 },
        { date: '2026-11-24', price: 504000 },
      ],
    },
    {
      sku: 'LUM-COL-02',
      name: 'Colgante Campana Latón',
      lightingType: 'COLGANTES',
      price: 612000,
      specs: ['Latón cepillado · 45 cm', 'Luz cálida · Rosca común E27'],
      imageDay:
        'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-18', price: 570000 },
        { date: '2026-10-02', price: 594000 },
        { date: '2026-12-01', price: 612000 },
      ],
    },
    {
      sku: 'LUM-APL-01',
      name: 'Aplique de Pared Yeso',
      lightingType: 'APLIQUES',
      price: 318000,
      specs: ['Yeso blanco · 32 cm', 'Luz suave · Apto baño'],
      imageDay:
        'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=960&h=1200&q=80',
      imageNight:
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-10', price: 294000 },
        { date: '2026-10-05', price: 306000 },
        { date: '2026-12-01', price: 318000 },
      ],
    },
    {
      sku: 'LUM-APL-02',
      name: 'Aplique Cilindro Bronce',
      lightingType: 'APLIQUES',
      price: 354000,
      specs: ['Bronce oscuro · 24 cm', 'Doble luz · Arriba y abajo'],
      imageDay:
        'https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-05', price: 324000 },
        { date: '2026-11-11', price: 354000 },
      ],
    },
    {
      sku: 'LUM-PIE-01',
      name: 'Lámpara de Pie Arco Bronce',
      lightingType: 'DE PIE',
      price: 816000,
      specs: ['Bronce y piedra · 1,78 m', 'Luz cálida · Intensidad regulable'],
      imageDay:
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=960&h=1200&q=80',
      imageNight:
        'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-02', price: 768000 },
        { date: '2026-10-20', price: 792000 },
        { date: '2026-12-03', price: 816000 },
      ],
    },
    {
      sku: 'LUM-PIE-02',
      name: 'Lámpara de Pie Trípode Nogal',
      lightingType: 'DE PIE',
      price: 708000,
      specs: ['Madera nogal y lino · 1,52 m', 'Luz cálida · Rosca común E27'],
      imageDay:
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-12', price: 660000 },
        { date: '2026-10-18', price: 684000 },
        { date: '2026-12-02', price: 708000 },
      ],
    },
    {
      sku: 'LUM-SOB-01',
      name: 'Velador Hongo Piedra',
      lightingType: 'SOBREMESA',
      price: 408000,
      specs: ['Piedra natural · 31 cm', 'Luz cálida · Encendido táctil'],
      imageDay:
        'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-22', price: 378000 },
        { date: '2026-11-15', price: 408000 },
      ],
    },
    {
      sku: 'LUM-SOB-02',
      name: 'Lámpara de Escritorio Negra',
      lightingType: 'SOBREMESA',
      price: 294000,
      specs: ['Hierro negro · 42 cm', 'Brazo móvil · Luz directa'],
      imageDay:
        'https://images.unsplash.com/photo-1534105615256-13940a56ff44?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-14', price: 270000 },
        { date: '2026-11-28', price: 294000 },
      ],
    },
    {
      sku: 'LUM-PLA-01',
      name: 'Plafón Disco Alabastro',
      lightingType: 'PLAFONES',
      price: 552000,
      specs: ['Alabastro natural · 40 cm', 'Luz pareja · Para techo'],
      imageDay:
        'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-07-08', price: 510000 },
        { date: '2026-09-29', price: 534000 },
        { date: '2026-12-04', price: 552000 },
      ],
    },
    {
      sku: 'LUM-EXT-01',
      name: 'Baliza Exterior Hormigón',
      lightingType: 'EXTERIOR',
      price: 378000,
      specs: ['Hormigón exterior · 65 cm', 'Apto lluvia · Ideal jardín'],
      imageDay:
        'https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?auto=format&fit=crop&w=960&h=1200&q=80',
      priceHistory: [
        { date: '2026-08-20', price: 348000 },
        { date: '2026-11-30', price: 378000 },
      ],
    },
  ],
};
