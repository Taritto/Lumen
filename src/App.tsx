import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogFilterBar } from './components/CatalogFilterBar';
import { CatalogGrid } from './components/CatalogGrid';
import { ClientHeader } from './components/ClientHeader';
import { DemoControlBar } from './components/DemoControlBar';
import { EditorialHero } from './components/EditorialHero';
import { Footer } from './components/Footer';
import { SellerView } from './components/SellerView';
import { LUMEN_STORE } from './mocks/lumen';
import { INITIAL_ORDERS } from './mocks/orders';
import type {
  AppView,
  CartItem,
  CurrencyCode,
  CustomerDetails,
  LightingType,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  SyncLog,
  ThemeMode,
} from './types/store';
import {
  buildWhatsAppCheckoutUrl,
  formatIsoDate,
  formatTimestamp,
  padTwoDigits,
} from './utils/format';
import { loadFromStorage, saveToStorage } from './utils/storage';

const STORAGE_KEYS = {
  catalog: 'lumen_catalog_v3',
  cart: 'lumen_cart_v3',
  orders: 'lumen_orders_v3',
  syncLog: 'lumen_synclog_v3',
} as const;

export function App() {
  const [activeView, setActiveView] = useState<AppView>('client');
  const [themeMode, setThemeMode] = useState<ThemeMode>('gallery');
  const [currency, setCurrency] = useState<CurrencyCode>('ARS');

  const [activeType, setActiveType] = useState<LightingType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(STORAGE_KEYS.catalog, LUMEN_STORE.products),
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.cart, []),
  );

  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage<Order[]>(STORAGE_KEYS.orders, INITIAL_ORDERS),
  );

  const [lastSync, setLastSync] = useState<SyncLog | null>(() =>
    loadFromStorage<SyncLog | null>(STORAGE_KEYS.syncLog, null),
  );

  // Sincroniza data-theme en <html> manteniendo la arquitectura de tokens CSS en :root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', themeMode);
    document.title = `${LUMEN_STORE.name} — Galería Arquitectónica`;
  }, [themeMode]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.catalog, products);
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.cart, cartItems);
  }, [cartItems]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.syncLog, lastSync);
  }, [lastSync]);

  const pendingOrdersCount = useMemo(
    () => orders.filter((order) => order.status === 'NUEVO').length,
    [orders],
  );

  const cartItemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesType = activeType === null || product.lightingType === activeType;
      if (!matchesType) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.sku.toLowerCase().includes(normalizedQuery) ||
        product.lightingType.toLowerCase().includes(normalizedQuery) ||
        product.specs[0].toLowerCase().includes(normalizedQuery) ||
        product.specs[1].toLowerCase().includes(normalizedQuery)
      );
    });
  }, [products, activeType, searchQuery]);

  const handleAddToCart = (sku: string) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.sku === sku);
      return existing
        ? prev.map((item) =>
            item.sku === sku ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...prev, { sku, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (sku: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.sku === sku ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (sku: string) => {
    setCartItems((prev) => prev.filter((item) => item.sku !== sku));
  };

  const handleCheckout = (customer: CustomerDetails) => {
    const productMap = new Map(products.map((product) => [product.sku, product]));
    const orderItems: OrderItem[] = cartItems
      .map((cartItem) => {
        const product = productMap.get(cartItem.sku);
        if (!product) {
          return null;
        }
        return {
          sku: product.sku,
          name: product.name,
          quantity: cartItem.quantity,
          unitPriceUsd: product.priceUsd,
        };
      })
      .filter((item): item is OrderItem => item !== null);

    const totalUsd = orderItems.reduce((sum, item) => sum + item.unitPriceUsd * item.quantity, 0);
    const now = new Date();
    const orderId = `PED-${String(now.getFullYear()).slice(-2)}${padTwoDigits(
      now.getMonth() + 1,
    )}-${padTwoDigits(orders.length + 1)}`;

    const newOrder: Order = {
      id: orderId,
      createdAt: formatTimestamp(now),
      currency,
      exchangeRateArs: LUMEN_STORE.exchangeRateArs,
      items: orderItems,
      totalUsd,
      customer: {
        name: customer.name.trim(),
        location: customer.location.trim(),
        notes: customer.notes.trim(),
      },
      status: 'NUEVO',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);

    const whatsappUrl = buildWhatsAppCheckoutUrl({
      store: LUMEN_STORE,
      orderId,
      items: orderItems,
      currency,
      totalUsd,
      customer: newOrder.customer,
    });

    return { orderId, whatsappUrl };
  };

  const handleChangeOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order)),
    );
  };

  const handleSimulateExcelSync = () => {
    if (isSyncing) {
      return;
    }
    setIsSyncing(true);
    const currentList = products;

    window.setTimeout(() => {
      const now = new Date();
      const isoDate = formatIsoDate(now);
      let accumulatedDelta = 0;

      const updatedList = currentList.map((product, index) => {
        const factor = 1.03 + (index % 3) * 0.01;
        const nextPrice = Math.max(product.priceUsd + 1, Math.round(product.priceUsd * factor));
        accumulatedDelta += ((nextPrice - product.priceUsd) / product.priceUsd) * 100;

        return {
          ...product,
          priceUsd: nextPrice,
          priceHistory: [...product.priceHistory, { date: isoDate, priceUsd: nextPrice }],
        };
      });

      const averageDelta =
        currentList.length > 0
          ? Math.round((accumulatedDelta / currentList.length) * 10) / 10
          : 4;

      setProducts(updatedList);
      setLastSync({
        timestamp: formatTimestamp(now),
        updatedSkus: currentList.length,
        deltaPercent: averageDelta,
      });
      setIsSyncing(false);
    }, 450);
  };

  const handleExploreCatalog = () => {
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-surface text-ink">
      {/* 1. Barra superior discreta de control de demo */}
      <DemoControlBar
        activeView={activeView}
        pendingOrdersCount={pendingOrdersCount}
        onSelectView={setActiveView}
      />

      {activeView === 'client' ? (
        <>
          {/* 2. Vista Cliente */}
          <ClientHeader
            store={LUMEN_STORE}
            products={products}
            activeType={activeType}
            searchQuery={searchQuery}
            themeMode={themeMode}
            currency={currency}
            cartCount={cartItemCount}
            onSelectType={setActiveType}
            onChangeSearch={setSearchQuery}
            onChangeTheme={setThemeMode}
            onChangeCurrency={setCurrency}
            onOpenCart={() => setIsCartOpen(true)}
          />

          <main>
            <EditorialHero
              store={LUMEN_STORE}
              themeMode={themeMode}
              onExplore={handleExploreCatalog}
            />

            <CatalogGrid
              products={filteredProducts}
              currency={currency}
              exchangeRateArs={LUMEN_STORE.exchangeRateArs}
              themeMode={themeMode}
              activeType={activeType}
              searchQuery={searchQuery}
              onAddToCart={handleAddToCart}
              onResetFilters={() => {
                setActiveType(null);
                setSearchQuery('');
              }}
            />

            <CatalogFilterBar
              lightingTypes={LUMEN_STORE.lightingTypes}
              activeType={activeType}
              resultCount={filteredProducts.length}
              onSelectType={setActiveType}
            />
          </main>

          <Footer store={LUMEN_STORE} />

          <CartDrawer
            isOpen={isCartOpen}
            store={LUMEN_STORE}
            products={products}
            cartItems={cartItems}
            currency={currency}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onCheckout={handleCheckout}
            onGoToSellerView={() => setActiveView('seller')}
          />
        </>
      ) : (
        /* 3. Vista Vendedor */
        <SellerView
          store={LUMEN_STORE}
          products={products}
          orders={orders}
          themeMode={themeMode}
          lastSync={lastSync}
          isSyncing={isSyncing}
          onChangeTheme={setThemeMode}
          onChangeOrderStatus={handleChangeOrderStatus}
          onSimulateSync={handleSimulateExcelSync}
        />
      )}
    </div>
  );
}

export default App;
