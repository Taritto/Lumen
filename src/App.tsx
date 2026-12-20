import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogPage } from './components/CatalogPage';
import { ContactSection } from './components/ContactSection';
import { DemoControlBar } from './components/DemoControlBar';
import { EditorialHero } from './components/EditorialHero';
import { Footer } from './components/Footer';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SellerView } from './components/SellerView';
import { SiteHeader } from './components/SiteHeader';
import { LUMEN_STORE } from './mocks/lumen';
import { INITIAL_ORDERS } from './mocks/orders';
import type {
  CartItem,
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
import { HOME_SECTION_IDS, navigate, useHashRoute } from './utils/router';
import { loadFromStorage, saveToStorage } from './utils/storage';

// v6: pedidos con teléfono, entrega y pago (v5 sumó la ficha técnica de productos)
const STORAGE_KEYS = {
  catalog: 'lumen_catalog_v6',
  cart: 'lumen_cart_v6',
  orders: 'lumen_orders_v6',
  syncLog: 'lumen_synclog_v6',
} as const;

export function App() {
  const { route, param: routeParam, tick: routeTick } = useHashRoute();
  const [themeMode, setThemeMode] = useState<ThemeMode>('gallery');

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

  const isSellerView = route === 'panel';
  const isHome = route === 'inicio' || route === 'quienes-somos' || route === 'contacto';

  // Sincroniza data-theme en <html> manteniendo la arquitectura de tokens CSS en :root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  useEffect(() => {
    const titles: Record<typeof route, string> = {
      inicio: 'Iluminación',
      'quienes-somos': 'Quiénes somos',
      contacto: 'Contacto',
      catalogo: 'Catálogo',
      producto:
        LUMEN_STORE.products.find((product) => product.sku === routeParam)?.name ?? 'Producto',
      panel: 'Panel de ventas',
    };
    document.title = `${LUMEN_STORE.name} — ${titles[route]}`;
  }, [route, routeParam]);

  // Al cambiar de ruta: ir arriba, o a la sección de la home si corresponde
  useEffect(() => {
    const sectionId = HOME_SECTION_IDS[route];
    const frame = window.requestAnimationFrame(() => {
      const target = sectionId ? document.getElementById(sectionId) : null;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [route, routeTick]);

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

  const handleAddToCart = (sku: string, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.sku === sku);
      return existing
        ? prev.map((item) =>
            item.sku === sku ? { ...item, quantity: item.quantity + quantity } : item,
          )
        : [...prev, { sku, quantity }];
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
          unitPrice: product.price,
        };
      })
      .filter((item): item is OrderItem => item !== null);

    const total = orderItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const now = new Date();
    const orderId = `PED-${String(now.getFullYear()).slice(-2)}${padTwoDigits(
      now.getMonth() + 1,
    )}-${padTwoDigits(orders.length + 1)}`;

    const newOrder: Order = {
      id: orderId,
      createdAt: formatTimestamp(now),
      items: orderItems,
      total,
      customer: {
        ...customer,
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        location: customer.delivery === 'Envío a domicilio' ? customer.location.trim() : '',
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
      total,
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
        // Redondeo a miles de pesos para que los precios se vean prolijos
        const nextPrice = Math.max(
          product.price + 1000,
          Math.round((product.price * factor) / 1000) * 1000,
        );
        accumulatedDelta += ((nextPrice - product.price) / product.price) * 100;

        return {
          ...product,
          price: nextPrice,
          priceHistory: [...product.priceHistory, { date: isoDate, price: nextPrice }],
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

  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      {/* Barra superior discreta de control de demo */}
      <DemoControlBar
        activeView={isSellerView ? 'seller' : 'client'}
        pendingOrdersCount={pendingOrdersCount}
        onSelectView={(view) => navigate(view === 'seller' ? 'panel' : 'inicio')}
      />

      {/* Header común a todas las vistas */}
      <SiteHeader
        store={LUMEN_STORE}
        route={route}
        themeMode={themeMode}
        cartCount={cartItemCount}
        onToggleTheme={() => setThemeMode((prev) => (prev === 'gallery' ? 'nocturne' : 'gallery'))}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <div className="flex-1">
        {isHome && (
          <main>
            <EditorialHero store={LUMEN_STORE} themeMode={themeMode} />
            <AboutSection store={LUMEN_STORE} />
            <ContactSection store={LUMEN_STORE} />
          </main>
        )}

        {route === 'catalogo' && (
          <CatalogPage
            store={LUMEN_STORE}
            products={products}
            filteredProducts={filteredProducts}
            themeMode={themeMode}
            activeType={activeType}
            searchQuery={searchQuery}
            onSelectType={setActiveType}
            onChangeSearch={setSearchQuery}
            onAddToCart={handleAddToCart}
          />
        )}

        {route === 'producto' && (
          <ProductDetailPage
            store={LUMEN_STORE}
            products={products}
            sku={routeParam}
            themeMode={themeMode}
            onAddToCart={handleAddToCart}
          />
        )}

        {isSellerView && (
          <SellerView
            store={LUMEN_STORE}
            products={products}
            orders={orders}
            lastSync={lastSync}
            isSyncing={isSyncing}
            onChangeOrderStatus={handleChangeOrderStatus}
            onSimulateSync={handleSimulateExcelSync}
          />
        )}
      </div>

      {/* Footer único para todas las vistas */}
      <Footer store={LUMEN_STORE} />

      <CartDrawer
        isOpen={isCartOpen}
        products={products}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckout}
        onGoToSellerView={() => navigate('panel')}
      />
    </div>
  );
}

export default App;
