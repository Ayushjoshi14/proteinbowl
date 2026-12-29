import { DietType } from '../types';

interface DietBadgeProps {
  diet: DietType;
}

export function DietBadge({ diet }: DietBadgeProps) {
  const isNonVeg = diet === 'nonveg';
  return (
    <span
      className={`inline-flex items-center justify-center w-4 h-4 rounded-sm border shrink-0 ${
        isNonVeg ? 'border-error' : 'border-success'
      }`}
      title={isNonVeg ? 'Non-Vegetarian' : 'Vegetarian'}
      aria-label={isNonVeg ? 'Non-Vegetarian' : 'Vegetarian'}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isNonVeg ? 'bg-error' : 'bg-success'
        }`}
      />
    </span>
  );
}
