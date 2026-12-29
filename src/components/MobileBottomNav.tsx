import { AppView } from '../types';

interface MobileBottomNavProps {
  activeView: AppView;
  showCartBar: boolean;
  bagCount: number;
  subtotal: number;
  hasCustomPricedItem: boolean;
  onNavigate: (view: AppView) => void;
  onOpenCart: () => void;
}

export function MobileBottomNav({
  activeView,
  showCartBar,
  bagCount,
  subtotal,
  hasCustomPricedItem,
  onNavigate,
  onOpenCart,
}: MobileBottomNavProps) {
  const navItems: Array<{ view: AppView; label: string; icon: string }> = [
    { view: 'home', label: 'Home', icon: 'home' },
    { view: 'menu', label: 'Menu', icon: 'restaurant_menu' },
    { view: 'orders', label: 'Orders', icon: 'receipt_long' },
    { view: 'profile', label: 'Profile', icon: 'person' },
  ];

  return (
    <div className="md:hidden">
      {/* Floating Sticky Mobile Cart Bar */}
      {showCartBar && bagCount > 0 && (
        <div className="fixed bottom-[68px] inset-x-4 z-40">
          <button
            type="button"
            onClick={onOpenCart}
            className="w-full bg-primary text-on-primary rounded-full px-gutter-xl py-gutter-md shadow-md flex items-center justify-between gap-gutter-md cursor-pointer"
          >
            <span className="font-label text-label-lg tabular-nums">
              {bagCount} {bagCount === 1 ? 'item' : 'items'} | ₹{subtotal}
              {hasCustomPricedItem ? '+' : ''}
            </span>
            <span className="inline-flex items-center gap-gutter-xs bg-fresh-lime text-on-fresh-lime px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap">
              View Cart
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>
        </div>
      )}

      {/* Sticky Mobile Bottom Navigation Shell */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 inset-x-0 z-40 bg-surface-card border-t border-outline px-gutter-md py-gutter-xs grid grid-cols-4 gap-gutter-xs"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.view;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className={`flex flex-col items-center justify-center min-h-[48px] transition-colors duration-state-change cursor-pointer ${
                isActive ? 'text-primary' : 'text-secondary-text'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
