import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'fitness_center',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container via-surface-container-low to-crimson-tint/40 text-on-surface-variant p-4 ${className}`}
      >
        <span className="material-symbols-outlined text-headline-md text-on-crimson-tint" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="text-body-sm text-center text-on-surface-variant max-w-[20ch] line-clamp-2">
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
