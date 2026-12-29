import { useMemo, useRef, useEffect } from 'react';
import { MENU_FILTER_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { DietType, MenuCategory, MenuItem } from '../types';
import { MenuItemCard } from './MenuItemCard';

interface MenuViewProps {
  activeCategory: MenuCategory;
  searchQuery: string;
  activeDiet: DietType | null;
  onlyBestsellers: boolean;
  sortBy: 'default' | 'asc' | 'desc';
  focusSearchTrigger: number;
  getItemQty: (itemId: string) => number;
  onCategoryChange: (cat: MenuCategory) => void;
  onSearchChange: (q: string) => void;
  onDietToggle: (diet: DietType) => void;
  onBestsellerToggle: () => void;
  onSortChange: (sort: 'default' | 'asc' | 'desc') => void;
  onClearFilters: () => void;
  onAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
}

export function MenuView({
  activeCategory,
  searchQuery,
  activeDiet,
  onlyBestsellers,
  sortBy,
  focusSearchTrigger,
  getItemQty,
  onCategoryChange,
  onSearchChange,
  onDietToggle,
  onBestsellerToggle,
  onSortChange,
  onClearFilters,
  onAdd,
  onIncrement,
  onDecrement,
  onCustomize,
}: MenuViewProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusSearchTrigger > 0) {
      searchInputRef.current?.focus();
    }
  }, [focusSearchTrigger]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (activeDiet && item.diet !== activeDiet) return false;
      if (onlyBestsellers && !item.bestseller) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q) &&
        !item.desc.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'asc') {
      return [...list].sort((a, b) => (a.price ?? 9999) - (b.price ?? 9999));
    }
    if (sortBy === 'desc') {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return list;
  }, [activeCategory, searchQuery, activeDiet, onlyBestsellers, sortBy]);

  return (
    <div className="flex-1 max-w-[1280px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop pt-gutter-lg md:py-section-sm pb-36 md:pb-section-lg flex flex-col gap-gutter-lg md:gap-gutter-2xl">
      {/* Editorial Menu Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg md:gap-gutter-xl">
        <div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase">
            WHAT ARE YOU CRAVING TODAY?
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-secondary-text mt-gutter-xs">
            Freshly made. Seriously delicious.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="relative w-full md:w-auto md:min-w-[280px]">
            <span
              className="material-symbols-outlined text-secondary-text text-[20px] absolute left-gutter-lg top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              ref={searchInputRef}
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search bowls, subs, shakes..."
              className="w-full min-h-[48px] md:min-h-[44px] pl-12 pr-gutter-lg py-gutter-sm rounded-full bg-surface-card border border-outline-strong text-body-md text-on-surface placeholder:text-muted-text focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>

          <select
            id="price-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'default' | 'asc' | 'desc')}
            aria-label="Sort by price"
            className="hidden md:block min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-surface-card border border-outline-strong text-label-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none cursor-pointer"
          >
            <option value="default">Sort: Recommended</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </section>

      {/* Sticky Category & Dietary Filter Bar */}
      <section className="md:sticky md:top-[76px] z-20 bg-surface py-gutter-xs md:py-gutter-md md:border-b border-outline flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-xs">
          {MENU_FILTER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => onCategoryChange(cat.value)}
                className={`shrink-0 min-h-[40px] px-gutter-lg rounded-full font-label text-label-md whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-outline text-on-surface hover:border-primary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onDietToggle('veg')}
              className={`inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md rounded-full border font-label text-label-md text-on-surface transition-colors cursor-pointer ${
                activeDiet === 'veg'
                  ? 'border-primary bg-surface-container'
                  : 'border-outline bg-surface-card hover:border-primary'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true" />
              <span className="md:hidden">Veg</span>
              <span className="hidden md:inline">Veg Only</span>
            </button>

            <button
              type="button"
              onClick={() => onDietToggle('nonveg')}
              className={`inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md rounded-full border font-label text-label-md text-on-surface transition-colors cursor-pointer ${
                activeDiet === 'nonveg'
                  ? 'border-primary bg-surface-container'
                  : 'border-outline bg-surface-card hover:border-primary'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-error" aria-hidden="true" />
              <span>Non-Veg</span>
            </button>

            <button
              type="button"
              onClick={onBestsellerToggle}
              className={`inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md rounded-full border font-label text-label-md text-on-surface transition-colors cursor-pointer ${
                onlyBestsellers
                  ? 'border-primary bg-surface-container'
                  : 'border-outline bg-surface-card hover:border-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">
                star
              </span>
              <span>Bestsellers</span>
            </button>
          </div>

          <p className="font-body text-body-sm text-secondary-text tabular-nums">
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </section>

      {/* Product Grid / Empty State */}
      {filteredItems.length === 0 ? (
        <div className="bg-surface-card border border-outline rounded-2xl p-gutter-2xl text-center flex flex-col items-center gap-gutter-md">
          <span className="material-symbols-outlined text-[40px] text-muted-text" aria-hidden="true">
            search_off
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface">No items match your filters</h2>
          <p className="font-body text-body-md text-secondary-text max-w-md">
            Try clearing your search or switching back to all categories to explore the full menu.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="min-h-[44px] px-gutter-xl rounded-full bg-primary text-on-primary font-label text-label-lg cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {/* Mobile horizontal product list */}
          <section id="m-menu-list" className="flex md:hidden flex-col gap-gutter-md">
            {filteredItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                qty={getItemQty(item.id)}
                variant="horizontal"
                onAdd={onAdd}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onCustomize={onCustomize}
              />
            ))}
          </section>

          {/* Desktop responsive product grid */}
          <section
            id="menu-grid"
            className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-xl items-stretch"
          >
            {filteredItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                qty={getItemQty(item.id)}
                variant="vertical"
                onAdd={onAdd}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onCustomize={onCustomize}
              />
            ))}
          </section>
        </>
      )}
    </div>
  );
}
