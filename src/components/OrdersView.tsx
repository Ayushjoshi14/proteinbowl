import { OrderRecord } from '../types';

interface OrdersViewProps {
  orders: OrderRecord[];
  onExploreMenu: () => void;
  onReorder: (order: OrderRecord) => void;
}

export function OrdersView({ orders, onExploreMenu, onReorder }: OrdersViewProps) {
  return (
    <div className="flex-1 max-w-[960px] w-full mx-auto px-page-margin-mobile md:px-page-margin-desktop py-gutter-xl md:py-section-sm pb-28 md:pb-section-lg flex flex-col gap-gutter-xl">
      <div>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase">
          Your Orders
        </h1>
        <p className="font-body text-body-md md:text-body-lg text-secondary-text mt-gutter-xs">
          Recent direct kitchen deliveries and receipts.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-surface-card border border-outline rounded-2xl p-gutter-2xl text-center flex flex-col items-center gap-gutter-md">
          <div className="w-16 h-16 rounded-full bg-surface-container text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
              receipt_long
            </span>
          </div>
          <h2 className="font-headline text-headline-sm text-on-surface">No orders placed yet</h2>
          <p className="font-body text-body-md text-secondary-text max-w-md">
            Once you place a direct order, your confirmation and receipt will appear here.
          </p>
          <button
            type="button"
            onClick={onExploreMenu}
            className="min-h-[48px] px-gutter-2xl rounded-full bg-fresh-lime text-on-fresh-lime font-label text-label-lg cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-lg">
          {orders.map((order) => (
            <article
              key={order.id}
              className="bg-surface-card border border-outline rounded-2xl p-gutter-xl flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-md">
                <div>
                  <h2 className="font-title text-title-md text-on-surface tabular-nums">
                    Order #{order.id}
                  </h2>
                  <p className="font-body text-body-sm text-secondary-text">
                    {order.placedAt} · {order.areaName} · {order.paymentMethod}
                  </p>
                </div>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-surface-container text-primary font-label text-label-sm">
                  {order.status}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                {order.items.map((item, idx) => (
                  <div key={`${item.itemId}-${idx}`} className="flex justify-between gap-4 text-body-md">
                    <span className="text-on-surface">
                      {item.qty} × {item.name}
                      {item.sauce ? ` · ${item.sauce}` : ''}
                    </span>
                    <span className="tabular-nums text-secondary-text shrink-0">
                      {item.unitPrice !== null ? `₹${item.unitPrice * item.qty}` : 'Custom price'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline pt-gutter-md">
                <div className="font-headline text-headline-sm text-on-surface tabular-nums">
                  Total: ₹{order.total}
                  {order.hasCustomPricedItem ? '+' : ''}
                </div>
                <button
                  type="button"
                  onClick={() => onReorder(order)}
                  className="min-h-[40px] px-gutter-lg rounded-full bg-fresh-lime text-on-fresh-lime hover:bg-lime-95 transition-colors font-label text-label-md cursor-pointer"
                >
                  Reorder Items
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
