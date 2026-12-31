import { useCallback, useEffect, useState } from 'react';
import type { MarketAsset, MarketOverviewData } from '../types';

let clientCache: { data: MarketOverviewData | null; expiresAt: number } = {
  data: null,
  expiresAt: 0,
};
let inFlightClientRequest: Promise<MarketOverviewData> | null = null;

const CLIENT_TTL_MS = 60 * 1000;

interface CoinGeckoRawCoin {
  id?: string;
  symbol?: string;
  name?: string;
  image?: string;
  current_price?: number;
  market_cap?: number;
  market_cap_rank?: number;
  total_volume?: number;
  price_change_percentage_24h?: number | null;
  high_24h?: number | null;
  low_24h?: number | null;
  circulating_supply?: number | null;
  sparkline_in_7d?: { price?: number[] };
}

async function fetchDirectCoinGecko(): Promise<MarketOverviewData> {
  const url =
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=24h';
  const globalUrl = 'https://api.coingecko.com/api/v3/global';

  const [marketsResult, globalResult] = await Promise.allSettled([
    fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(5000) }),
    fetch(globalUrl, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(5000) }),
  ]);

  if (marketsResult.status !== 'fulfilled' || !marketsResult.value.ok) {
    const status = marketsResult.status === 'fulfilled' ? marketsResult.value.status : 'timeout';
    throw new Error(`CoinGecko returned HTTP ${status}`);
  }
  const raw = (await marketsResult.value.json()) as CoinGeckoRawCoin[];

  let globalMarketCapUsd: number | undefined;
  let btcDominancePct: number | undefined;
  let totalVolume24hUsd: number | undefined;
  if (globalResult.status === 'fulfilled' && globalResult.value.ok) {
    try {
      const globalJson = (await globalResult.value.json()) as {
        data?: {
          total_market_cap?: { usd?: number };
          market_cap_percentage?: { btc?: number };
          total_volume?: { usd?: number };
        };
      };
      if (globalJson.data?.total_market_cap?.usd) {
        globalMarketCapUsd = Number(globalJson.data.total_market_cap.usd);
      }
      if (globalJson.data?.market_cap_percentage?.btc) {
        btcDominancePct = Number(globalJson.data.market_cap_percentage.btc);
      }
      if (globalJson.data?.total_volume?.usd) {
        totalVolume24hUsd = Number(globalJson.data.total_volume.usd);
      }
    } catch {
      // Optional global metrics
    }
  }

  const assets: MarketAsset[] = (Array.isArray(raw) ? raw : []).map((c) => ({
    id: String(c.id || ''),
    symbol: String(c.symbol || '').toUpperCase(),
    name: String(c.name || ''),
    image: String(c.image || ''),
    currentPrice: Number(c.current_price ?? 0),
    marketCap: Number(c.market_cap ?? 0),
    marketCapRank: Number(c.market_cap_rank ?? 0),
    totalVolume: Number(c.total_volume ?? 0),
    priceChangePercentage24h:
      typeof c.price_change_percentage_24h === 'number'
        ? c.price_change_percentage_24h
        : null,
    high24h: typeof c.high_24h === 'number' ? c.high_24h : null,
    low24h: typeof c.low_24h === 'number' ? c.low_24h : null,
    circulatingSupply:
      typeof c.circulating_supply === 'number' ? c.circulating_supply : null,
    sparkline7d: Array.isArray(c.sparkline_in_7d?.price)
      ? c.sparkline_in_7d.price.filter((_, idx) => idx % 4 === 0)
      : [],
  }));

  return {
    currency: 'USD',
    provider: 'CoinGecko',
    attributionUrl: 'https://www.coingecko.com/',
    lastUpdated: new Date().toISOString(),
    cached: false,
    cacheTtlSeconds: 60,
    globalMarketCapUsd,
    btcDominancePct,
    totalVolume24hUsd,
    assets,
  };
}

async function fetchSharedMarkets(): Promise<MarketOverviewData> {
  if (inFlightClientRequest) return inFlightClientRequest;

  inFlightClientRequest = (async () => {
    try {
      const apiRes = await fetch('/api/markets', { signal: AbortSignal.timeout(5000) });
      if (apiRes.ok) {
        const json = (await apiRes.json()) as MarketOverviewData;
        if (Array.isArray(json.assets) && json.assets.length > 0) {
          return json;
        }
      }
      throw new Error('Proxy unavailable');
    } catch {
      return fetchDirectCoinGecko();
    }
  })().finally(() => {
    inFlightClientRequest = null;
  });

  return inFlightClientRequest;
}

/**
 * Fetches real cryptocurrency market data via Dropty's CDN-cached /api/markets endpoint,
 * with request deduplication, 5s timeout, visibility-aware 60s refresh, and stale fallback.
 */
export function useMarketData() {
  const [data, setData] = useState<MarketOverviewData | null>(() =>
    clientCache.data && Date.now() < clientCache.expiresAt ? clientCache.data : null
  );
  const [loading, setLoading] = useState<boolean>(!data);
  const [error, setError] = useState<string>('');

  const load = useCallback(async (force = false) => {
    if (!force && clientCache.data && Date.now() < clientCache.expiresAt) {
      setData(clientCache.data);
      setLoading(false);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const result = await fetchSharedMarkets();
      clientCache = { data: result, expiresAt: Date.now() + CLIENT_TTL_MS };
      setData(result);
      setError('');
    } catch {
      if (clientCache.data) {
        setData({ ...clientCache.data, cached: true });
      } else {
        setError(
          'Live market data is temporarily unavailable due to provider rate limits. Please refresh shortly.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    if (!clientCache.data || Date.now() >= clientCache.expiresAt) {
      fetchSharedMarkets()
        .then((result) => {
          if (cancelled) return;
          clientCache = { data: result, expiresAt: Date.now() + CLIENT_TTL_MS };
          setData(result);
          setError('');
        })
        .catch(() => {
          if (cancelled) return;
          if (clientCache.data) {
            setData({ ...clientCache.data, cached: true });
          } else {
            setError(
              'Live market data is temporarily unavailable due to provider rate limits. Please refresh shortly.'
            );
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }

    // Pause background refresh when tab is hidden; max once per 60s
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
