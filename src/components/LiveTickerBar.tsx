import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { getFlashClassName, type LiveTickerItem } from '../hooks/useBinanceTicker';
import { AppLink } from './AppLink';

interface LiveTickerBarProps {
  items: LiveTickerItem[];
  wsConnected: boolean;
  onNavigate: (path: string) => void;
}

const USD_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatUsdFixed2(val: number): string {
  return USD_FORMATTER.format(val);
}

export function LiveTickerBar({ items, wsConnected, onNavigate }: LiveTickerBarProps) {
  const anyBinance = wsConnected || items.some((i) => i.source === 'binance');

  return (
    <div
      role="region"
      aria-label="Live cryptocurrency ticker"
      className="h-[78px] overflow-hidden border-b border-white/10 bg-[#0f100f] sm:h-[58px]"
    >
      <div className="mx-auto flex h-full max-w-[1280px] flex-col justify-center px-3.5 sm:px-8 lg:px-12">
        {/* Top Row: BTC, ETH, SOL prices + All Markets link */}
        <div className="flex items-center justify-between gap-3">
          <div className="grid flex-1 grid-cols-3 gap-2 sm:flex sm:flex-initial sm:items-center sm:gap-6">
            {items.map((coin) => {
              const change = coin.changePct24h;
              const isPositive = (change ?? 0) >= 0;
              const flashClass = getFlashClassName(coin.flash, coin.flashSeq);

              return (
                <AppLink
                  key={coin.id}
                  href={`/markets/${coin.id}`}
                  onNavigate={onNavigate}
                  className="flex min-w-0 flex-col rounded-md py-0.5 transition-opacity hover:opacity-85 sm:inline-flex sm:flex-row sm:items-center sm:gap-2"
                >
                  {/* Mobile top sub-row: Symbol + 24h %; Desktop: inline Symbol */}
                  <div className="flex items-center justify-between gap-1 sm:contents">
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-white sm:text-xs">
                      {coin.symbol}
                    </span>

                    {change !== null && (
                      <span
                        className={`shrink-0 font-mono text-[10.5px] tabular-nums sm:hidden ${
                          isPositive ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {isPositive ? '+' : '-'}
                        {Math.abs(change).toFixed(2)}%
                      </span>
                    )}
                  </div>

                  {/* Full 2-decimal USD price (never truncated at 390px) */}
                  {coin.price !== null ? (
                    <span
                      className={`inline-block w-fit rounded px-1 -ml-1 font-mono text-xs tabular-nums text-white sm:ml-0 ${flashClass}`}
                    >
                      {formatUsdFixed2(coin.price)}
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-block h-3.5 w-16 rounded skeleton-shimmer sm:mt-0 sm:w-20"
                    />
                  )}

                  {/* Desktop 24h % badge */}
                  {change !== null && (
                    <span
                      className={`hidden shrink-0 items-center font-mono text-[11px] tabular-nums sm:inline-flex ${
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
          </div>

          <AppLink
            href="/markets"
            onNavigate={onNavigate}
            className="hidden shrink-0 font-mono text-xs text-[#d3f372] hover:underline md:inline-block"
          >
            All Markets →
          </AppLink>
        </div>

        {/* Honest attribution line directly under the ticker */}
        <div className="mt-1 flex items-center gap-1.5 text-[10.5px] leading-tight text-[#b0b5ae] sm:mt-0.5 sm:text-[11px]">
          {anyBinance ? (
            <>
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
              />
              <span>Live via Binance</span>
            </>
          ) : (
            <span>Updated every minute · Market data via CoinGecko</span>
          )}
        </div>
      </div>
    </div>
  );
}
