import { useState, useEffect } from 'react';
import { MenuItem } from '../types';
import { DietBadge } from './DietBadge';
import { FoodImage } from './FoodImage';

interface CustomizationModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem, options: { sauce?: string; prep?: string; note?: string; qty: number }) => void;
}

export function CustomizationModal({ item, onClose, onConfirm }: CustomizationModalProps) {
  const [sauce, setSauce] = useState<string>('');
  const [prep, setPrep] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [qty, setQty] = useState<number>(1);

  useEffect(() => {
    if (item) {
      setSauce(item.sauceOptions?.[0] ?? '');
      setPrep(item.prepOptions?.[0] ?? '');
      setNote('');
      setQty(1);
    }
  }, [item]);

  if (!item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(item, {
      sauce: sauce || undefined,
      prep: prep || undefined,
      note: note.trim() || undefined,
      qty,
    });
    onClose();
  };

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
        aria-label={`Customise ${item.name}`}
        className="relative z-10 w-full max-w-lg bg-surface-card rounded-t-2xl md:rounded-2xl overflow-hidden shadow-xl max-h-[90vh] flex flex-col animate-pb-modal"
      >
        <div className="relative aspect-[16/9] bg-surface-container shrink-0">
          <FoodImage src={item.img} alt={item.name} className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customisation"
            className="absolute top-gutter-md right-gutter-md w-10 h-10 rounded-full bg-surface-card text-on-surface flex items-center justify-center shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-gutter-xl flex flex-col gap-gutter-lg">
          <div>
            <div className="flex items-center gap-gutter-sm">
              <DietBadge diet={item.diet} />
              <h2 className="font-display text-headline-md text-on-surface">{item.name}</h2>
            </div>
            <p className="font-body text-body-md text-secondary-text mt-1">{item.desc}</p>
            <p className="font-headline text-headline-sm text-primary mt-2 tabular-nums">
              {item.price !== null ? `₹${item.price}` : 'Owner-set price (confirmed by kitchen)'}
            </p>
          </div>

          {item.sauceOptions && item.sauceOptions.length > 0 && (
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-lg text-on-surface mb-1">
                Choose Sauce Flavour
              </legend>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {item.sauceOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSauce(option)}
                    className={`min-h-[44px] px-gutter-md rounded-xl border font-label text-label-md text-left transition-colors cursor-pointer ${
                      sauce === option
                        ? 'border-primary bg-surface-container text-primary'
                        : 'border-outline bg-surface-card text-on-surface hover:border-primary'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {item.prepOptions && item.prepOptions.length > 0 && (
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-lg text-on-surface mb-1">
                Preparation Style
              </legend>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {item.prepOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPrep(option)}
                    className={`min-h-[44px] px-gutter-md rounded-xl border font-label text-label-md text-left transition-colors cursor-pointer ${
                      prep === option
                        ? 'border-primary bg-surface-container text-primary'
                        : 'border-outline bg-surface-card text-on-surface hover:border-primary'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div>
            <label htmlFor="custom-note" className="block font-label text-label-lg text-on-surface mb-1">
              Cooking Notes (Optional)
            </label>
            <input
              id="custom-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Less spicy, extra veggies, no onions"
              className="w-full min-h-[44px] px-gutter-lg rounded-xl bg-surface border border-outline-strong text-body-md text-on-surface placeholder:text-muted-text focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-gutter-md pt-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm min-h-[48px] px-gutter-sm rounded-full bg-surface-container text-primary">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-muted cursor-pointer"
              >
                &minus;
              </button>
              <span className="font-label text-label-lg tabular-nums px-1">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-muted cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 min-h-[48px] px-gutter-xl rounded-full bg-fresh-lime text-on-fresh-lime hover:bg-lime-95 transition-colors font-label text-label-lg cursor-pointer"
            >
              Add to Bag{item.price !== null ? ` · ₹${item.price * qty}` : ''}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
