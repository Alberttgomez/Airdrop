import { useEffect, useRef, useState } from 'react';
import type { MarketOverviewData } from '../types';

export const BINANCE_TICKER_WS_URL =
  'wss://stream.binance.com:9443/ws/btcusdt@miniTicker/ethusdt@miniTicker/solusdt@miniTicker';

export type TickerSymbol = 'BTC' | 'ETH' | 'SOL';
export type PriceFlash = 'up' | 'down' | null;

export interface LiveTickerItem {
  id: 'bitcoin' | 'ethereum' | 'solana';
  symbol: TickerSymbol;
  name: string;
  price: number | null;
  changePct24h: number | null;
  flash: PriceFlash;
  flashSeq: number;
  source: 'binance' | 'coingecko' | 'seed';
}

type TickerMap = Record<TickerSymbol, LiveTickerItem>;

const COINS: { id: 'bitcoin' | 'ethereum' | 'solana'; symbol: TickerSymbol; name: string; pair: string }[] = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', pair: 'BTCUSDT' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', pair: 'ETHUSDT' },
  { id: 'solana', symbol: 'SOL', name: 'Solana', pair: 'SOLUSDT' },
];

const PAIR_TO_SYMBOL: Record<string, TickerSymbol> = {
  BTCUSDT: 'BTC',
  ETHUSDT: 'ETH',
  SOLUSDT: 'SOL',
};

const BACKOFF_STEPS_MS = [5000, 10000, 30000, 60000];
const CONNECT_TIMEOUT_MS = 5000;
const THROTTLE_MS = 500; // Max 2 DOM updates per second per coin
const FLASH_DURATION_MS = 600;

export function getFlashClassName(flash: PriceFlash, seq: number): string {
  if (!flash) return '';
  if (flash === 'up') return seq % 2 === 0 ? 'ticker-flash-up' : 'ticker-flash-up-alt';
  return seq % 2 === 0 ? 'ticker-flash-down' : 'ticker-flash-down-alt';
}

