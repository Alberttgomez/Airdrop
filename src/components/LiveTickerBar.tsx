import { useMemo } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { getFlashClassName, type LiveTickerItem } from '../hooks/useBinanceTicker';
import type { MarketOverviewData } from '../types';
import { formatUtcTime } from '../utils/date';
import { getSecondaryStripAssets } from '../utils/marketStrip';
import { AppLink } from './AppLink';

interface LiveTickerBarProps {
  items: LiveTickerItem[];
  marketData: MarketOverviewData | null;
  wsConnected: boolean;
  onNavigate: (path: string) => void;
}

const USD_2_DEC = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const USD_4_DEC = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
});

function formatStripPrice(val: number): string {
  return val < 1 ? USD_4_DEC.format(val) : USD_2_DEC.format(val);
}

export function LiveTickerBar({
  items,
  marketData,
  wsConnected,
  onNavigate,
}: LiveTickerBarProps) {
  const anyBinance = wsConnected || items.some((i) => i.source === 'binance');
  const extraAssets = useMemo(() => getSecondaryStripAssets(marketData, 6), [marketData]);

  return (
    <div
      role="region"
      aria-label="Live cryptocurrency market strip"
      className="border-b border-white/10 bg-[#0f100f]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-2 sm:px-8 lg:px-12">
        {/* Scrollable single-row strip: BTC, ETH, SOL + 6 Top-20 coins */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5">
            {items.map((coin) => {
              const change = coin.changePct24h;
              const isPositive = (change ?? 0) >= 0;
              const flashClass = getFlashClassName(coin.flash, coin.flashSeq);

              return (
                <AppLink
                  key={coin.id}
                  href={`/markets/${coin.id}`}
                  onNavigate={onNavigate}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md py-0.5 text-xs transition-opacity hover:opacity-85"
                >
                  <span className="font-mono font-semibold text-white">{coin.symbol}</span>

                  {coin.price !== null ? (
                    <span
                      className={`rounded px-1 font-mono tabular-nums text-white ${flashClass}`}
                    >
                      {USD_2_DEC.format(coin.price)}
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-block h-3.5 w-16 rounded skeleton-shimmer"
                    />
                  )}

                  {change !== null && (
                    <span
                      className={`inline-flex items-center font-mono text-[11px] tabular-nums ${
                        isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isPositive ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {Math.abs(change).toFixed(2)}%
                    </span>
                  )}
                </AppLink>
              );
            })}

            {extraAssets.length > 0 && (
              <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-white/15" />
            )}

            {extraAssets.map((asset) => {
              const change = asset.priceChangePercentage24h;
              const isPositive = (change ?? 0) >= 0;
              return (
                <AppLink
                  key={asset.id}
                  href={`/markets/${asset.id}`}
                  onNavigate={onNavigate}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md py-0.5 text-xs transition-opacity hover:opacity-85"
                >
                  <span className="font-mono font-semibold text-[#d8dad6]">{asset.symbol}</span>
                  <span className="font-mono tabular-nums text-white">
                    {formatStripPrice(asset.currentPrice)}
                  </span>
                  {change !== null && (
                    <span
                      className={`inline-flex items-center font-mono text-[11px] tabular-nums ${
                        isPositive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {change.toFixed(2)}%
                    </span>
                  )}
                </AppLink>
              );
            })}
          </div>

          <AppLink
            href="/markets"
            onNavigate={onNavigate}
            className="shrink-0 font-mono text-xs font-medium text-[#d3f372] hover:underline"
          >
            All Markets →
          </AppLink>
        </div>

        {/* Honest attribution + update timestamp */}
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] leading-tight text-[#b0b5ae] sm:text-[11px]">
          {anyBinance ? (
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
              />
              <span>BTC/ETH/SOL live via Binance</span>
            </span>
          ) : (
            <span>Updated every 2 minutes</span>
          )}
          <span aria-hidden="true">·</span>
          <span>
            Market data via CoinGecko
            {marketData?.lastUpdated ? ` · Updated ${formatUtcTime(marketData.lastUpdated)}` : ''}
          </span>
        </div>
      </div>
    </div>
  );
}
