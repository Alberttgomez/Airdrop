import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

/**
 * 16:9 hero/card image with explicit dimensions to prevent CLS,
 * subtle dark-emerald placeholder background, graceful fallback on error
 * (never leaves a pure black block), and immediate visibility so fades
 * can never stall into empty rectangles.
 */
export function OptimizedImage({
  src,
  alt,
  priority = false,
  className = '',
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#141913] via-[#0f130e] to-[#192016]">
      {(!loaded || failed) && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex items-center justify-center p-4 text-center ${
            !failed ? 'skeleton-shimmer' : ''
          }`}
        >
          {failed && (
            <span className="font-mono text-xs uppercase tracking-wider text-[#b0b5ae]">
              Dropty Editorial Graphic
            </span>
          )}
        </div>
      )}
      {!failed && (
        <img
          src={src}
          alt={alt}
          width={1280}
          height={720}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative h-full w-full object-cover transition-opacity duration-200 ${
            loaded ? 'opacity-100' : 'opacity-[0.01]'
          } ${className}`}
        />
      )}
    </div>
  );
}