function buildInitialMap(marketData: MarketOverviewData | null): TickerMap {
  const next = {} as TickerMap;
  for (const c of COINS) {
    const cg = marketData?.assets.find((a) => a.id === c.id);
    next[c.symbol] = {
      id: c.id,
      symbol: c.symbol,
      name: c.name,
      price: cg ? cg.currentPrice : null,
      changePct24h: cg ? cg.priceChangePercentage24h : null,
      flash: null,
      flashSeq: 0,
      source: cg ? 'coingecko' : 'seed',
    };
  }
  return next;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

interface BinanceMiniTickerPayload {
  e?: string;
  s?: string;
  c?: string;
  o?: string;
  data?: {
    e?: string;
    s?: string;
    c?: string;
    o?: string;
  };
}

/**
 * Live BTC / ETH / SOL ticker backed by Binance's public miniTicker WebSocket
 * (no API key), seeded immediately with cached CoinGecko prices, throttled to
 * <= 2 DOM updates/sec/coin, with 5s timeout + exponential backoff (5s/10s/30s/60s)
 * and silent CoinGecko fallback if Binance is unreachable or blocked.
 */
export function useBinanceTicker(
  marketData: MarketOverviewData | null,
  wsUrl: string = BINANCE_TICKER_WS_URL
) {
  const [tickers, setTickers] = useState<TickerMap>(() => buildInitialMap(marketData));
  const [wsConnected, setWsConnected] = useState(false);

  const wsConnectedRef = useRef(false);
  const pendingRef = useRef<Partial<Record<TickerSymbol, { price: number; changePct24h: number }>>>({});
  const lastEmitRef = useRef<Record<TickerSymbol, number>>({ BTC: 0, ETH: 0, SOL: 0 });
  const throttleTimersRef = useRef<Partial<Record<TickerSymbol, number>>>({});
  const flashTimersRef = useRef<Partial<Record<TickerSymbol, number>>>({});

  // Sync CoinGecko cached prices into any coin not yet receiving live Binance ticks,
  // or whenever the WebSocket is disconnected/blocked (silent CoinGecko fallback).
  useEffect(() => {
    if (!marketData) return;
    setTickers((prev) => {
      let changed = false;
      const copy: TickerMap = { ...prev };
      const reducedMotion = prefersReducedMotion();
      for (const c of COINS) {
        const cg = marketData.assets.find((a) => a.id === c.id);
        if (!cg) continue;
        const cur = prev[c.symbol];
        if (cur.price === null || !wsConnectedRef.current) {
          if (
            cur.price !== cg.currentPrice ||
            cur.changePct24h !== cg.priceChangePercentage24h ||
            cur.source === 'seed'
          ) {
            let flash: PriceFlash = cur.flash;
            let flashSeq = cur.flashSeq;
            if (!reducedMotion && cur.price !== null && cg.currentPrice !== cur.price) {
              flash = cg.currentPrice > cur.price ? 'up' : 'down';
              flashSeq += 1;
              const existingTimer = flashTimersRef.current[c.symbol];
              if (existingTimer) window.clearTimeout(existingTimer);
              flashTimersRef.current[c.symbol] = window.setTimeout(() => {
                setTickers((latest) => ({
                  ...latest,
                  [c.symbol]: { ...latest[c.symbol], flash: null },
                }));
              }, FLASH_DURATION_MS);
            }
            copy[c.symbol] = {
              ...cur,
              price: cg.currentPrice,
              changePct24h: cg.priceChangePercentage24h,
              flash,
              flashSeq,
              source: 'coingecko',
            };
            changed = true;
          }
        }
      }
      return changed ? copy : prev;
    });
  }, [marketData]);

  // Connect to Binance public WebSocket after hydration
  useEffect(() => {
    if (typeof window === 'undefined' || typeof WebSocket === 'undefined') return;

    let unmounted = false;
    let ws: WebSocket | null = null;
    let connectWatchdog: number | undefined;
    let reconnectTimer: number | undefined;
    let attempt = 0;

    const flushSymbol = (sym: TickerSymbol) => {
      if (unmounted) return;
      const update = pendingRef.current[sym];
      if (!update) return;
      delete pendingRef.current[sym];
      lastEmitRef.current[sym] = Date.now();

      const reducedMotion = prefersReducedMotion();

      setTickers((prev) => {
        const current = prev[sym];
        const prevPrice = current.price;
        let flash: PriceFlash = current.flash;
        let flashSeq = current.flashSeq;

        if (!reducedMotion && prevPrice !== null && update.price !== prevPrice) {
          flash = update.price > prevPrice ? 'up' : 'down';
          flashSeq += 1;
          const existingFlashTimer = flashTimersRef.current[sym];
          if (existingFlashTimer) window.clearTimeout(existingFlashTimer);
          flashTimersRef.current[sym] = window.setTimeout(() => {
            if (unmounted) return;
            setTickers((latest) => ({
              ...latest,
              [sym]: { ...latest[sym], flash: null },
            }));
          }, FLASH_DURATION_MS);
        } else if (reducedMotion) {
          flash = null;
        }

        return {
          ...prev,
          [sym]: {
            ...current,
            price: update.price,
            changePct24h: update.changePct24h,
            flash,
            flashSeq,
            source: 'binance',
          },
        };
      });
    };

    const scheduleRebuild = () => {
      if (unmounted) return;
      wsConnectedRef.current = false;
      setWsConnected(false);
      const delay = BACKOFF_STEPS_MS[Math.min(attempt, BACKOFF_STEPS_MS.length - 1)];
      attempt += 1;
      window.clearTimeout(reconnectTimer);
      reconnectTimer = window.setTimeout(() => {
        if (!unmounted) connect();
      }, delay);
    };

    const connect = () => {
      if (unmounted) return;
      window.clearTimeout(connectWatchdog);

      try {
        ws = new WebSocket(wsUrl);
      } catch {
        scheduleRebuild();
        return;
      }

      let opened = false;
      connectWatchdog = window.setTimeout(() => {
        if (!opened && ws) {
          try {
            ws.close();
          } catch {
            // Ignore close errors
          }
        }
      }, CONNECT_TIMEOUT_MS);

      ws.onopen = () => {
        if (unmounted) return;
        opened = true;
        window.clearTimeout(connectWatchdog);
        attempt = 0;
        wsConnectedRef.current = true;
        setWsConnected(true);
      };

      ws.onmessage = (event) => {
        if (unmounted || typeof event.data !== 'string') return;
        try {
          const parsed = JSON.parse(event.data) as BinanceMiniTickerPayload;
          const payload = parsed.data || parsed;
          const sym = payload.s ? PAIR_TO_SYMBOL[payload.s.toUpperCase()] : undefined;
          if (!sym || !payload.c || !payload.o) return;

          const close = Number.parseFloat(payload.c);
          const open = Number.parseFloat(payload.o);
          if (!Number.isFinite(close) || close <= 0) return;

          const changePct24h =
            Number.isFinite(open) && open > 0 ? ((close - open) / open) * 100 : 0;

          pendingRef.current[sym] = { price: close, changePct24h };

          const now = Date.now();
          const elapsed = now - lastEmitRef.current[sym];
          if (elapsed >= THROTTLE_MS) {
            const existingTimer = throttleTimersRef.current[sym];
            if (existingTimer) {
              window.clearTimeout(existingTimer);
              delete throttleTimersRef.current[sym];
            }
            flushSymbol(sym);
          } else if (!throttleTimersRef.current[sym]) {
            throttleTimersRef.current[sym] = window.setTimeout(() => {
              delete throttleTimersRef.current[sym];
              flushSymbol(sym);
            }, THROTTLE_MS - elapsed);
          }
        } catch {
          // Ignore malformed WS frames silently
        }
      };

      ws.onerror = () => {
        // Handled cleanly by onclose -> exponential backoff
      };

      ws.onclose = () => {
        window.clearTimeout(connectWatchdog);
        if (!unmounted) {
          scheduleRebuild();
        }
      };
    };

    connect();

    return () => {
      unmounted = true;
      wsConnectedRef.current = false;
      window.clearTimeout(connectWatchdog);
      window.clearTimeout(reconnectTimer);
      for (const timer of Object.values(throttleTimersRef.current)) {
        if (timer) window.clearTimeout(timer);
      }
      for (const timer of Object.values(flashTimersRef.current)) {
        if (timer) window.clearTimeout(timer);
      }
      throttleTimersRef.current = {};
      flashTimersRef.current = {};
      if (ws) {
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        try {
          ws.close();
        } catch {
          // Ignore close error on unmount
        }
      }
    };
  }, [wsUrl]);

  return {
    items: [tickers.BTC, tickers.ETH, tickers.SOL],
    tickers,
    wsConnected,
  };
}
