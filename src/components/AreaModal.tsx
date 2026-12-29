import { DELIVERY_AREAS } from '../data/menu';
import { DeliveryArea } from '../types';

interface AreaModalProps {
  isOpen: boolean;
  selectedArea: DeliveryArea | null;
  onSelect: (area: DeliveryArea) => void;
  onClose: () => void;
}

export function AreaModal({ isOpen, selectedArea, onSelect, onClose }: AreaModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-gutter-lg">
      <div
        className="absolute inset-0 bg-on-surface/45 animate-pb-fade"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Select delivery area"
        className="relative z-10 w-full max-w-md bg-surface-card rounded-t-2xl md:rounded-2xl p-gutter-xl shadow-xl animate-pb-modal flex flex-col gap-gutter-lg"
      >
        <div className="flex items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-display text-headline-sm text-on-surface">Select Delivery Area</h2>
            <p className="font-body text-body-sm text-secondary-text">
              Delivered directly by our own kitchen team.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close delivery area picker"
            className="w-10 h-10 rounded-full bg-surface-container text-on-surface flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm max-h-[60vh] overflow-y-auto">
          {DELIVERY_AREAS.map((area) => {
            const isSelected = selectedArea?.id === area.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => {
                  onSelect(area);
                  onClose();
                }}
                className={`w-full p-gutter-md rounded-xl border text-left flex items-center justify-between gap-gutter-md transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-primary bg-surface-container'
                    : 'border-outline bg-surface-card hover:border-primary'
                }`}
              >
                <div>
                  <p className="font-label text-label-lg text-on-surface">
                    {area.name}, {area.city}
                  </p>
                  <p className="font-body text-body-sm text-secondary-text">
                    {area.eta} · Min order ₹{area.minOrder}
                  </p>
                </div>
                <span className="font-label text-label-md text-primary whitespace-nowrap">
                  {area.fee === 0 ? 'Free' : `₹${area.fee} fee`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
