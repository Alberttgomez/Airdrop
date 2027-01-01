import type { MarketAsset, MarketOverviewData } from '../types';

export const STABLECOIN_SYMBOLS = new Set([
  'USDT',
  'USDC',
  'DAI',
  'USDS',
  'FDUSD',
  'USDE',
  'PYUSD',
  'TUSD',
  'FIGR_HELOC',
]);

export function getSecondaryStripAssets(
  marketData: MarketOverviewData | null,
  count = 6
): MarketAsset[] {
  if (!marketData) return [];
  const excludedIds = new Set(['bitcoin', 'ethereum', 'solana']);
  return marketData.assets
    .filter((a) => !excludedIds.has(a.id) && !STABLECOIN_SYMBOLS.has(a.symbol.toUpperCase()))
    .slice(0, count);
}
