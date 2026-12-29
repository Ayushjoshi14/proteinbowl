import { useEffect, useMemo, useState } from 'react';
import { AreaModal } from './components/AreaModal';
import { CartDrawer } from './components/CartDrawer';
import { CustomizationModal } from './components/CustomizationModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomepageView } from './components/HomepageView';
import { MenuView } from './components/MenuView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OrdersView } from './components/OrdersView';
import { PolicyModal, PolicyType } from './components/PolicyModal';
import { ProfileView } from './components/ProfileView';
import { DELIVERY_AREAS, getMenuItemById } from './data/menu';
import {
  AppView,
  CartLine,
  CustomerProfile,
  DeliveryArea,
  DietType,
  MenuCategory,
  MenuItem,
  OrderRecord,
} from './types';

const STORAGE_KEYS = {
  cart: 'protein_bowl_cart_v1',
  areaId: 'protein_bowl_area_v1',
  profile: 'protein_bowl_profile_v1',
  orders: 'protein_bowl_orders_v1',
};

const DEFAULT_CART: CartLine[] = [
  { key: 'chicken-rice-bowl', itemId: 'chicken-rice-bowl', qty: 2 },
];

const DEFAULT_PROFILE: CustomerProfile = {
  name: '',
  phone: '',
  email: '',
  address: '',
  areaId: DELIVERY_AREAS[0].id,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDiet, setActiveDiet] = useState<DietType | null>(null);
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'asc' | 'desc'>('default');
  const [focusSearchTrigger, setFocusSearchTrigger] = useState(0);

  const [cart, setCart] = useState<CartLine[]>(() =>
    readStorage<CartLine[]>(STORAGE_KEYS.cart, DEFAULT_CART)
  );
  const [areaId, setAreaId] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.areaId, null)
  );
  const [profile, setProfile] = useState<CustomerProfile>(() =>
    readStorage<CustomerProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAreaModalOpen, setIsAreaModalOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.areaId, JSON.stringify(areaId));
    } catch {
      // ignore quota errors
    }
  }, [areaId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const selectedArea: DeliveryArea | null = useMemo(
    () => DELIVERY_AREAS.find((a) => a.id === areaId) ?? null,
    [areaId]
  );

  const { bagCount, subtotal, hasCustomPricedItem } = useMemo(() => {
    let count = 0;
    let sum = 0;
    let customPrice = false;
    for (const line of cart) {
      const item = getMenuItemById(line.itemId);
      if (!item) continue;
      count += line.qty;
      if (item.price !== null) {
        sum += item.price * line.qty;
      } else {
        customPrice = true;
      }
    }
    return { bagCount: count, subtotal: sum, hasCustomPricedItem: customPrice };
  }, [cart]);

  const getItemQty = (itemId: string) =>
    cart.filter((line) => line.itemId === itemId).reduce((acc, line) => acc + line.qty, 0);

  const handleNavigate = (view: AppView, sectionId?: string) => {
    setActiveView(view);
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBrowseCategory = (category: MenuCategory) => {
    setActiveCategory(category);
    setActiveView('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSearch = () => {
    setActiveView('menu');
    setFocusSearchTrigger((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addItemToCart = (
    item: MenuItem,
    options?: { sauce?: string; prep?: string; note?: string; qty?: number }
  ) => {
    const qtyToAdd = options?.qty ?? 1;
    const keyParts = [item.id, options?.sauce ?? '', options?.prep ?? '', options?.note ?? ''];
    const key = keyParts.join('||');

    setCart((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, qty: line.qty + qtyToAdd } : line
        );
      }
      return [
        ...prev,
        {
          key,
          itemId: item.id,
          qty: qtyToAdd,
          sauce: options?.sauce,
          prep: options?.prep,
          note: options?.note,
        },
      ];
    });
    showToast(`Added ${item.name} to bag`);
  };

  const handleIncrementItem = (item: MenuItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((line) => line.itemId === item.id);
      if (idx === -1) {
        return [...prev, { key: item.id, itemId: item.id, qty: 1 }];
      }
      return prev.map((line, i) => (i === idx ? { ...line, qty: line.qty + 1 } : line));
    });
  };

  const handleDecrementItem = (item: MenuItem) => {
    setCart((prev) => {
      let lastIdx = -1;
      for (let i = prev.length - 1; i >= 0; i -= 1) {
        if (prev[i].itemId === item.id) {
          lastIdx = i;
          break;
        }
      }
      if (lastIdx === -1) return prev;
      const target = prev[lastIdx];
      if (target.qty <= 1) {
        return prev.filter((_, i) => i !== lastIdx);
      }
      return prev.map((line, i) => (i === lastIdx ? { ...line, qty: line.qty - 1 } : line));
    });
  };

  const handleUpdateLineQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    );
  };

  const handlePlaceOrder = (
    draft: Omit<OrderRecord, 'id' | 'placedAt' | 'status'>
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...draft,
      id: `PB${1042 + orders.length}`,
      placedAt: new Date().toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Preparing',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setProfile((prev) => ({
      ...prev,
      name: draft.customerName,
      phone: draft.customerPhone,
      address: draft.address,
      areaId: selectedArea?.id ?? prev.areaId,
    }));
    return newOrder;
  };

  const handleReorder = (order: OrderRecord) => {
    const lines: CartLine[] = order.items.map((item) => ({
      key: [item.itemId, item.sauce ?? '', item.prep ?? '', item.note ?? ''].join('||'),
      itemId: item.itemId,
      qty: item.qty,
      sauce: item.sauce,
      prep: item.prep,
      note: item.note,
    }));
    setCart(lines);
    setIsCartOpen(true);
    showToast(`Added items from #${order.id}`);
  };

  const handleDietToggle = (diet: DietType) => {
    setActiveDiet((prev) => (prev === diet ? null : diet));
  };

  const handleClearFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setActiveDiet(null);
    setOnlyBestsellers(false);
    setSortBy('default');
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-surface text-on-surface">
      <Header
        activeView={activeView}
        bagCount={bagCount}
        selectedArea={selectedArea}
        onNavigate={handleNavigate}
        onOpenAreaModal={() => setIsAreaModalOpen(true)}
        onOpenSearch={handleOpenSearch}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1 flex flex-col">
        {activeView === 'home' && (
          <HomepageView
            getItemQty={getItemQty}
            onBrowseCategory={handleBrowseCategory}
            onExploreMenu={() => handleNavigate('menu')}
            onAdd={(item) => addItemToCart(item)}
            onIncrement={handleIncrementItem}
            onDecrement={handleDecrementItem}
            onCustomize={(item) => setCustomizingItem(item)}
          />
        )}

        {activeView === 'menu' && (
          <MenuView
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            activeDiet={activeDiet}
            onlyBestsellers={onlyBestsellers}
            sortBy={sortBy}
            focusSearchTrigger={focusSearchTrigger}
            getItemQty={getItemQty}
            onCategoryChange={setActiveCategory}
            onSearchChange={setSearchQuery}
            onDietToggle={handleDietToggle}
            onBestsellerToggle={() => setOnlyBestsellers((prev) => !prev)}
            onSortChange={setSortBy}
            onClearFilters={handleClearFilters}
            onAdd={(item) => addItemToCart(item)}
            onIncrement={handleIncrementItem}
            onDecrement={handleDecrementItem}
            onCustomize={(item) => setCustomizingItem(item)}
          />
        )}

        {activeView === 'orders' && (
          <OrdersView
            orders={orders}
            onExploreMenu={() => handleNavigate('menu')}
            onReorder={handleReorder}
          />
        )}

        {activeView === 'profile' && (
          <ProfileView
            profile={profile}
            orderCount={orders.length}
            onSaveProfile={(updated) => {
              setProfile(updated);
              setAreaId(updated.areaId);
              showToast('Profile details saved');
            }}
            onViewOrders={() => handleNavigate('orders')}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      <MobileBottomNav
        activeView={activeView}
        showCartBar={activeView === 'menu'}
        bagCount={bagCount}
        subtotal={subtotal}
        hasCustomPricedItem={hasCustomPricedItem}
        onNavigate={(view) => handleNavigate(view)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        selectedArea={selectedArea}
        profile={profile}
        onClose={() => setIsCartOpen(false)}
        onOpenAreaModal={() => setIsAreaModalOpen(true)}
        onUpdateLineQty={handleUpdateLineQty}
        onClearCart={() => setCart([])}
        onBrowseMenu={() => handleNavigate('menu')}
        onPlaceOrder={handlePlaceOrder}
        onViewOrders={() => handleNavigate('orders')}
      />

      <CustomizationModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onConfirm={(item, opts) => addItemToCart(item, opts)}
      />

      <AreaModal
        isOpen={isAreaModalOpen}
        selectedArea={selectedArea}
        onSelect={(area) => {
          setAreaId(area.id);
          showToast(`Delivery set to ${area.name}`);
        }}
        onClose={() => setIsAreaModalOpen(false)}
      />

      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-deep-green text-on-deep-green px-gutter-xl py-gutter-sm rounded-full shadow-lg font-label text-label-md whitespace-nowrap animate-pb-modal"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
