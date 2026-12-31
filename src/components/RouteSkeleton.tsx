export function RouteSkeleton({ variant = 'grid' }: { variant?: 'grid' | 'article' | 'table' }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="mx-auto min-h-[100vh] max-w-[1280px] space-y-8 px-5 py-10 sm:px-8 lg:px-12"
      style={{ overflowAnchor: 'none' }}
    >
      {/* Header Skeleton */}
      <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0f100f] p-7 sm:p-9">
        <div className="h-3 w-36 rounded skeleton-shimmer" />
        <div className="h-9 w-3/4 max-w-xl rounded-lg skeleton-shimmer" />
        <div className="h-4 w-full max-w-2xl rounded skeleton-shimmer" />
        <div className="h-4 w-2/3 max-w-lg rounded skeleton-shimmer" />
      </div>

      {variant === 'article' ? (
        <div className="mx-auto max-w-[740px] space-y-6 rounded-2xl border border-white/10 bg-[#0f100f] p-7 sm:p-10">
          <div className="h-4 w-48 rounded skeleton-shimmer" />
          <div className="h-10 w-full rounded-lg skeleton-shimmer" />
          <div className="h-5 w-5/6 rounded skeleton-shimmer" />
          <div className="aspect-[16/9] w-full rounded-xl skeleton-shimmer" />
          <div className="space-y-3 pt-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`h-4 rounded skeleton-shimmer ${i % 4 === 3 ? 'w-3/4' : 'w-full'}`}
              />
            ))}
          </div>
        </div>
      ) : variant === 'table' ? (
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-40 rounded-2xl border border-white/10 bg-[#0f100f] p-6 skeleton-shimmer"
              />
            ))}
          </div>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0f100f] p-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-12 w-full rounded-lg skeleton-shimmer" />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f100f]"
            >
              <div className="aspect-[16/9] w-full skeleton-shimmer" />
              <div className="space-y-3 p-6">
                <div className="h-3 w-28 rounded skeleton-shimmer" />
                <div className="h-6 w-5/6 rounded skeleton-shimmer" />
                <div className="h-4 w-full rounded skeleton-shimmer" />
                <div className="h-4 w-2/3 rounded skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
