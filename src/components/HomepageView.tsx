import {
  EDITORIAL_IMAGE,
  HERO_IMAGE,
  HOMEPAGE_BESTSELLER_IDS,
  HOMEPAGE_CATEGORIES,
  MENU_ITEMS,
} from '../data/menu';
import { MenuCategory, MenuItem } from '../types';
import { FoodImage } from './FoodImage';
import { MenuItemCard } from './MenuItemCard';

interface HomepageViewProps {
  getItemQty: (itemId: string) => number;
  onBrowseCategory: (category: MenuCategory) => void;
  onExploreMenu: () => void;
  onAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
}

const VALUE_PROPS = [
  {
    icon: 'skillet',
    title: 'Made Fresh',
    desktopDesc: 'Prepared after you order.',
    mobileDesc: 'Prepared after you order.',
  },
  {
    icon: 'two_wheeler',
    title: 'Delivered Direct',
    desktopDesc: 'Delivered by our own team.',
    mobileDesc: 'Delivered by our own team.',
  },
  {
    icon: 'eco',
    title: 'Feel-Good Food',
    desktopDesc: 'Delicious food for everyday energy.',
    mobileDesc: 'Everyday energy.',
  },
  {
    icon: 'touch_app',
    title: 'Easy Ordering',
    desktopDesc: 'Your favourites are only a few taps away.',
    mobileDesc: 'Just a few taps.',
  },
];

