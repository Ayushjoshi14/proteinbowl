import { AppView, DeliveryArea } from '../types';

interface HeaderProps {
  activeView: AppView;
  bagCount: number;
  selectedArea: DeliveryArea | null;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenAreaModal: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
}

export function Header({
  activeView,
  bagCount,
  selectedArea,
  onNavigate,
  onOpenAreaModal,
  onOpenSearch,
  onOpenCart,
}: HeaderProps) {
  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-deep-green text-on-deep-green py-gutter-xs md:py-gutter-sm px-page-margin-mobile md:px-gutter-2xl">
        <div className="max-w-[1280px] mx-auto flex items-center justify-center md:justify-between gap-gutter-md">
          <p className="font-label text-label-sm md:text-label-md text-on-deep-green flex items-center gap-gutter-sm">
            <span
              className="hidden md:inline-block w-2 h-2 rounded-full bg-fresh-lime shrink-0"
              aria-hidden="true"
            />
            <span>Freshly made. Directly delivered. No middlemen.</span>
          </p>
          <span className="hidden md:inline font-body text-body-sm text-primary-90 whitespace-nowrap shrink-0">
            Direct Kitchen Delivery · Free over ₹299
          </span>
        </div>
      </div>

      {/* Unified Responsive Top Header Shell */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile md:px-page-margin-desktop py-gutter-md md:py-gutter-lg flex items-center justify-between gap-gutter-sm md:gap-gutter-xl">
          {/* Left: Brand + Desktop Nav */}
          <div className="flex items-center gap-gutter-2xl min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-gutter-xs md:gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm shrink-0 cursor-pointer"
            >
              <span className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-primary text-fresh-lime flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
                  rice_bowl
                </span>
              </span>
              <span className="font-display text-title-md md:text-headline-sm text-primary tracking-tight uppercase whitespace-nowrap">
                PROTEIN BOWL
              </span>
            </button>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-xl">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={`font-label text-label-lg py-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                  activeView === 'home'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-secondary-text hover:text-primary border-b-2 border-transparent'
                }`}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className={`font-label text-label-lg py-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                  activeView === 'menu'
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-secondary-text hover:text-primary border-b-2 border-transparent'
                }`}
              >
                Menu
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'why-protein-bowl')}
                className="font-label text-label-lg text-secondary-text hover:text-primary py-gutter-xs border-b-2 border-transparent whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => onNavigate(activeView, 'footer-contact')}
                className="font-label text-label-lg text-secondary-text hover:text-primary py-gutter-xs border-b-2 border-transparent whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-gutter-sm md:gap-gutter-md shrink-0">
            {/* Delivery Area selector (both mobile & desktop) */}
            <button
              type="button"
              onClick={onOpenAreaModal}
              className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full bg-surface-card border border-outline text-on-surface hover:border-primary transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary text-[16px] md:text-[18px]" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-md text-on-surface whitespace-nowrap max-w-[92px] sm:max-w-[140px] truncate">
                <span className="md:hidden">{selectedArea ? selectedArea.name : 'Area'}</span>
                <span className="hidden md:inline">
                  {selectedArea ? selectedArea.name : 'Select Delivery Area'}
                </span>
              </span>
              <span className="material-symbols-outlined text-secondary-text text-[16px] md:text-[18px]" aria-hidden="true">
                expand_more
              </span>
            </button>

            {/* Desktop Search */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search menu"
              className="hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-card border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                search
              </span>
            </button>

            {/* Desktop Account */}
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              aria-label="Customer account"
              className={`hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border transition-colors duration-state-change shrink-0 cursor-pointer ${
                activeView === 'profile' || activeView === 'orders'
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-card border-outline text-on-surface hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                person
              </span>
            </button>

            {/* Shopping Bag (mobile & desktop) */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag with ${bagCount} items`}
              className="relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-card border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shopping_bag
              </span>
              {bagCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-burnt-orange text-on-burnt-orange font-label text-label-sm flex items-center justify-center tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>

            {/* Desktop Order Now CTA */}
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="hidden md:inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-sm rounded-full bg-fresh-lime text-on-fresh-lime hover:bg-lime-95 transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span className="font-label text-label-lg whitespace-nowrap">Order Now</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
