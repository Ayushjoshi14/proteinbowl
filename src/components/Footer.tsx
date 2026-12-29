import { AppView } from '../types';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenPolicy: (policy: 'privacy' | 'terms' | 'refund' | 'delivery') => void;
}

export function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  return (
    <footer id="footer-contact" className="bg-deep-green text-on-deep-green mt-auto pb-20 md:pb-0">
      <div className="max-w-[1280px] mx-auto px-page-margin-mobile md:px-page-margin-desktop py-section-sm grid grid-cols-1 md:grid-cols-4 gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-full bg-fresh-lime text-on-fresh-lime flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                rice_bowl
              </span>
            </span>
            <span className="font-display text-headline-sm text-on-deep-green uppercase">
              PROTEIN BOWL
            </span>
          </div>
          <p className="font-body text-body-md text-primary-90">
            Fuel Your Day. Eat Good. Feel Good.
          </p>
          <p className="font-body text-body-sm text-primary-90">
            12th Main Road, Indiranagar, Bengaluru
          </p>
          <p className="font-body text-body-sm text-primary-90">
            Open daily, 9:00 AM – 10:30 PM
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-title text-title-md text-fresh-lime">Explore</h3>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors cursor-pointer"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'why-protein-bowl')}
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors cursor-pointer"
          >
            Track Orders
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('delivery')}
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors cursor-pointer"
          >
            Delivery information
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-title text-title-md text-fresh-lime">Connect</h3>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors"
          >
            WhatsApp
          </a>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-title text-title-md text-fresh-lime">Policies</h3>
          <button
            type="button"
            onClick={() => onOpenPolicy('privacy')}
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors cursor-pointer"
          >
            Privacy policy
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('terms')}
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors cursor-pointer"
          >
            Terms and conditions
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('refund')}
            className="font-body text-body-md text-on-deep-green hover:text-fresh-lime transition-colors cursor-pointer"
          >
            Refund and cancellation policy
          </button>
        </div>
      </div>
    </footer>
  );
}
