import type { Order } from '../types/store';

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'PED-2612-01',
    createdAt: '2026-12-17 18:42',
    currency: 'ARS',
    exchangeRateArs: 1200,
    items: [
      {
        sku: 'LUM-COL-01',
        name: 'Colgante Monolito Ø38',
        quantity: 2,
        unitPriceUsd: 420,
      },
      {
        sku: 'LUM-APL-01',
        name: 'Aplique Pliegue Yeso',
        quantity: 1,
        unitPriceUsd: 265,
      },
    ],
    totalUsd: 1105,
    customer: {
      name: 'Estudio M. Ferraro',
      location: 'Palermo, CABA',
      notes: 'Entrega obra antes del viernes 16:00. Factura A.',
    },
    status: 'COORDINANDO',
  },
  {
    id: 'PED-2612-02',
    createdAt: '2026-12-18 11:15',
    currency: 'USD',
    exchangeRateArs: 1200,
    items: [
      {
        sku: 'LUM-PIE-01',
        name: 'Luminaria de Pie Arco Bronce',
        quantity: 1,
        unitPriceUsd: 680,
      },
    ],
    totalUsd: 680,
    customer: {
      name: 'Clara Benítez',
      location: 'Vicente López, GBA',
      notes: 'Retiro por showroom con aviso previo.',
    },
    status: 'NUEVO',
  },
];
