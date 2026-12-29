import { useState } from 'react';
import { FREE_DELIVERY_THRESHOLD, getMenuItemById } from '../data/menu';
import { CartLine, CustomerProfile, DeliveryArea, OrderRecord } from '../types';
import { DietBadge } from './DietBadge';
import { FoodImage } from './FoodImage';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartLine[];
  selectedArea: DeliveryArea | null;
  profile: CustomerProfile;
  onClose: () => void;
  onOpenAreaModal: () => void;
  onUpdateLineQty: (key: string, delta: number) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'placedAt' | 'status'>) => OrderRecord;
  onViewOrders: () => void;
}

export function CartDrawer({
  isOpen,
  cart,
  selectedArea,
  profile,
  onClose,
  onOpenAreaModal,
  onUpdateLineQty,
  onClearCart,
  onBrowseMenu,
  onPlaceOrder,
  onViewOrders,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState(profile.name);
  const [customerPhone, setCustomerPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'UPI on Delivery'>(
    'Cash on Delivery'
  );
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const linesWithItem = cart
    .map((line) => ({ line, item: getMenuItemById(line.itemId) }))
    .filter((entry): entry is { line: CartLine; item: NonNullable<typeof entry.item> } =>
      Boolean(entry.item)
    );

  const subtotal = linesWithItem.reduce(
    (sum, entry) => sum + (entry.item.price ?? 0) * entry.line.qty,
    0
  );
  const hasCustomPricedItem = linesWithItem.some((entry) => entry.item.price === null);
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const deliveryFee =
    subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : (selectedArea?.fee ?? 20);
  const total = subtotal + deliveryFee;

  const handleClose = () => {
    setStep('cart');
    setFormError('');
    setConfirmedOrder(null);
    onClose();
  };

  const handleStartCheckout = () => {
    setCustomerName((prev) => prev || profile.name);
    setCustomerPhone((prev) => prev || profile.phone);
    setAddress((prev) => prev || profile.address);
    setFormError('');
    setStep('checkout');
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !address.trim()) {
      setFormError('Please enter your name, phone number, and delivery address.');
      return;
    }

    const order = onPlaceOrder({
      areaName: selectedArea ? selectedArea.name : 'Indiranagar',
      address: address.trim(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      paymentMethod,
      items: linesWithItem.map(({ line, item }) => ({
        itemId: item.id,
        name: item.name,
        unitPrice: item.price,
        qty: line.qty,
        sauce: line.sauce,
        prep: line.prep,
        note: line.note,
      })),
      subtotal,
      deliveryFee,
      total,
      hasCustomPricedItem,
    });

    setConfirmedOrder(order);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-on-surface/40 animate-pb-fade"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className="relative z-10 w-full max-w-md bg-surface h-full flex flex-col shadow-xl animate-pb-drawer"
      >
        {/* Drawer Header */}
        <div className="px-gutter-xl py-gutter-lg bg-surface-card border-b border-outline flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to bag"
                className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
            )}
            <h2 className="font-display text-headline-sm text-on-surface uppercase">
              {step === 'cart' && 'Your Bag'}
              {step === 'checkout' && 'Checkout'}
              {step === 'confirmed' && 'Order Placed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="w-10 h-10 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-gutter-xl flex flex-col gap-gutter-lg">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="bg-surface-card border border-outline rounded-2xl p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-fresh-lime text-on-fresh-lime flex items-center justify-center">
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  check_circle
                </span>
              </div>
              <div>
                <h3 className="font-display text-headline-md text-on-surface">
                  Order #{confirmedOrder.id} Confirmed
                </h3>
                <p className="font-body text-body-md text-secondary-text mt-1">
                  Our kitchen is preparing your food fresh for delivery to {confirmedOrder.areaName}.
                </p>
              </div>

              <div className="w-full border-t border-outline pt-gutter-md flex flex-col gap-gutter-xs text-left">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={`${item.itemId}-${idx}`} className="flex justify-between gap-2 text-body-sm">
                    <span className="text-on-surface">
                      {item.qty} × {item.name}
                      {item.sauce ? ` (${item.sauce})` : ''}
                    </span>
                    <span className="tabular-nums text-on-surface shrink-0">
                      {item.unitPrice !== null ? `₹${item.unitPrice * item.qty}` : 'Confirmed by kitchen'}
                    </span>
                  </div>
                ))}
                <div className="border-t border-outline mt-2 pt-2 flex justify-between font-label text-label-lg text-on-surface">
                  <span>Total ({confirmedOrder.paymentMethod})</span>
                  <span className="tabular-nums">
                    ₹{confirmedOrder.total}
                    {confirmedOrder.hasCustomPricedItem ? '+' : ''}
                  </span>
                </div>
              </div>

              <div className="w-full flex flex-col gap-gutter-sm pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onViewOrders();
                  }}
                  className="w-full min-h-[48px] rounded-full bg-primary text-on-primary font-label text-label-lg cursor-pointer"
                >
                  View Order Details
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full min-h-[44px] rounded-full bg-surface-card border border-outline-strong text-primary font-label text-label-md cursor-pointer"
                >
                  Back to Browsing
                </button>
              </div>
            </div>
          ) : linesWithItem.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-md py-section-sm">
              <div className="w-16 h-16 rounded-full bg-surface-container text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  shopping_bag
                </span>
              </div>
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">Your bag is empty</h3>
                <p className="font-body text-body-md text-secondary-text mt-1">
                  Add protein bowls, sandwiches, shakes or fresh juices to get started.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onBrowseMenu();
                }}
                className="min-h-[48px] px-gutter-2xl rounded-full bg-fresh-lime text-on-fresh-lime font-label text-label-lg cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : step === 'cart' ? (
            <>
              {/* Free Delivery Progress */}
              <div className="bg-surface-container rounded-xl p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-primary">
                    {remainingForFree === 0
                      ? 'Free direct delivery unlocked'
                      : `Add ₹${remainingForFree} more for free delivery`}
                  </span>
                  <span className="font-body text-body-sm text-secondary-text tabular-nums">
                    ₹{subtotal} / ₹{FREE_DELIVERY_THRESHOLD}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-card overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Delivery Area Pill */}
              <button
                type="button"
                onClick={onOpenAreaModal}
                className="w-full bg-surface-card border border-outline rounded-xl p-gutter-md flex items-center justify-between gap-gutter-sm hover:border-primary transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-gutter-sm text-left">
                  <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-label-md text-on-surface">
                      Delivering to {selectedArea ? selectedArea.name : 'Indiranagar'}
                    </p>
                    <p className="font-body text-body-sm text-secondary-text">
                      Estimated {selectedArea ? selectedArea.eta : '20–25 min'}
                    </p>
                  </div>
                </div>
                <span className="font-label text-label-md text-primary">Change</span>
              </button>

              {/* Itemized List */}
              <div className="flex flex-col gap-gutter-md">
                {linesWithItem.map(({ line, item }) => (
                  <div
                    key={line.key}
                    className="bg-surface-card border border-outline rounded-xl p-gutter-md flex items-start gap-gutter-md"
                  >
                    <div className="w-16 h-16 rounded-md overflow-hidden shrink-0 bg-surface-container">
                      <FoodImage src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-gutter-xs">
                        <DietBadge diet={item.diet} />
                        <h3 className="font-title text-title-md text-on-surface truncate">
                          {item.name}
                        </h3>
                      </div>
                      {(line.sauce || line.prep || line.note) && (
                        <p className="font-body text-body-sm text-secondary-text mt-0.5">
                          {[line.sauce, line.prep, line.note].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      <div className="flex items-center justify-between gap-gutter-sm mt-gutter-sm">
                        <span className="font-label text-label-lg text-on-surface tabular-nums">
                          {item.price !== null ? `₹${item.price * line.qty}` : 'Custom price'}
                        </span>
                        <div className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-xs rounded-full bg-primary text-on-primary">
                          <button
                            type="button"
                            onClick={() => onUpdateLineQty(line.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-primary-20 cursor-pointer"
                          >
                            &minus;
                          </button>
                          <span className="font-label text-label-md tabular-nums px-1">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateLineQty(line.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-primary-20 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={onClearCart}
                className="self-start font-label text-label-sm text-secondary-text hover:text-error cursor-pointer"
              >
                Clear bag
              </button>
            </>
          ) : (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="flex flex-col gap-gutter-md">
              <div>
                <label htmlFor="checkout-name" className="block font-label text-label-md text-on-surface mb-1">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full min-h-[44px] px-gutter-lg rounded-xl bg-surface-card border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block font-label text-label-md text-on-surface mb-1">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full min-h-[44px] px-gutter-lg rounded-xl bg-surface-card border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block font-label text-label-md text-on-surface mb-1">
                  Delivery Address ({selectedArea ? selectedArea.name : 'Indiranagar'})
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat/House no., building name, landmark"
                  className="w-full p-gutter-md rounded-xl bg-surface-card border border-outline-strong text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none"
                />
              </div>

              <fieldset className="flex flex-col gap-gutter-sm">
                <legend className="font-label text-label-md text-on-surface mb-1">
                  Payment Method
                </legend>
                {(['Cash on Delivery', 'UPI on Delivery'] as const).map((method) => (
                  <label
                    key={method}
                    className={`flex items-center justify-between p-gutter-md rounded-xl border cursor-pointer transition-colors ${
                      paymentMethod === method
                        ? 'border-primary bg-surface-container'
                        : 'border-outline bg-surface-card'
                    }`}
                  >
                    <span className="font-label text-label-md text-on-surface">{method}</span>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="accent-primary w-4 h-4"
                    />
                  </label>
                ))}
              </fieldset>

              {formError && (
                <p className="font-body text-body-sm text-error bg-error-95 px-gutter-md py-gutter-sm rounded-lg">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && linesWithItem.length > 0 && (
          <div className="p-gutter-xl bg-surface-card border-t border-outline flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs text-body-md">
              <div className="flex justify-between text-secondary-text">
                <span>Item subtotal</span>
                <span className="tabular-nums">
                  ₹{subtotal}
                  {hasCustomPricedItem ? '+' : ''}
                </span>
              </div>
              <div className="flex justify-between text-secondary-text">
                <span>Direct delivery fee</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                </span>
              </div>
              {hasCustomPricedItem && (
                <p className="font-body text-body-sm text-secondary-text">
                  Custom-priced items are confirmed directly by our kitchen.
                </p>
              )}
              <div className="flex justify-between font-headline text-headline-sm text-on-surface pt-gutter-xs border-t border-outline mt-gutter-xs">
                <span>Total</span>
                <span className="tabular-nums">
                  ₹{total}
                  {hasCustomPricedItem ? '+' : ''}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={handleStartCheckout}
                className="w-full min-h-[52px] rounded-full bg-fresh-lime text-on-fresh-lime hover:bg-lime-95 transition-colors font-label text-label-lg cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full min-h-[52px] rounded-full bg-primary text-on-primary hover:bg-primary-20 transition-colors font-label text-label-lg cursor-pointer"
              >
                Place Order · ₹{total}
                {hasCustomPricedItem ? '+' : ''}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
