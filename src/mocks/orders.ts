import type { Order } from '../types/store';

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'PED-2612-01',
    createdAt: '2026-12-17 18:42',
    items: [
      {
        sku: 'LUM-COL-01',
        name: 'Colgante Monolito Ø38',
        quantity: 2,
        unitPrice: 504000,
      },
      {
        sku: 'LUM-APL-01',
        name: 'Aplique Pliegue Yeso',
        quantity: 1,
        unitPrice: 318000,
      },
    ],
    total: 1326000,
    customer: {
      name: 'Estudio M. Ferraro',
      phone: '351 555 0147',
      location: 'Nueva Córdoba',
      delivery: 'Envío a domicilio',
      payment: 'Transferencia',
      notes: 'Entrega obra antes del viernes 16:00. Factura A.',
    },
    status: 'COORDINANDO',
  },
  {
    id: 'PED-2612-02',
    createdAt: '2026-12-18 11:15',
    items: [
      {
        sku: 'LUM-PIE-01',
        name: 'Luminaria de Pie Arco Bronce',
        quantity: 1,
        unitPrice: 816000,
      },
    ],
    total: 816000,
    customer: {
      name: 'Clara Benítez',
      phone: '351 555 0183',
      location: '',
      delivery: 'Retiro',
      payment: 'Mercado Pago',
      notes: 'Paso a retirar el sábado por la mañana.',
    },
    status: 'NUEVO',
  },
];