export function HomepageView({
  getItemQty,
  onBrowseCategory,
  onExploreMenu,
  onAdd,
  onIncrement,
  onDecrement,
  onCustomize,
}: HomepageViewProps) {
  const bestsellers = HOMEPAGE_BESTSELLER_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id)
  ).filter((item): item is MenuItem => Boolean(item));

  const scrollToBestsellers = () => {
    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Split Hero Section (Desktop) / Stacked Hero (Mobile) */}
      <section className="max-w-[1280px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop pt-gutter-lg md:pt-gutter-2xl pb-section-sm md:pb-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-2xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md md:gap-gutter-xl">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-container text-primary font-label text-label-sm md:text-label-md uppercase">
              FRESH FOOD. GOOD MOOD.
            </span>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase text-balance">
              GOOD FOOD. GOOD MOOD. GOOD{' '}
              <span className="inline-block bg-fresh-lime text-on-fresh-lime px-gutter-sm md:px-gutter-md rounded-sm md:rounded-md">
                FUEL.
              </span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-secondary-text max-w-prose text-pretty">
              Protein-packed bowls, loaded sandwiches, refreshing shakes and feel-good food — made fresh and delivered straight to you.
            </p>

            {/* Desktop Hero CTAs */}
            <div className="hidden md:flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center min-h-[48px] px-gutter-2xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-20 transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="font-label text-label-lg">Explore Menu</span>
              </button>
              <button
                type="button"
                onClick={scrollToBestsellers}
                className="inline-flex items-center justify-center min-h-[48px] px-gutter-xl py-gutter-md rounded-full bg-surface-card text-primary border border-outline-strong hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="font-label text-label-lg">Order Your Favourites</span>
              </button>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[540px] aspect-square rounded-2xl bg-primary p-gutter-md md:p-gutter-xl flex items-center justify-center">
              <div
                className="hidden md:block absolute inset-4 rounded-2xl bg-fresh-lime/20 pointer-events-none"
                aria-hidden="true"
              />
              <FoodImage
                src={HERO_IMAGE}
                alt="Freshly grilled chicken rice bowl with colourful vegetables and herb sauce"
                className="relative z-10 w-full h-full object-cover rounded-xl"
              />

              {/* Mobile floating badge */}
              <div className="md:hidden absolute bottom-gutter-lg left-gutter-lg z-20 bg-fresh-lime text-on-fresh-lime rounded-full px-gutter-md py-gutter-xs flex items-center gap-gutter-xs shadow-sm">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  two_wheeler
                </span>
                <span className="font-label text-label-sm">Delivered Direct</span>
              </div>

              {/* Desktop floating editorial badges */}
              <div className="hidden md:flex absolute top-gutter-xl -left-gutter-md z-20 bg-surface-card border border-outline rounded-full px-gutter-lg py-gutter-sm shadow-sm items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">
                  skillet
                </span>
                <span className="font-label text-label-md text-on-surface-card">Made Fresh</span>
              </div>

              <div className="hidden md:flex absolute top-1/2 -right-gutter-md z-20 bg-fresh-lime text-on-fresh-lime rounded-full px-gutter-lg py-gutter-sm shadow-sm items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  bolt
                </span>
                <span className="font-label text-label-md">Packed With Goodness</span>
              </div>

              <div className="hidden md:flex absolute -bottom-gutter-md left-gutter-2xl z-20 bg-surface-card border border-outline rounded-full px-gutter-lg py-gutter-sm shadow-sm items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-burnt-orange text-[18px]" aria-hidden="true">
                  two_wheeler
                </span>
                <span className="font-label text-label-md text-on-surface-card">Delivered Direct</span>
              </div>
            </div>
          </div>

          {/* Mobile Hero CTAs (Stacked beneath image) */}
          <div className="md:hidden grid grid-cols-1 gap-gutter-sm">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center min-h-[48px] px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary text-center cursor-pointer"
            >
              <span className="font-label text-label-lg">Explore Menu</span>
            </button>
            <button
              type="button"
              onClick={scrollToBestsellers}
              className="inline-flex items-center justify-center min-h-[48px] px-gutter-xl py-gutter-md rounded-full bg-surface-card text-primary border border-outline-strong text-center cursor-pointer"
            >
              <span className="font-label text-label-lg">Order Your Favourites</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quick Ordering Category Strip */}
      <section className="max-w-[1280px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop pb-section-sm md:pb-section-lg">
        <div className="flex items-center justify-between gap-gutter-lg mb-gutter-md md:mb-gutter-xl">
          <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
            <span className="md:hidden">Categories</span>
            <span className="hidden md:inline">Browse by Category</span>
          </h2>
          <button
            type="button"
            onClick={onExploreMenu}
            className="font-label text-label-md md:text-label-lg text-primary hover:underline flex items-center gap-gutter-xs cursor-pointer"
          >
            <span className="md:hidden">View All →</span>
            <span className="hidden md:inline">View Full Menu</span>
            <span className="hidden md:inline material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Mobile horizontal pill strip */}
        <div className="flex md:hidden items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-xs">
          {HOMEPAGE_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => onBrowseCategory(cat.category)}
              className={`shrink-0 inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full font-label text-label-md whitespace-nowrap cursor-pointer ${
                idx === 0
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-card border border-outline text-on-surface'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Desktop 8-column category card grid */}
        <div className="hidden md:grid grid-cols-4 xl:grid-cols-8 gap-gutter-md">
          {HOMEPAGE_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => onBrowseCategory(cat.category)}
              className={`rounded-xl p-gutter-lg flex flex-col items-center justify-center gap-gutter-sm text-center transition-colors duration-state-change cursor-pointer ${
                idx === 0
                  ? 'bg-primary text-on-primary hover:bg-primary-20'
                  : 'bg-surface-card text-on-surface-card border border-outline hover:border-primary'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[28px] ${
                  idx === 0 ? 'text-fresh-lime' : 'text-primary'
                }`}
                aria-hidden="true"
              >
                {cat.icon}
              </span>
              <span className="font-label text-label-md">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Bestsellers Section */}
      <section
        id="bestsellers"
        className="max-w-[1280px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop pb-section-sm md:pb-section-lg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-xs md:gap-gutter-lg mb-gutter-lg md:mb-gutter-2xl">
          <div>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase">
              THE GOOD STUFF.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-secondary-text mt-gutter-xs">
              Meet the favourites worth coming back for.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreMenu}
            className="hidden md:inline font-label text-label-lg text-primary hover:underline cursor-pointer"
          >
            See all {MENU_ITEMS.length} items →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg md:gap-gutter-xl items-stretch">
          {bestsellers.map((item, idx) => (
            <div key={item.id} className={idx >= 2 ? 'hidden md:block' : ''}>
              <MenuItemCard
                item={item}
                qty={getItemQty(item.id)}
                showBestsellerOnCustom={item.id === 'cottage-sandwich'}
                onAdd={onAdd}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onCustomize={onCustomize}
              />
            </div>
          ))}
        </div>

        <div className="mt-gutter-lg md:hidden">
          <button
            type="button"
            onClick={onExploreMenu}
            className="w-full min-h-[44px] rounded-full bg-surface-card border border-outline-strong font-label text-label-md text-primary cursor-pointer"
          >
            See all {MENU_ITEMS.length} items →
          </button>
        </div>
      </section>

      {/* Why Protein Bowl Section */}
      <section
        id="why-protein-bowl"
        className="max-w-[1280px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop pb-section-sm md:pb-section-lg"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-xl items-stretch">
          {VALUE_PROPS.map((prop) => (
            <article
              key={prop.title}
              className="bg-surface-card text-on-surface-card rounded-xl border border-outline p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-xs md:gap-gutter-md h-full"
            >
              <div className="md:w-12 md:h-12 md:rounded-lg md:bg-surface-container text-primary flex items-center md:justify-center">
                <span className="material-symbols-outlined text-[22px] md:text-[24px]" aria-hidden="true">
                  {prop.icon}
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface-card">{prop.title}</h3>
              <p className="font-body text-body-sm md:text-body-md text-secondary-text">
                <span className="md:hidden">{prop.mobileDesc}</span>
                <span className="hidden md:inline">{prop.desktopDesc}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Brand Editorial Section (Desktop) */}
      <section className="hidden md:block max-w-[1280px] w-full mx-auto px-page-margin-desktop pb-section-lg">
        <div className="bg-surface-card border border-outline rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto">
            <FoodImage
              src={EDITORIAL_IMAGE}
              alt="Protein Bowl café spread with fresh bowls, toasted sandwiches, and protein shakes"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-gutter-2xl lg:p-section-sm flex flex-col items-start justify-center gap-gutter-lg">
            <span className="font-label text-label-md text-primary uppercase">
              REAL FOOD. REAL FUEL.
            </span>
            <h2 className="font-display text-headline-lg text-on-surface-card uppercase text-balance">
              EAT GOOD. FEEL BETTER. REPEAT.
            </h2>
            <p className="font-body text-body-lg text-secondary-text text-pretty">
              Good food doesn&apos;t have to be complicated. We bring together fresh ingredients, bold flavours and satisfying meals for your everyday routine.
            </p>
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center min-h-[48px] px-gutter-xl py-gutter-md rounded-full bg-primary text-on-primary hover:bg-primary-20 transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">Discover Our Menu</span>
            </button>
          </div>
        </div>
      </section>

      {/* How It Works (Desktop) */}
      <section className="hidden md:block max-w-[1280px] w-full mx-auto px-page-margin-desktop pb-section-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          <div className="bg-surface-container rounded-xl p-gutter-2xl flex flex-col gap-gutter-sm">
            <span className="font-display text-headline-lg text-primary tabular-nums">01.</span>
            <h3 className="font-headline text-headline-sm text-on-surface-container">
              Pick your favourites.
            </h3>
            <p className="font-body text-body-md text-secondary-text">
              Choose from rice bowls, sandwiches, subs, shakes, and fruit bowls.
            </p>
          </div>
          <div className="bg-surface-container rounded-xl p-gutter-2xl flex flex-col gap-gutter-sm">
            <span className="font-display text-headline-lg text-primary tabular-nums">02.</span>
            <h3 className="font-headline text-headline-sm text-on-surface-container">
              Make it yours.
            </h3>
            <p className="font-body text-body-md text-secondary-text">
              Select flavours like Peri Peri or BBQ and add cooking notes in seconds.
            </p>
          </div>
          <div className="bg-surface-container rounded-xl p-gutter-2xl flex flex-col gap-gutter-sm">
            <span className="font-display text-headline-lg text-primary tabular-nums">03.</span>
            <h3 className="font-headline text-headline-sm text-on-surface-container">
              We deliver it fresh.
            </h3>
            <p className="font-body text-body-md text-secondary-text">
              Cooked after you order and brought straight to your door by our own team.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="max-w-[1280px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop pb-section-sm md:pb-section-lg">
        <div className="bg-primary text-on-primary rounded-2xl p-gutter-xl md:px-gutter-2xl md:py-section-lg text-left md:text-center flex flex-col items-start md:items-center gap-gutter-md md:gap-gutter-xl">
          <h2 className="font-display text-headline-lg-mobile md:text-display-lg text-fresh-lime uppercase max-w-3xl text-balance">
            YOUR NEXT FAVOURITE MEAL IS WAITING.
          </h2>
          <p className="md:hidden font-body text-body-md text-primary-90">
            Eat Good. Feel Better. Repeat.
          </p>
          <button
            type="button"
            onClick={onExploreMenu}
            className="inline-flex items-center justify-center min-h-[48px] md:min-h-[52px] px-gutter-xl md:px-gutter-2xl py-gutter-md rounded-full bg-fresh-lime text-on-fresh-lime hover:bg-lime-95 transition-colors duration-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">Order Now</span>
          </button>
        </div>
      </section>
    </div>
  );
}
