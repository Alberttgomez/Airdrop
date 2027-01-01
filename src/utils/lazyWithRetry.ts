import { type ComponentType, lazy, type LazyExoticComponent } from 'react';

const RELOAD_GUARD_KEY = 'dropty_chunk_reload_guard';

function isChunkLoadError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    /Failed to fetch dynamically imported module/i.test(msg) ||
    /Importing a module script failed/i.test(msg) ||
    /Unable to preload CSS/i.test(msg) ||
    /Loading chunk .* failed/i.test(msg) ||
    /error loading dynamically imported module/i.test(msg)
  );
}

/**
 * Wraps React.lazy() with automatic retry on transient Slow 4G network drops
 * and a one-time guarded page reload if a new deployment invalidated old chunk hashes,
 * preventing uncaught chunk errors from unmounting the app into a black screen.
 */
// oxlint-disable-next-line typescript/no-explicit-any
export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
): LazyExoticComponent<T> {
  return lazy(async () => {
    let lastError: unknown;
    const delays = [250, 600];

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const mod = await importer();
        try {
          window.sessionStorage.removeItem(RELOAD_GUARD_KEY);
        } catch {
          // Ignore sessionStorage restrictions
        }
        return mod;
      } catch (err) {
        lastError = err;
        if (attempt < delays.length) {
          await new Promise((resolve) => window.setTimeout(resolve, delays[attempt]));
        }
      }
    }

    if (typeof window !== 'undefined' && isChunkLoadError(lastError)) {
      try {
        const currentUrl = window.location.pathname + window.location.search;
        const alreadyReloadedFor = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
        if (alreadyReloadedFor !== currentUrl) {
          window.sessionStorage.setItem(RELOAD_GUARD_KEY, currentUrl);
          window.location.reload();
          // Return a never-resolving promise while the browser reloads cleanly
          return await new Promise<{ default: T }>(() => {});
        }
      } catch {
        // Fall through to RouteErrorBoundary if sessionStorage is unavailable
      }
    }

    throw lastError;
  });
}
