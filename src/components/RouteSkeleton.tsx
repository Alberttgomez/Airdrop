export type SkeletonVariant = 'news' | 'grid' | 'article' | 'table' | 'doc';

export function RouteSkeleton({ variant = 'grid' }: { variant?: SkeletonVariant }) {
  return (
    <main
      aria-busy="true"
      aria-label="Loading page content"
      className="mx-auto min-h-[125vh] max-w-[1280px] space-y-8 px-5 py-12 sm:px-8 lg:px-12"
      style={{ overflowAnchor: 'none', opacity: 1 }}
    >
      {variant === 'news' ? (
        <>
          {/* News Header + Search Skeleton */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="h-3.5 w-48 rounded skeleton-shimmer" />
              <div className="h-10 w-72 rounded-lg skeleton-shimmer sm:w-96" />
              <div className="h-4 w-80 max-w-full rounded skeleton-shimmer sm:w-[520px]" />
            </div>
            <div className="h-10 w-full max-w-xs rounded-full border border-white/15 bg-[#141414] skeleton-shimmer" />
          </div>

          {/* Sticky Category Filter Chips Skeleton */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-10 w-24 rounded-full border border-white/15 bg-[#0f100f] skeleton-shimmer"
              />
            ))}
          </div>

          {/* 9 News Cards Grid Skeleton matching final 12-card grid height */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-white/12 bg-[#0f100f]"
              >
                <div className="aspect-[16/9] w-full border-b border-white/10 skeleton-shimmer" />
                <div className="space-y-3 p-6">
                  <div className="flex justify-between gap-2">
                    <div className="h-3 w-20 rounded skeleton-shimmer" />
                    <div className="h-3 w-28 rounded skeleton-shimmer" />
                  </div>
                  <div className="h-6 w-11/12 rounded skeleton-shimmer" />
                  <div className="h-6 w-3/4 rounded skeleton-shimmer" />
                  <div className="h-4 w-full rounded skeleton-shimmer" />
                  <div className="h-4 w-4/5 rounded skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : variant === 'article' ? (
        <div className="mx-auto max-w-[780px] space-y-6">
          <div className="flex justify-between">
            <div className="h-10 w-36 rounded-full border border-white/15 skeleton-shimmer" />
            <div className="h-10 w-32 rounded-full border border-white/15 skeleton-shimmer" />
          </div>
          <div className="space-y-6 rounded-2xl border border-white/12 bg-[#0f100f] p-6 sm:p-9">
            <div className="h-6 w-40 rounded-full skeleton-shimmer" />
            <div className="h-10 w-full rounded-lg skeleton-shimmer" />
            <div className="h-10 w-4/5 rounded-lg skeleton-shimmer" />
            <div className="h-5 w-11/12 rounded skeleton-shimmer" />
            <div className="aspect-[16/9] w-full rounded-xl skeleton-shimmer" />
            <div className="space-y-3 pt-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-4 rounded skeleton-shimmer ${i % 4 === 3 ? 'w-3/4' : 'w-full'}`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : variant === 'table' ? (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="h-3.5 w-44 rounded skeleton-shimmer" />
            <div className="h-10 w-80 max-w-full rounded-lg skeleton-shimmer" />
            <div className="h-4 w-96 max-w-full rounded skeleton-shimmer" />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-44 rounded-2xl border border-white/12 bg-[#0f100f] p-6 skeleton-shimmer"
              />
            ))}
          </div>
          <div className="space-y-3 rounded-2xl border border-white/12 bg-[#0f100f] p-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-12 w-full rounded-lg skeleton-shimmer" />
            ))}
          </div>
        </div>
      ) : variant === 'doc' ? (
        <div className="mx-auto max-w-[960px] space-y-6 rounded-2xl border border-white/12 bg-[#0f100f] p-7 sm:p-10">
          <div className="h-3.5 w-36 rounded skeleton-shimmer" />
          <div className="h-10 w-2/3 rounded-lg skeleton-shimmer" />
          <div className="space-y-3 pt-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`h-4 rounded skeleton-shimmer ${i % 3 === 2 ? 'w-4/5' : 'w-full'}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-3 rounded-2xl border border-white/12 bg-[#0f100f] p-7 sm:p-9">
            <div className="h-3.5 w-36 rounded skeleton-shimmer" />
            <div className="h-9 w-3/4 max-w-xl rounded-lg skeleton-shimmer" />
            <div className="h-4 w-full max-w-2xl rounded skeleton-shimmer" />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-white/12 bg-[#0f100f]"
              >
                <div className="aspect-[16/9] w-full border-b border-white/10 skeleton-shimmer" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-28 rounded skeleton-shimmer" />
                  <div className="h-6 w-5/6 rounded skeleton-shimmer" />
                  <div className="h-4 w-full rounded skeleton-shimmer" />
                  <div className="h-4 w-2/3 rounded skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
