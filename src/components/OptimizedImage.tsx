import { useCallback, useEffect, useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

/**
 * 16:9 hero/card image with explicit dimensions to prevent CLS,
 * subtle dark-emerald placeholder background, synchronous cache-hit detection,
 * an 800ms safety visibility fallback so slow networks stream visibly,
 * and graceful error fallback (never leaves a pure black block).
 */
export function OptimizedImage({
  src,
  alt,
  priority = false,
  className = '',
}: OptimizedImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const isLoaded = loadedSrc === src;
  const isFailed = failedSrc === src;

  const handleImgRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth > 0) {
        setLoadedSrc(src);
      }
    },
    [src]
  );

  // 800ms safety fallback: reveal progressive image stream even on Slow 4G
  useEffect(() => {
    if (isLoaded || isFailed) return;
    const timer = window.setTimeout(() => {
      setLoadedSrc(src);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [src, isLoaded, isFailed]);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#141913] via-[#0f130e] to-[#192016]">
      {(!isLoaded || isFailed) && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex items-center justify-center p-4 text-center ${
            !isFailed ? 'skeleton-shimmer' : ''
          }`}
        >
          {isFailed && (
            <span className="font-mono text-xs uppercase tracking-wider text-[#b0b5ae]">
              Dropty Editorial Graphic
            </span>
          )}
        </div>
      )}
      {!isFailed && (
        <img
          ref={handleImgRef}
          src={src}
          alt={alt}
          width={1280}
          height={720}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`relative h-full w-full object-cover transition-opacity duration-200 motion-reduce:transition-none ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
