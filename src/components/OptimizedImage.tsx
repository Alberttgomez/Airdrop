import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

/**
 * 16:9 hero/card image with explicit dimensions to prevent CLS,
 * subtle dark-emerald skeleton background instead of pure black flash,
 * eager + high-priority loading above the fold, and lazy loading below.
 */
export function OptimizedImage({
  src,
  alt,
  priority = false,
  className = '',
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#141713] via-[#10130f] to-[#1a1f16]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-[#d3f372]/[0.06] to-transparent"
        />
      )}
      <img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
