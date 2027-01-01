import { useCallback, useEffect, useState } from 'react';
import type { MarketOverviewData } from '../types';

const STORAGE_KEY = 'dropty_markets_cache_v1';
const CLIENT_TTL_MS = 60 * 1000;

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
    // Ignore storage read errors (private browsing / quota)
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

let clientCache: { data: MarketOverviewData | null; expiresAt: number } = {
  data: readPersistedCache(),
  expiresAt: 0,
};
let inFlightClientRequest: Promise<MarketOverviewData> | null = null;

/**
 * Fetches Top 20 CoinGecko market data strictly through Dropty's server-side
 * /api/markets route (CDN-cached s-maxage=60, shared by all visitors).
 * Never calls CoinGecko directly from the visitor's browser.
 */
async function fetchServerMarkets(): Promise<MarketOverviewData> {
  if (inFlightClientRequest) return inFlightClientRequest;

  inFlightClientRequest = (async () => {
    const apiRes = await fetch('/api/markets', {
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
  const [error, setError] = useState<string>('');

  const load = useCallback(async (force = false) => {
    if (!force && clientCache.data && Date.now() < clientCache.expiresAt) {
      setData(clientCache.data);
      setLoading(false);
      setError('');
      return;
    }

    if (!clientCache.data) setLoading(true);
    try {
      const result = await fetchServerMarkets();
      clientCache = { data: result, expiresAt: Date.now() + CLIENT_TTL_MS };
      writePersistedCache(result);
      setData(result);
      setError('');
    } catch {
      // Silently serve last cached response instead of an error whenever available
      if (clientCache.data) {
        setData({ ...clientCache.data, cached: true });
        setError('');
      } else {
        setError('Market data is temporarily unavailable. Please try again shortly.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    if (!clientCache.data || Date.now() >= clientCache.expiresAt) {
      fetchServerMarkets()
        .then((result) => {
          if (cancelled) return;
          clientCache = { data: result, expiresAt: Date.now() + CLIENT_TTL_MS };
          writePersistedCache(result);
          setData(result);
          setError('');
        })
        .catch(() => {
          if (cancelled) return;
          if (clientCache.data) {
            setData({ ...clientCache.data, cached: true });
            setError('');
          } else {
            setError('Market data is temporarily unavailable. Please try again shortly.');
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }

    // Refresh CoinGecko cached data every 60s while tab is visible
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void load(true);
      }
    }, CLIENT_TTL_MS);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [load]);

  return {
    data,
    loading,
    error,
    refresh: () => void load(true),
  };
}
