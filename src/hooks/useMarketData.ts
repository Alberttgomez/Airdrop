import { useCallback, useEffect, useRef, useState } from 'react';
import type { MarketOverviewData } from '../types';

const STORAGE_KEY = 'dropty_markets_cache_v1';
// Background auto-refresh interval for Top 20 table (server/CDN cache stays at 60s)
const POLL_INTERVAL_MS = 30 * 1000;
const FLASH_DURATION_MS = 600;

export interface AssetFlashState {
  dir: 'up' | 'down';
  seq: number;
}

function readPersistedCache(): MarketOverviewData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MarketOverviewData;
    if (Array.isArray(parsed?.assets) && parsed.assets.length > 0) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function writePersistedCache(payload: MarketOverviewData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage write errors
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

let clientCache: { data: MarketOverviewData | null; lastFetchedAt: number } = {
  data: readPersistedCache(),
  lastFetchedAt: 0,
};
let inFlightClientRequest: Promise<MarketOverviewData> | null = null;

/**
 * Fetches Top 20 CoinGecko market data strictly through Dropty's server-side
 * /api/markets route (CDN-cached s-maxage=60, shared by all visitors).
 * Uses cache: 'no-cache' so the browser revalidates with the CDN edge on each
 * 30s poll rather than serving a stale browser disk cache.
 */
async function fetchServerMarkets(): Promise<MarketOverviewData> {
  if (inFlightClientRequest) return inFlightClientRequest;

  inFlightClientRequest = (async () => {
    const apiRes = await fetch('/api/markets', {
      cache: 'no-cache',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(6000),
    });
    if (!apiRes.ok) {
      throw new Error(`Markets route returned HTTP ${apiRes.status}`);
    }
    const json = (await apiRes.json()) as MarketOverviewData;
    if (!Array.isArray(json.assets) || json.assets.length === 0) {
      throw new Error('Empty markets payload');
    }
    return json;
  })().finally(() => {
    inFlightClientRequest = null;
  });

  return inFlightClientRequest;
}

export function useMarketData() {
  const [data, setData] = useState<MarketOverviewData | null>(() => clientCache.data);
  const [loading, setLoading] = useState<boolean>(() => !clientCache.data);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [flashes, setFlashes] = useState<Record<string, AssetFlashState>>({});

  const prevPricesRef = useRef<Record<string, number>>({});
  const flashTimerRef = useRef<number | undefined>(undefined);
  const mountedRef = useRef(true);

  // Seed initial prevPricesRef from hydrated cache so first render doesn't spuriously flash
  useEffect(() => {
    if (clientCache.data && Object.keys(prevPricesRef.current).length === 0) {
      for (const a of clientCache.data.assets) {
        prevPricesRef.current[a.id] = a.currentPrice;
      }
    }
  }, []);

  const applyPayload = useCallback((result: MarketOverviewData) => {
    const reduced = prefersReducedMotion();
    const prevMap = prevPricesRef.current;
    const hasPriorPrices = Object.keys(prevMap).length > 0;
    const changedFlashes: Record<string, 'up' | 'down'> = {};

    const nextPrices: Record<string, number> = {};
    for (const asset of result.assets) {
      nextPrices[asset.id] = asset.currentPrice;
      if (!reduced && hasPriorPrices) {
        const oldPrice = prevMap[asset.id];
        if (typeof oldPrice === 'number' && asset.currentPrice !== oldPrice) {
          changedFlashes[asset.id] = asset.currentPrice > oldPrice ? 'up' : 'down';
        }
      }
    }
    prevPricesRef.current = nextPrices;

    clientCache = { data: result, lastFetchedAt: Date.now() };
    writePersistedCache(result);
    setData(result);
    setError('');

    if (Object.keys(changedFlashes).length > 0) {
      setFlashes((prev) => {
        const next: Record<string, AssetFlashState> = { ...prev };
        for (const [id, dir] of Object.entries(changedFlashes)) {
          next[id] = { dir, seq: (prev[id]?.seq ?? 0) + 1 };
        }
        return next;
      });
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
      flashTimerRef.current = window.setTimeout(() => {
        if (mountedRef.current) setFlashes({});
      }, FLASH_DURATION_MS);
    }
  }, []);

  const load = useCallback(async () => {
    try {
      const result = await fetchServerMarkets();
      if (!mountedRef.current) return;
      applyPayload(result);
    } catch {
      if (!mountedRef.current) return;
      if (clientCache.data) {
        setData({ ...clientCache.data, cached: true });
        setError('');
      } else {
        setError('Market data is temporarily unavailable. Please try again shortly.');
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [applyPayload]);

  useEffect(() => {
    mountedRef.current = true;
    let pollTimer: number | undefined;

    const startPolling = () => {
      window.clearInterval(pollTimer);
      pollTimer = window.setInterval(() => {
        if (document.visibilityState === 'visible') {
          void load();
        }
      }, POLL_INTERVAL_MS);
    };

    const stopPolling = () => {
      window.clearInterval(pollTimer);
      pollTimer = undefined;
    };

    // Initial background fetch on mount if stale or empty
    if (!clientCache.data || Date.now() - clientCache.lastFetchedAt >= POLL_INTERVAL_MS) {
      fetchServerMarkets()
        .then((result) => {
          if (mountedRef.current) applyPayload(result);
        })
        .catch(() => {
          if (!mountedRef.current) return;
          if (clientCache.data) {
            setData({ ...clientCache.data, cached: true });
            setError('');
          } else {
            setError('Market data is temporarily unavailable. Please try again shortly.');
          }
        })
        .finally(() => {
          if (mountedRef.current) setLoading(false);
        });
    }

    if (typeof document === 'undefined' || document.visibilityState === 'visible') {
      startPolling();
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopPolling();
      } else if (document.visibilityState === 'visible') {
        if (Date.now() - clientCache.lastFetchedAt >= POLL_INTERVAL_MS) {
          void load();
        }
        startPolling();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      mountedRef.current = false;
      stopPolling();
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [applyPayload, load]);

  const refresh = useCallback(() => {
    setRefreshing(true);
    void load();
  }, [load]);

  return {
    data,
    loading,
    refreshing,
    error,
    flashes,
    refresh,
  };
}
