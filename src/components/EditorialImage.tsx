import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#23201C] text-[#FAF7F2]/80 p-6 text-center ${className}`}
      >
        <Utensils className="w-7 h-7 mb-2 text-[#B84A2E]" aria-hidden="true" />
        <span className="font-display text-base font-medium">
          {fallbackTitle || 'El Camion Cantina'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
