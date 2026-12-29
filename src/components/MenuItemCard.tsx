import { MenuItem } from '../types';
import { DietBadge } from './DietBadge';
import { FoodImage } from './FoodImage';

interface MenuItemCardProps {
  item: MenuItem;
  qty: number;
  variant?: 'vertical' | 'horizontal';
  showBestsellerOnCustom?: boolean;
  onAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
}

export function MenuItemCard({
  item,
  qty,
  variant = 'vertical',
  showBestsellerOnCustom = false,
  onAdd,
  onIncrement,
  onDecrement,
  onCustomize,
}: MenuItemCardProps) {
  const priceText = item.price !== null ? `₹${item.price}` : 'Owner-set price';
  const mobilePriceText = item.price !== null ? `₹${item.price}` : 'Custom price';

  if (variant === 'horizontal') {
    return (
      <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline p-gutter-md flex items-stretch gap-gutter-md">
        <button
          type="button"
          onClick={() => (item.custom ? onCustomize(item) : onAdd(item))}
          className="relative w-24 h-24 rounded-md overflow-hidden shrink-0 bg-surface-container cursor-pointer"
          aria-label={`View ${item.name}`}
        >
          <FoodImage src={item.img} alt={item.name} className="w-full h-full object-cover" />
        </button>

        <div className="flex-1 flex flex-col justify-between gap-gutter-xs min-w-0">
          <div>
            <div className="flex items-center gap-gutter-xs">
              <DietBadge diet={item.diet} />
              <h2 className="font-title text-title-md text-on-surface-card truncate">
                {item.name}
              </h2>
            </div>
            <p className="font-body text-body-sm text-secondary-text line-clamp-2 mt-gutter-xs">
              {item.desc}
            </p>
            {item.custom && (
              <button
                type="button"
                onClick={() => onCustomize(item)}
                className="font-label text-label-sm text-primary underline mt-1 cursor-pointer"
              >
                Customisable
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
            <span className="font-headline text-headline-sm text-on-surface-card tabular-nums">
              {mobilePriceText}
            </span>

            {qty > 0 ? (
              <div className="inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-sm rounded-full bg-primary text-on-primary">
                <button
                  type="button"
                  onClick={() => onDecrement(item)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-primary-20 cursor-pointer"
                >
                  &minus;
                </button>
                <span className="font-label text-label-md tabular-nums px-1">{qty}</span>
                <button
                  type="button"
                  onClick={() => (item.custom ? onCustomize(item) : onIncrement(item))}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-primary-20 cursor-pointer"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => (item.custom ? onCustomize(item) : onAdd(item))}
                className="inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-lg rounded-full bg-fresh-lime text-on-fresh-lime hover:bg-lime-95 transition-colors duration-state-change font-label text-label-md whitespace-nowrap cursor-pointer"
              >
                + Add
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-surface-card text-on-surface-card rounded-xl border border-outline overflow-hidden flex flex-col h-full group">
      <div
        className="relative aspect-[4/3] overflow-hidden bg-surface-container cursor-pointer"
        onClick={() => (item.custom ? onCustomize(item) : undefined)}
      >
        <FoodImage
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-hover ease-card-hover"
        />
        {item.bestseller && (
          <span className="absolute top-gutter-md left-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-fresh-lime text-on-fresh-lime font-label text-label-sm">
            Bestseller
          </span>
        )}
        {item.custom && !showBestsellerOnCustom && (
          <span
            className={`absolute ${
              item.bestseller ? 'bottom-gutter-md' : 'top-gutter-md'
            } left-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-surface-card text-primary font-label text-label-sm border border-outline`}
          >
            Customisable
          </span>
        )}
        {item.custom && showBestsellerOnCustom && (
          <span className="absolute top-gutter-md left-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-surface-card text-primary font-label text-label-sm border border-outline">
            Customisable
          </span>
        )}
      </div>

      <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-sm">
        <header className="flex items-center gap-gutter-sm">
          <DietBadge diet={item.diet} />
          <h3 className="font-title text-title-md text-on-surface-card leading-snug">
            {item.name}
            {item.subtitle && (
              <span className="font-body text-body-sm text-secondary-text ml-1">
                ({item.subtitle})
              </span>
            )}
          </h3>
        </header>

        <p className="font-body text-body-sm text-secondary-text flex-1">{item.desc}</p>

        <footer className="pt-gutter-sm flex items-center justify-between gap-gutter-md">
          <span className="font-headline text-headline-sm text-on-surface-card tabular-nums">
            {priceText}
          </span>

          {qty > 0 ? (
            <div className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-sm rounded-full bg-primary text-on-primary">
              <button
                type="button"
                onClick={() => onDecrement(item)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary-20 transition-colors cursor-pointer"
              >
                &minus;
              </button>
              <span className="font-label text-label-lg tabular-nums px-1">{qty}</span>
              <button
                type="button"
                onClick={() => (item.custom ? onCustomize(item) : onIncrement(item))}
                aria-label={`Increase quantity of ${item.name}`}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary-20 transition-colors cursor-pointer"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => (item.custom ? onCustomize(item) : onAdd(item))}
              className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-fresh-lime text-on-fresh-lime hover:bg-lime-95 transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span className="font-label text-label-lg">Add</span>
            </button>
          )}
        </footer>
      </div>
    </article>
  );
}
