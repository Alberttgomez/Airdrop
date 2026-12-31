const PRIMARY_DOMAINS = [
  'ethereum.org',
  'blog.ethereum.org',
  'ercs.ethereum.org',
  'governance.aave.com',
  'sec.gov',
  'www.sec.gov',
  'bis.org',
  'www.bis.org',
  'ecb.europa.eu',
  'www.ecb.europa.eu',
  'congress.gov',
  'www.congress.gov',
  'digital-strategy.ec.europa.eu',
  'everycrsreport.com',
  'www.everycrsreport.com',
  'hkgb.gov.hk',
  'www.hkgb.gov.hk',
  'hkma.gov.hk',
  'www.hkma.gov.hk',
  'dtcc.com',
  'www.dtcc.com',
  'circle.com',
  'www.circle.com',
  'usa.visa.com',
  'corporate.visa.com',
  'stripe.com',
  'chain.link',
  'solana.com',
  'chainalysis.com',
  'www.chainalysis.com',
  'galaxy.com',
  'www.galaxy.com',
  'securitize.io',
  'tether.io',
  'w3.org',
  'www.w3.org',
  'openid.net',
  'blog.google',
  'zcash.readthedocs.io',
  'support.ens.domains',
  'world.org',
  'akash.network',
  'bittensor.com',
  'www.bittensor.com',
  'rendernetwork.com',
  'github.com',
  'coinbase.com',
  'www.coinbase.com',
  'jpmorganchase.com',
  'www.jpmorganchase.com',
  'bcg.com',
  'www.bcg.com',
  'bitquery.io',
  'anceta.com',
  'defillama.com',
  'www.businesswire.com',
  'www.morningstar.com',
  'www.wcia.com',
];

/**
 * Identifies true primary sources (official announcements, regulators,
 * standards bodies, foundation posts, governance forums, filings, and
 * primary research reports). Secondary news outlets return false.
 */
export function isPrimarySource(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return PRIMARY_DOMAINS.some((d) => hostname === d || hostname.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

/**
 * Returns sources ordered with true primary documents first,
 * without mutating the original array.
 */
export function sortSourcesPrimaryFirst<T extends { label: string; url: string }>(
  sources: T[]
): Array<T & { isPrimary: boolean }> {
  return sources
    .map((s) => ({ ...s, isPrimary: isPrimarySource(s.url) }))
    .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary));
}
