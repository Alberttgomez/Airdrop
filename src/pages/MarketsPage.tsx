import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  RefreshCw,
  Search,
  TrendingUp,
} from 'lucide-react';
import type { MarketAsset, MarketOverviewData } from '../types';
import { getFlashClassName, type LiveTickerItem } from '../hooks/useBinanceTicker';
import type { AssetFlashState } from '../hooks/useMarketData';
import { usePageMeta } from '../utils/seo';
import { formatUtcTime } from '../utils/date';
import { AppLink } from '../components/AppLink';

function CoinIcon({ src, name, symbol, size = 'md' }: { src: string; name: string; symbol: string; size?: 'sm' | 'md' | 'lg' }) {
  const fallbackSrc = `https://assets.coincap.io/assets/icons/${symbol.toLowerCase()}@2x.png`;
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);
  const [triedFallback, setTriedFallback] = useState(!src);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const dim = size === 'lg' ? 'h-12 w-12 text-sm' : size === 'sm' ? 'h-6 w-6 text-[10px]' : 'h-9 w-9 text-xs';

  const handleError = () => {
    if (!triedFallback && currentSrc !== fallbackSrc) {
      setTriedFallback(true);
      setCurrentSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  if (!currentSrc || failed) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#d3f372]/35 bg-[#1c2119] font-mono font-semibold text-[#d3f372] ${dim}`}
      >
        {symbol.slice(0, 3)}
      </span>
    );
  }
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#191d17] ${dim}`}>
      {!loaded && (
        <span aria-hidden="true" className="absolute inset-0 skeleton-shimmer rounded-full" />
      )}
      <img
        src={currentSrc}
        alt={`${name} logo`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </span>
  );
}

interface MarketsPageProps {
  assetId?: string;
  marketData: MarketOverviewData | null;
  liveTickerItems?: LiveTickerItem[];
  wsConnected?: boolean;
  flashes?: Record<string, AssetFlashState>;
  loading: boolean;
  refreshing?: boolean;
  error: string;
  onRefresh: () => void;
  onNavigate: (path: string) => void;
}

function formatUsd(val: number): string {
  if (val >= 1000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(val);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: val < 1 ? 4 : 2,
  }).format(val);
}

function formatCompactUsd(val: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(val);
}

