import { useState } from 'react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function FoodImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'rice_bowl',
}: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-surface-container text-primary flex flex-col items-center justify-center gap-2 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[32px] text-primary/70" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label text-label-sm text-secondary-text line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
