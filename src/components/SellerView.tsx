import { useState } from 'react';
import type { Order, OrderStatus, Product, StoreConfig, SyncLog } from '../types/store';
import { SellerCatalogTab } from './SellerCatalogTab';
import { SellerOrdersTab } from './SellerOrdersTab';

type SellerTab = 'orders' | 'catalog';

interface SellerViewProps {
  store: StoreConfig;
  products: Product[];
  orders: Order[];
  lastSync: SyncLog | null;
  isSyncing: boolean;
  onChangeOrderStatus: (orderId: string, status: OrderStatus) => void;
  onSimulateSync: () => void;
}

export function SellerView({
  store,
  products,
  orders,
  lastSync,
  isSyncing,
  onChangeOrderStatus,
  onSimulateSync,
}: SellerViewProps) {
  const [activeTab, setActiveTab] = useState<SellerTab>('orders');

  const newOrdersCount = orders.filter((order) => order.status === 'NUEVO').length;

  return (
    <main className="theme-surface-transition min-h-[calc(100svh-100px)] bg-surface text-ink">
      {/* Cabecera simple */}
      <div className="border-b border-hairline">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-4 px-4 py-8 sm:px-6 lg:px-8">
          <div>
            <p className="mono-meta text-[11px] text-muted">
              {store.name} · WhatsApp +{store.whatsappPhone}
            </p>
            <h1 className="font-editorial mt-2 text-4xl text-ink sm:text-5xl">Panel de ventas</h1>
          </div>

        </div>
      </div>

      {/* Pestañas: Pedidos | Precios */}
      <div className="border-b border-hairline">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-stretch">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            aria-pressed={activeTab === 'orders'}
            className={`mono-meta border-r border-hairline px-6 py-4 text-[11px] transition-colors duration-150 ${
              activeTab === 'orders'
                ? 'bg-ink text-surface'
                : 'bg-surface text-muted hover:bg-elevated hover:text-ink'
            }`}
          >
            Pedidos ({orders.length})
            {newOrdersCount > 0
              ? ` · ${newOrdersCount} ${newOrdersCount === 1 ? 'nuevo' : 'nuevos'}`
              : ''}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            aria-pressed={activeTab === 'catalog'}
            className={`mono-meta border-r border-hairline px-6 py-4 text-[11px] transition-colors duration-150 ${
              activeTab === 'catalog'
                ? 'bg-ink text-surface'
                : 'bg-surface text-muted hover:bg-elevated hover:text-ink'
            }`}
          >
            Precios ({products.length})
          </button>
        </div>
      </div>

      {/* Contenido de pestaña */}
      <div className="mx-auto max-w-[1440px] border-b border-hairline">
        {activeTab === 'orders' ? (
          <SellerOrdersTab orders={orders} onChangeOrderStatus={onChangeOrderStatus} />
        ) : (
          <SellerCatalogTab
            products={products}
            lastSync={lastSync}
            isSyncing={isSyncing}
            onSimulateSync={onSimulateSync}
          />
        )}
      </div>
    </main>
  );
}