function Sparkline({ points, positive }: { points: number[]; positive: boolean }) {
  if (!points || points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const width = 120;
  const height = 36;
  const coords = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / range) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline
        fill="none"
        stroke={positive ? '#d3f372' : '#fb7185'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

export function MarketsPage({
  assetId,
  marketData,
  liveTickerItems = [],
  wsConnected = false,
  flashes = {},
  loading,
  refreshing = false,
  error,
  onRefresh,
  onNavigate,
}: MarketsPageProps) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<'rank' | 'change' | 'volume'>('rank');

  const selectedAsset: MarketAsset | undefined = useMemo(
    () => (assetId && marketData ? marketData.assets.find((a) => a.id === assetId) : undefined),
    [assetId, marketData]
  );

  usePageMeta({
    title: selectedAsset
      ? `${selectedAsset.name} (${selectedAsset.symbol}) Price & Market Data`
      : 'Live Crypto Markets & Prices (BTC, ETH, SOL)',
    description: selectedAsset
      ? `Track live ${selectedAsset.name} (${selectedAsset.symbol}) USD price, 24h change, market cap, and trading volume on Dropty.`
      : 'Live cryptocurrency prices, 24-hour percentage changes, market capitalization, trading volume, and 7-day trends powered by CoinGecko.',
    canonicalPath: assetId ? `/markets/${assetId}` : '/markets',
  });

  const priorityAssets = useMemo(() => {
    if (!marketData) return [];
    const ids = ['bitcoin', 'ethereum', 'solana'];
    return ids
      .map((id) => marketData.assets.find((a) => a.id === id))
      .filter((a): a is MarketAsset => Boolean(a));
  }, [marketData]);

  const filteredAssets = useMemo(() => {
    if (!marketData) return [];
    const q = search.trim().toLowerCase();
    const list = marketData.assets.filter(
      (a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.symbol.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q)
    );
    return [...list].sort((a, b) => {
      if (sortKey === 'change') {
        return (b.priceChangePercentage24h ?? -999) - (a.priceChangePercentage24h ?? -999);
      }
      if (sortKey === 'volume') return b.totalVolume - a.totalVolume;
      return a.marketCapRank - b.marketCapRank;
    });
  }, [marketData, search, sortKey]);

  // Individual Asset Detail View
  if (assetId) {
    return (
      <main className="mx-auto max-w-[1280px] space-y-8 px-5 py-10 sm:px-8 lg:px-12 animate-fade-slide">
        <AppLink
          href="/markets"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#cecece] hover:border-white/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Markets</span>
        </AppLink>

        {selectedAsset ? (() => {
          const liveMatch = liveTickerItems.find(
            (i) => i.id === selectedAsset.id && i.source === 'binance' && i.price !== null
          );
          const displayPrice = liveMatch?.price ?? selectedAsset.currentPrice;
          const displayChange =
            liveMatch?.changePct24h ?? selectedAsset.priceChangePercentage24h;
          const cgFlash = flashes[selectedAsset.id];
          const flashClass = liveMatch
            ? getFlashClassName(liveMatch.flash, liveMatch.flashSeq)
            : cgFlash
              ? getFlashClassName(cgFlash.dir, cgFlash.seq)
              : '';
          const isUp = (displayChange ?? 0) >= 0;

          return (
          <section className="t-card-lime rounded-2xl p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <CoinIcon
                  src={selectedAsset.image}
                  name={selectedAsset.name}
                  symbol={selectedAsset.symbol}
                  size="lg"
                />
                <div>
                  <span className="font-mono text-xs text-[#b0b5ae]">
                    Rank #{selectedAsset.marketCapRank} • {selectedAsset.symbol}
                    {liveMatch && wsConnected ? ' • Live via Binance' : ''}
                  </span>
                  <h1 className="font-display text-3xl font-medium text-white">
                    {selectedAsset.name}
                  </h1>
                </div>
              </div>

              <div className="text-right">
                <div
                  className={`inline-block rounded px-1.5 font-display text-3xl font-semibold tabular-nums text-white ${flashClass}`}
                >
                  {formatUsd(displayPrice)}
                </div>
                {displayChange !== null && (
                  <div
                    className={`mt-1 flex items-center justify-end gap-1 font-mono text-sm tabular-nums ${
                      isUp ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {isUp ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    <span>{displayChange.toFixed(2)}% (24h)</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-[#141414] p-4">
                <div className="t-eyebrow">MARKET CAP (USD)</div>
                <div className="mt-1 font-display text-xl text-white">
                  {formatCompactUsd(selectedAsset.marketCap)}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#141414] p-4">
                <div className="t-eyebrow">24H VOLUME (USD)</div>
                <div className="mt-1 font-display text-xl text-white">
                  {formatCompactUsd(selectedAsset.totalVolume)}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#141414] p-4">
                <div className="t-eyebrow">24H HIGH / LOW</div>
                <div className="mt-1 font-mono text-xs text-[#cecece]">
                  {selectedAsset.high24h ? formatUsd(selectedAsset.high24h) : 'N/A'} /{' '}
                  {selectedAsset.low24h ? formatUsd(selectedAsset.low24h) : 'N/A'}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#141414] p-4">
                <div className="t-eyebrow">7-DAY TREND</div>
                <div className="mt-1">
                  <Sparkline
                    points={selectedAsset.sparkline7d}
                    positive={(selectedAsset.priceChangePercentage24h ?? 0) >= 0}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-[#b0b5ae]">
              {liveMatch && wsConnected ? 'Live spot price via Binance · ' : ''}
              Updated every 2 minutes · Market data via{' '}
              <a
                href={marketData?.attributionUrl || 'https://www.coingecko.com/'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d3f372] underline"
              >
                {marketData?.provider || 'CoinGecko'}
              </a>
              . Last updated:{' '}
              {marketData?.lastUpdated ? formatUtcTime(marketData.lastUpdated) : 'N/A'}. Dropty
              does not offer trading, custody, or investment advice.
            </p>
          </section>
          );
        })() : (
          <div className="t-card rounded-2xl p-8 text-center text-sm text-[#9a9a9a]">
            {loading ? 'Loading live asset data...' : error || 'Asset not found in top 20 list.'}
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] space-y-10 px-5 py-12 sm:px-8 lg:px-12 animate-fade-slide">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="t-eyebrow-lime">MARKET INTELLIGENCE</span>
          <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
            Live Cryptocurrency <span className="text-[#d3f372]">Markets.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#d8dad6]">
            USD prices, 24-hour moves, market cap, and trading volume for leading networks. Updated
            every 2 minutes via CoinGecko; informational only.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#b0b5ae]">
          {marketData && (
            <span className="font-mono text-xs">
              Updated every 2 minutes · Market data via CoinGecko · {formatUtcTime(marketData.lastUpdated)}
            </span>
          )}
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading || refreshing}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs text-white hover:border-[#d3f372] disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading || refreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </header>

      {/* Global Market Summary Strip (shown ONLY when real CoinGecko /global data is available) */}
      {marketData &&
        marketData.globalMarketCapUsd &&
        marketData.btcDominancePct !== undefined &&
        marketData.totalVolume24hUsd && (
          <section
            aria-label="Global crypto market summary"
            className="grid gap-4 rounded-2xl border border-white/12 bg-[#0f100f] p-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <div className="t-eyebrow">TOTAL MARKET CAP</div>
              <div className="mt-1 font-display text-xl font-medium text-white">
                {formatCompactUsd(marketData.globalMarketCapUsd)}
              </div>
            </div>
            <div>
              <div className="t-eyebrow">BTC DOMINANCE</div>
              <div className="mt-1 font-display text-xl font-medium text-[#d3f372]">
                {marketData.btcDominancePct.toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="t-eyebrow">24H TOTAL VOLUME</div>
              <div className="mt-1 font-display text-xl font-medium text-white">
                {formatCompactUsd(marketData.totalVolume24hUsd)}
              </div>
            </div>
            <div>
              <div className="t-eyebrow">SOURCE &amp; CACHE</div>
              <div className="mt-1 font-mono text-xs text-[#d8dad6]">
                CoinGecko · Updated every 2 minutes
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#b0b5ae]">
                Updated {formatUtcTime(marketData.lastUpdated)}
              </div>
            </div>
          </section>
        )}

      {error && !marketData && (
        <div className="t-card-danger rounded-2xl p-6 text-sm text-rose-300">{error}</div>
      )}

      {/* Priority Assets: BTC, ETH, SOL */}
      {priorityAssets.length > 0 && (
        <section className="grid gap-5 md:grid-cols-3">
          {priorityAssets.map((asset) => {
            const liveMatch = liveTickerItems.find(
              (i) => i.id === asset.id && i.source === 'binance' && i.price !== null
            );
            const displayPrice = liveMatch?.price ?? asset.currentPrice;
            const displayChange =
              liveMatch?.changePct24h ?? asset.priceChangePercentage24h;
            const up = (displayChange ?? 0) >= 0;
            const cgFlash = flashes[asset.id];
            const flashClass = liveMatch
              ? getFlashClassName(liveMatch.flash, liveMatch.flashSeq)
              : cgFlash
                ? getFlashClassName(cgFlash.dir, cgFlash.seq)
                : '';

            return (
              <AppLink
                key={asset.id}
                href={`/markets/${asset.id}`}
                onNavigate={onNavigate}
                className="t-card-lime block rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CoinIcon
                      src={asset.image}
                      name={asset.name}
                      symbol={asset.symbol}
                      size="md"
                    />
                    <div>
                      <div className="font-display text-lg font-medium text-white">
                        {asset.name}
                      </div>
                      <div className="flex h-4 items-center gap-1.5 font-mono text-[11px] leading-4 text-[#b0b5ae]">
                        <span>{asset.symbol}</span>
                        {liveMatch && wsConnected && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400"
                            />
                            Live via Binance
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Sparkline points={asset.sparkline7d} positive={up} />
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span
                    className={`rounded px-1 -ml-1 font-display text-2xl font-semibold tabular-nums text-white ${flashClass}`}
                  >
                    {formatUsd(displayPrice)}
                  </span>
                  {displayChange !== null && (
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        up ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {up ? '+' : ''}
                      {displayChange.toFixed(2)}%
                    </span>
                  )}
                </div>

                <div className="mt-3 flex justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-[#b0b5ae]">
                  <span>MCap {formatCompactUsd(asset.marketCap)}</span>
                  <span>Vol {formatCompactUsd(asset.totalVolume)}</span>
                </div>
              </AppLink>
            );
          })}
        </section>
      )}

      {/* Search & Full Table */}
      <section className="t-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter top 20 assets..."
              className="w-full rounded-full border border-white/15 bg-[#141414] py-2 pl-10 pr-4 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <TrendingUp className="h-4 w-4 text-[#d3f372]" />
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as 'rank' | 'change' | 'volume')}
              className="rounded-full border border-white/15 bg-[#141414] px-3.5 py-1.5 text-xs text-white"
            >
              <option value="rank">Sort by Market Cap</option>
              <option value="change">Sort by 24h Change</option>
              <option value="volume">Sort by 24h Volume</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b0b5ae]">
          <span className="font-mono">
            Updated every 2 minutes · Market data via CoinGecko
            {marketData?.lastUpdated ? ` · ${formatUtcTime(marketData.lastUpdated)}` : ''}
          </span>
          <span className="font-mono text-[11px]">Updates automatically while tab is active</span>
        </div>

        <div className="overflow-x-auto -mx-2 px-2 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[660px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-white/10 font-mono text-xs uppercase text-[#b0b5ae]">
                <th className="py-3 pr-3">#</th>
                <th className="sticky left-0 z-10 bg-[#0f100f] py-3 pr-4">Asset</th>
                <th className="py-3 pr-3">Price (USD)</th>
                <th className="py-3 pr-3">24h %</th>
                <th className="py-3 pr-3">Market Cap</th>
                <th className="py-3 pr-3">24h Volume</th>
                <th className="py-3">7d Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredAssets.map((asset) => {
                const up = (asset.priceChangePercentage24h ?? 0) >= 0;
                const rowFlash = flashes[asset.id];
                const priceFlashClass = rowFlash
                  ? getFlashClassName(rowFlash.dir, rowFlash.seq)
                  : '';
                return (
                  <tr key={asset.id} className="hover:bg-white/[0.025]">
                    <td className="py-3.5 pr-3 font-mono tabular-nums text-[#b0b5ae]">
                      {asset.marketCapRank}
                    </td>
                    <td className="sticky left-0 z-10 bg-[#0f100f] py-3.5 pr-4">
                      <AppLink
                        href={`/markets/${asset.id}`}
                        onNavigate={onNavigate}
                        className="inline-flex min-h-[40px] items-center gap-2.5 font-medium text-white hover:text-[#d3f372]"
                      >
                        <CoinIcon
                          src={asset.image}
                          name={asset.name}
                          symbol={asset.symbol}
                          size="sm"
                        />
                        <span className="whitespace-nowrap">{asset.name}</span>
                        <span className="font-mono text-[11px] text-[#b0b5ae]">{asset.symbol}</span>
                      </AppLink>
                    </td>
                    <td className="py-3.5 pr-3 font-mono tabular-nums text-white">
                      <span className={`inline-block rounded px-1 -ml-1 ${priceFlashClass}`}>
                        {formatUsd(asset.currentPrice)}
                      </span>
                    </td>
                    <td
                      className={`py-3.5 pr-3 font-mono font-medium tabular-nums ${
                        up ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {asset.priceChangePercentage24h !== null
                        ? `${up ? '+' : ''}${asset.priceChangePercentage24h.toFixed(2)}%`
                        : 'N/A'}
                    </td>
                    <td className="py-3.5 pr-3 font-mono tabular-nums text-[#d8dad6]">
                      {formatCompactUsd(asset.marketCap)}
                    </td>
                    <td className="py-3.5 pr-3 font-mono tabular-nums text-[#d8dad6]">
                      {formatCompactUsd(asset.totalVolume)}
                    </td>
                    <td className="py-3.5">
                      <Sparkline points={asset.sparkline7d} positive={up} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-[#b0b5ae]">
          <span>
            Updated every 2 minutes · Market data via{' '}
            <a
              href={marketData?.attributionUrl || 'https://www.coingecko.com/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#d3f372] hover:underline"
            >
              CoinGecko <ExternalLink className="h-3 w-3" />
            </a>
          </span>
          <span>Informational market data only — no trading or custody services.</span>
        </div>
      </section>
    </main>
  );
}
