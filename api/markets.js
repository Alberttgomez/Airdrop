const TTL_MS = 60 * 1000;
let memoryCache = { data: null, expiresAt: 0 };
let inFlightPromise = null;

async function fetchCoinGeckoData() {
  const proKey = process.env.COINGECKO_PRO_API_KEY || '';
  const demoKey = process.env.COINGECKO_API_KEY || '';
  const headers = { Accept: 'application/json' };
  const baseHost = proKey ? 'https://pro-api.coingecko.com' : 'https://api.coingecko.com';
  if (proKey) {
    headers['x-cg-pro-api-key'] = proKey;
  } else if (demoKey) {
    headers['x-cg-demo-api-key'] = demoKey;
  }

  const marketsUrl = `${baseHost}/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=24h`;
  const globalUrl = `${baseHost}/api/v3/global`;

  const [marketsResult, globalResult] = await Promise.allSettled([
    fetch(marketsUrl, { headers, signal: AbortSignal.timeout(5000) }),
    fetch(globalUrl, { headers, signal: AbortSignal.timeout(5000) }),
  ]);

  if (marketsResult.status !== 'fulfilled' || !marketsResult.value.ok) {
    const status = marketsResult.status === 'fulfilled' ? marketsResult.value.status : 'timeout';
    throw new Error(`CoinGecko upstream error (${status})`);
  }

  const rawList = await marketsResult.value.json();
  let globalMarketCapUsd;
  let btcDominancePct;
  let totalVolume24hUsd;

  if (globalResult.status === 'fulfilled' && globalResult.value.ok) {
    try {
      const globalJson = await globalResult.value.json();
      const g = globalJson?.data;
      if (g?.total_market_cap?.usd) globalMarketCapUsd = Number(g.total_market_cap.usd);
      if (g?.market_cap_percentage?.btc) btcDominancePct = Number(g.market_cap_percentage.btc);
      if (g?.total_volume?.usd) totalVolume24hUsd = Number(g.total_volume.usd);
    } catch {
      // Optional global metrics
    }
  }

  const assets = (Array.isArray(rawList) ? rawList : []).map((c) => ({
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
    circulatingSupply: typeof c.circulating_supply === 'number' ? c.circulating_supply : null,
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

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=30');

  const now = Date.now();
  if (memoryCache.data && now < memoryCache.expiresAt) {
    return res.status(200).json({ ...memoryCache.data, cached: true });
  }

  try {
    if (!inFlightPromise) {
      inFlightPromise = fetchCoinGeckoData().finally(() => {
        inFlightPromise = null;
      });
    }
    const payload = await inFlightPromise;
    memoryCache = { data: payload, expiresAt: Date.now() + TTL_MS };
    return res.status(200).json(payload);
  } catch (err) {
    // Serve last cached response instead of an error whenever available
    if (memoryCache.data) {
      return res.status(200).json({ ...memoryCache.data, cached: true });
    }
    return res.status(503).json({
      error: err instanceof Error ? err.message : 'Market data temporarily unavailable.',
    });
  }
}
