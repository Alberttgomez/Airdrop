import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Newspaper,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { EDITORIAL_GUIDES } from '../data/guidesData';
import type {
  AdSenseSettings,
  AirdropProject,
  MarketAsset,
  MarketOverviewData,
  NewsArticle,
  PlatformUpdate,
} from '../types';
import { usePageMeta } from '../utils/seo';
import { formatUtcDate, formatUtcDateTime, formatUtcTime, isPublishedNow } from '../utils/date';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { NewsletterBox } from '../components/NewsletterBox';
import { OptimizedImage } from '../components/OptimizedImage';
import { ProjectCard } from '../components/ProjectCard';

interface HomePageProps {
  projects: AirdropProject[];
  articles: NewsArticle[];
  updates: PlatformUpdate[];
  marketData: MarketOverviewData | null;
  marketLoading: boolean;
  favorites: string[];
  compareIds: string[];
  adSense: AdSenseSettings;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenProject: (slug: string) => void;
  onNavigate: (path: string) => void;
}

function formatPrice(val: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: val >= 100 ? 2 : 3,
  }).format(val);
}

export function HomePage({
  projects,
  articles,
  updates,
  marketData,
  marketLoading,
  favorites,
  compareIds,
  adSense,
  onToggleFavorite,
  onToggleCompare,
  onOpenProject,
  onNavigate,
}: HomePageProps) {
  const baseUrl = APP_CONFIG.siteUrl.replace(/\/$/, '');

  usePageMeta({
    title: 'Crypto News, Market Intelligence & Verified Airdrop Research',
    description:
      'Dropty is an independent cryptocurrency media and intelligence platform covering verified crypto news, live BTC/ETH/SOL market data, airdrop research, and editorial briefings.',
    canonicalPath: '/',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: APP_CONFIG.appName,
        url: `${baseUrl}/`,
        description:
          'Independent cryptocurrency media, live market intelligence, airdrop discovery, and research platform.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: APP_CONFIG.appName,
        url: `${baseUrl}/`,
        logo: `${baseUrl}/favicon.svg`,
        email: APP_CONFIG.contactEmail,
        founder: {
          '@type': 'Person',
          name: APP_CONFIG.editorName,
          email: APP_CONFIG.contactEmail,
          url: `${baseUrl}/about`,
        },
      },
    ],
  });

  const [globalQuery, setGlobalQuery] = useState('');
  const [heroEmail, setHeroEmail] = useState('');
  const [nowTs] = useState(() => Date.now());
  const [heroSubState, setHeroSubState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [heroSubMsg, setHeroSubMsg] = useState('');

  const handleHeroSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = heroEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setHeroSubState('error');
      setHeroSubMsg('Enter a valid email address.');
      return;
    }
    setHeroSubState('loading');
    setHeroSubMsg('');
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, format: 'Both' }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Subscription failed.');
      setHeroSubState('success');
      setHeroSubMsg('Subscribed to Dropty Briefings.');
      setHeroEmail('');
    } catch (err) {
      setHeroSubState('error');
      setHeroSubMsg(err instanceof Error ? err.message : 'Unable to subscribe right now.');
    }
  };

  const publishedArticles = useMemo(
    () =>
      articles
        .filter((a) => a.status === 'published' && isPublishedNow(a.publishedAt))
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()),
    [articles]
  );

  const activeProjects = useMemo(
    () => projects.filter((p) => !p.archived),
    [projects]
  );

  const nonEndedCount = useMemo(
    () => activeProjects.filter((p) => p.status !== 'ENDED').length,
    [activeProjects]
  );
  const endedCount = activeProjects.length - nonEndedCount;

  const keyMarkets: MarketAsset[] = useMemo(() => {
    if (!marketData) return [];
    const ids = ['bitcoin', 'ethereum', 'solana'];
    return ids
      .map((id) => marketData.assets.find((a) => a.id === id))
      .filter((a): a is MarketAsset => Boolean(a));
  }, [marketData]);

  const query = globalQuery.trim().toLowerCase();

  const matchingArticles = useMemo(() => {
    if (!query) return publishedArticles;
    return publishedArticles.filter((a) =>
      `${a.headline} ${a.dek || ''} ${a.summary} ${a.category} ${a.subcategory || ''} ${a.tags.join(' ')}`
        .toLowerCase()
        .includes(query)
    );
  }, [publishedArticles, query]);

  // Round-robin newest articles across categories so the homepage showcases every active desk
  const crossCategoryNewest = useMemo(() => {
    const order = [
      'Ethereum',
      'Bitcoin',
      'DeFi',
      'Security',
      'Funding and Investments',
      'Blockchain Technology',
    ];
    const buckets = new Map<string, NewsArticle[]>();
    for (const cat of order) buckets.set(cat, []);
    for (const art of publishedArticles) {
      const list = buckets.get(art.category);
      if (list) list.push(art);
      else buckets.set(art.category, [art]);
    }
    const result: NewsArticle[] = [];
    let round = 0;
    while (result.length < publishedArticles.length && round < 20) {
      let added = false;
      for (const [, list] of buckets) {
        if (list[round]) {
          result.push(list[round]);
          added = true;
        }
      }
      if (!added) break;
      round += 1;
    }
    return result;
  }, [publishedArticles]);

  const matchingProjects = useMemo(() => {
    if (!query) return activeProjects.filter((p) => p.status !== 'ENDED').slice(0, 6);
    return activeProjects
      .filter((p) =>
        `${p.name} ${p.slug} ${p.blockchain} ${p.category} ${p.shortDescription}`
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 6);
  }, [activeProjects, query]);

  const featuredLead = !query ? crossCategoryNewest[0] : matchingArticles[0];
  const latestStories = !query
    ? crossCategoryNewest.slice(1, 5)
    : matchingArticles.filter((a) => a.id !== featuredLead?.id).slice(0, 4);
  const shownHeroIds = new Set(
    [featuredLead?.id, ...latestStories.map((a) => a.id)].filter((id): id is string => Boolean(id))
  );
  const todayWireStories = !query
    ? publishedArticles.filter((a) => !shownHeroIds.has(a.id)).slice(0, 7)
    : matchingArticles.slice(0, 7);

  return (
    <main className="relative overflow-hidden">
      {/* 1. LIVE MARKET OVERVIEW TICKER STRIP (BTC / ETH / SOL) */}
      <div className="border-b border-white/10 bg-[#0f100f] py-3">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-5">
            <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5" />
              LIVE MARKETS (USD)
            </span>

            {keyMarkets.length > 0 ? (
              keyMarkets.map((m) => {
                const up = (m.priceChangePercentage24h ?? 0) >= 0;
                return (
                  <AppLink
                    key={m.id}
                    href={`/markets/${m.id}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-xs hover:opacity-85"
                  >
                    <span className="font-mono font-semibold text-white">{m.symbol}</span>
                    <span className="font-mono text-[#cecece]">{formatPrice(m.currentPrice)}</span>
                    {m.priceChangePercentage24h !== null && (
                      <span
                        className={`inline-flex items-center font-mono text-[11px] ${
                          up ? 'text-[#d3f372]' : 'text-rose-400'
                        }`}
                      >
                        {up ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                        {Math.abs(m.priceChangePercentage24h).toFixed(2)}%
                      </span>
                    )}
                  </AppLink>
                );
              })
            ) : marketLoading ? (
              <div className="flex items-center gap-4" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="inline-block h-3.5 w-24 animate-pulse rounded bg-white/10"
                  />
                ))}
              </div>
            ) : (
              <span className="font-mono text-[11px] text-[#9a9a9a]">
                Live feed temporarily unavailable
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] text-[#9a9a9a]">
            {marketData && (
              <span>
                via CoinGecko · Updated {formatUtcTime(marketData.lastUpdated)}
              </span>
            )}
            <AppLink href="/markets" onNavigate={onNavigate} className="text-[#d3f372] hover:underline">
              All Markets →
            </AppLink>
          </div>
        </div>
      </div>

      {/* 2. TWO-COLUMN EDITORIAL MEDIA HERO */}
      <section className="relative mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(46% 62% at 84% 35%, rgba(211, 243, 114, 0.1) 0%, rgba(211, 243, 114, 0) 72%)',
          }}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Headline, Subheadline, Inline Newsletter + Global Search */}
          <div className="lg:col-span-6">
            <span className="t-eyebrow-lime mb-3 inline-block">
              INDEPENDENT CRYPTO MEDIA • LIVE MARKETS • AIRDROP RESEARCH
            </span>

            <h1 className="font-display text-[38px] font-medium leading-[1.06] tracking-tight text-white sm:text-[50px] lg:text-[56px]">
              Your independent edge in
              <br />
              <span className="text-[#d3f372]">crypto intelligence.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#cecece]">
              Source-verified crypto news, live CoinGecko market data, and transparent airdrop
              research—edited by Albert Gomez without hype or guaranteed-reward claims.
            </p>

            {/* Inline Newsletter Subscribe */}
            <form onSubmit={handleHeroSubscribe} className="mt-6 max-w-lg space-y-2">
              <label htmlFor="hero-newsletter-email" className="block text-xs font-medium text-[#d8dad6]">
                Subscribe to Dropty Briefings
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="hero-newsletter-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  aria-label="Email address for Dropty Briefings"
                  value={heroEmail}
                  onChange={(e) => setHeroEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="min-h-[48px] flex-1 rounded-full border border-white/20 bg-[#141414] px-4 py-3 text-sm text-white placeholder-[#b0b5ae] focus:border-[#d3f372] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={heroSubState === 'loading'}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#d3f372] px-6 py-3 text-sm font-semibold text-[#09090a] transition hover:bg-[#e1f99a] disabled:opacity-60"
                >
                  <span>{heroSubState === 'loading' ? 'Subscribing...' : 'Subscribe'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {heroSubMsg && (
                <p
                  className={`mt-2 text-xs ${
                    heroSubState === 'success' ? 'text-[#d3f372]' : 'text-rose-400'
                  }`}
                >
                  {heroSubMsg}
                </p>
              )}
            </form>

            {/* Global Search */}
            <div className="mt-5 max-w-lg">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
                <input
                  type="search"
                  aria-label="Search Dropty news and airdrops"
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Search news, ecosystems, or airdrop listings..."
                  className="w-full rounded-full border border-white/15 bg-[#0f100f] py-2.5 pl-11 pr-4 text-xs text-white placeholder-[#9a9a9a] focus:border-[#d3f372] focus:outline-none"
                />
              </div>
            </div>

            {/* Start Here Quick Links + Editorial Stats (Balances Hero Column) */}
            <div className="mt-7 max-w-lg space-y-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-mono uppercase tracking-wider text-[#9a9a9a]">
                  Start here:
                </span>
                <AppLink
                  href="/guides/bitcoin-basics-what-it-is-how-it-works"
                  onNavigate={onNavigate}
                  className="rounded-full border border-white/15 bg-[#0f100f] px-3 py-1 text-[#cecece] hover:border-[#d3f372] hover:text-[#d3f372]"
                >
                  Bitcoin Basics
                </AppLink>
                <AppLink
                  href="/guides/how-to-buy-and-store-bitcoin-safely"
                  onNavigate={onNavigate}
                  className="rounded-full border border-white/15 bg-[#0f100f] px-3 py-1 text-[#cecece] hover:border-[#d3f372] hover:text-[#d3f372]"
                >
                  Buy &amp; Store BTC
                </AppLink>
                <AppLink
                  href="/guides/crypto-glossary-essential-terms"
                  onNavigate={onNavigate}
                  className="rounded-full border border-white/15 bg-[#0f100f] px-3 py-1 text-[#cecece] hover:border-[#d3f372] hover:text-[#d3f372]"
                >
                  Glossary
                </AppLink>
                <AppLink
                  href="/safety-guide"
                  onNavigate={onNavigate}
                  className="rounded-full border border-[#d3f372]/35 bg-[#121710] px-3 py-1 text-[#d3f372] hover:bg-[#d3f372]/10"
                >
                  Safety Lab
                </AppLink>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#0f100f] p-4">
                <div>
                  <div className="font-display text-xl font-medium text-white">
                    {publishedArticles.length}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9a9a9a]">
                    Published Stories
                  </div>
                </div>
                <div className="border-l border-white/10 pl-3">
                  <div className="font-display text-xl font-medium text-white">
                    {nonEndedCount}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9a9a9a]">
                    Active Listings
                  </div>
                </div>
                <div className="border-l border-white/10 pl-3">
                  <div className="font-display text-xl font-medium text-white">
                    {EDITORIAL_GUIDES.length}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9a9a9a]">
                    Research Guides
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Story + Mini Market Panel */}
          <div className="space-y-4 lg:col-span-6">
            {featuredLead && (
              <article className="t-card-lime overflow-hidden rounded-2xl">
                <AppLink
                  href={`/news/${featuredLead.slug}`}
                  onNavigate={onNavigate}
                  className="block border-b border-white/10"
                >
                  <OptimizedImage
                    src={featuredLead.featuredImageUrl}
                    alt={featuredLead.featuredImageAlt}
                    priority
                    className="transition duration-300 hover:scale-[1.02]"
                  />
                </AppLink>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#9a9a9a]">
                    <span className="rounded-full border border-[#d3f372]/40 bg-[#d3f372]/10 px-2.5 py-0.5 text-[#d3f372]">
                      LEAD STORY · {featuredLead.category}
                    </span>
                    <span>{formatUtcDateTime(featuredLead.publishedAt)}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-xl font-medium leading-snug text-white sm:text-2xl">
                    <AppLink
                      href={`/news/${featuredLead.slug}`}
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      {featuredLead.headline}
                    </AppLink>
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#cecece]">
                    {featuredLead.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                    <AppLink
                      href="/author/albert-gomez"
                      onNavigate={onNavigate}
                      className="font-mono text-[11px] text-[#9a9a9a] hover:text-[#d3f372]"
                    >
                      By {featuredLead.author}
                    </AppLink>
                    <AppLink
                      href={`/news/${featuredLead.slug}`}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1 font-semibold text-[#d3f372] hover:underline"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </AppLink>
                  </div>
                </div>
              </article>
            )}

            {/* Mini Market Panel */}
            <div className="rounded-2xl border border-white/12 bg-[#0f100f] p-4">
              <div className="mb-3 flex items-center justify-between text-[11px]">
                <span className="font-mono uppercase tracking-wider text-[#d3f372]">
                  Market Snapshot
                </span>
                <span className="font-mono text-[#9a9a9a]">
                  {marketData ? `Updated ${formatUtcTime(marketData.lastUpdated)}` : 'CoinGecko USD'}
                </span>
              </div>
              {keyMarkets.length > 0 ? (
                <div className="grid grid-cols-3 gap-2.5">
                  {keyMarkets.map((m) => {
                    const up = (m.priceChangePercentage24h ?? 0) >= 0;
                    return (
                      <AppLink
                        key={m.id}
                        href={`/markets/${m.id}`}
                        onNavigate={onNavigate}
                        className="rounded-xl border border-white/10 bg-[#141414] p-2.5 transition hover:border-[#d3f372]/40"
                      >
                        <div className="font-mono text-[11px] font-semibold text-white">
                          {m.symbol}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-[#cecece]">
                          {formatPrice(m.currentPrice)}
                        </div>
                        {m.priceChangePercentage24h !== null && (
                          <div
                            className={`mt-0.5 font-mono text-[10px] ${
                              up ? 'text-[#d3f372]' : 'text-rose-400'
                            }`}
                          >
                            {up ? '+' : ''}
                            {m.priceChangePercentage24h.toFixed(2)}%
                          </div>
                        )}
                      </AppLink>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2.5" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-16 animate-pulse rounded-xl bg-white/5" />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pb-6 sm:px-8 lg:px-12">
        <AdSlot placementId="home-top-discreet" adSense={adSense} />
      </div>

      {/* 3. TODAY IN CRYPTO + LATEST STORIES */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
              <Newspaper className="h-3.5 w-3.5" />
              TODAY IN CRYPTO
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-white">
              Latest Verified <span className="text-[#d3f372]">Headlines.</span>
            </h2>
          </div>
          <AppLink href="/news" onNavigate={onNavigate} className="text-xs font-semibold text-[#d3f372] hover:underline">
            All Crypto News →
          </AppLink>
        </div>

        {matchingArticles.length > 0 ? (
          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            {/* Today in Crypto Headline Wire (strictly newest-first, no duplicates, balanced height) */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0f100f] p-5 lg:col-span-4">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#d3f372]">
                  Today in Crypto
                </h3>
                <ul className="mt-4 divide-y divide-white/10">
                  {todayWireStories.map((story) => (
                    <li key={story.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[#b0b5ae]">
                        <span className="truncate text-[#d3f372]">{story.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="shrink-0">{formatUtcDateTime(story.publishedAt)}</span>
                      </div>
                      <AppLink
                        href={`/news/${story.slug}`}
                        onNavigate={onNavigate}
                        className="mt-1 line-clamp-2 block text-sm font-medium leading-snug text-white hover:text-[#d3f372]"
                      >
                        {story.headline}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs leading-relaxed text-[#b0b5ae]">
                  Chronological wire of our latest published stories, excluding the lead and
                  featured cards beside this column.
                </p>
                <AppLink
                  href="/news"
                  onNavigate={onNavigate}
                  className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#d3f372] hover:underline"
                >
                  <span>Browse all {publishedArticles.length} stories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </AppLink>
              </div>
            </div>

            {/* Latest News Cards with Hero Images */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {latestStories.map((story) => (
                <article
                  key={story.id}
                  className="t-card flex flex-col justify-between overflow-hidden rounded-2xl"
                >
                  <div>
                    <AppLink
                      href={`/news/${story.slug}`}
                      onNavigate={onNavigate}
                      className="block border-b border-white/10"
                    >
                      <OptimizedImage
                        src={story.featuredImageUrl}
                        alt={story.featuredImageAlt}
                        priority
                        className="transition duration-300 hover:scale-[1.02]"
                      />
                    </AppLink>
                    <div className="p-5 pb-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#b0b5ae]">
                        <span className="truncate text-[#d3f372]">
                          {story.category}
                        </span>
                        <span className="shrink-0">{formatUtcDateTime(story.publishedAt)}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-medium leading-snug text-white">
                        <AppLink
                          href={`/news/${story.slug}`}
                          onNavigate={onNavigate}
                          className="hover:text-[#d3f372]"
                        >
                          {story.headline}
                        </AppLink>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#cecece]">
                        {story.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs">
                    <AppLink
                      href="/author/albert-gomez"
                      onNavigate={onNavigate}
                      className="font-mono text-[11px] text-[#9a9a9a] hover:text-[#d3f372]"
                    >
                      By {story.author}
                    </AppLink>
                    <AppLink
                      href={`/news/${story.slug}`}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1 font-semibold text-[#d3f372] hover:underline"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </AppLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="t-card mt-6 rounded-2xl p-8 text-center text-sm text-[#9a9a9a]">
            No published stories match &ldquo;{globalQuery}&rdquo;.
          </div>
        )}
      </section>

      {/* 4. AIRDROP RADAR */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              AIRDROP RADAR
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-white">
              Active Campaigns, Testnets &amp; <span className="text-[#d3f372]">Points.</span>
            </h2>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              {nonEndedCount} active/upcoming tracked · {endedCount} ended archived
            </p>
          </div>
          <AppLink
            href="/airdrops"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-[#d3f372] hover:text-[#d3f372]"
          >
            <span>Explore {nonEndedCount} Active Airdrops</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </AppLink>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {matchingProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFavorite={favorites.includes(project.id)}
              isCompared={compareIds.includes(project.id)}
              onToggleFavorite={onToggleFavorite}
              onToggleCompare={onToggleCompare}
              onOpenProject={onOpenProject}
            />
          ))}
        </div>
      </section>

      {/* 5. NEWSLETTER SUBSCRIPTION CTA */}
      <div className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 lg:px-12">
        <NewsletterBox onNavigate={onNavigate} />
      </div>

      {/* 6. RESEARCH, GUIDES & ECOSYSTEM UPDATES */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  RESEARCH &amp; GUIDES
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-medium text-white">
                  Essential Crypto &amp; Safety Reading
                </h2>
              </div>
              <AppLink href="/research" onNavigate={onNavigate} className="text-xs text-[#d3f372] hover:underline">
                All Research →
              </AppLink>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {EDITORIAL_GUIDES.filter((g) => Boolean(g.imageUrl))
                .slice(0, 5)
                .map((guide) => (
                  <article
                    key={guide.slug}
                    className="t-card group flex flex-col justify-between overflow-hidden rounded-2xl"
                  >
                    <AppLink
                      href={guide.path}
                      onNavigate={onNavigate}
                      className="block overflow-hidden border-b border-white/10"
                    >
                      <OptimizedImage
                        src={guide.imageUrl!}
                        alt={guide.imageAlt || guide.title}
                        className="transition duration-300 group-hover:scale-[1.03]"
                      />
                    </AppLink>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#b0b5ae]">
                        <span className="text-[#d3f372]">{guide.readTime}</span>
                        <span className="shrink-0">Updated {formatUtcDate(guide.updatedAt)}</span>
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 font-display text-base font-medium text-white">
                        <AppLink
                          href={guide.path}
                          onNavigate={onNavigate}
                          className="hover:text-[#d3f372]"
                        >
                          {guide.shortTitle}
                        </AppLink>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#d8dad6]">{guide.description}</p>
                    </div>
                  </article>
                ))}
              <article className="t-card-lime group flex flex-col justify-between overflow-hidden rounded-2xl">
                <AppLink
                  href="/safety-guide"
                  onNavigate={onNavigate}
                  className="block overflow-hidden border-b border-white/10"
                >
                  <OptimizedImage
                    src="/research/airdrop-safety-simulator.webp"
                    alt="Split interface illustrating a safe wallet connection contrasted with a suspicious simulated approval warning."
                    className="transition duration-300 group-hover:scale-[1.03]"
                  />
                </AppLink>
                <div className="p-4">
                  <span className="font-mono text-[11px] text-[#d3f372]">Interactive Lab · Safety</span>
                  <h3 className="mt-1.5 font-display text-base font-medium text-white">
                    <AppLink
                      href="/safety-guide"
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      Airdrop Safety &amp; Phishing Lab
                    </AppLink>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#d8dad6]">
                    Compare read-only wallet connects against simulated malicious approvals.
                  </p>
                </div>
              </article>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="t-eyebrow">ECOSYSTEM &amp; DEADLINE ALERTS</span>
                <h2 className="mt-1.5 font-display text-2xl font-medium text-white">
                  Latest Updates
                </h2>
              </div>
              <Bell className="h-4 w-4 text-[#d3f372]" />
            </div>

            <div className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#0f100f]">
              {updates.slice(0, 5).map((upd) => {
                const isDec31Deadline =
                  upd.projectSlug === 'orbinum' || upd.projectSlug === 'cancore';
                const deadlineActive =
                  isDec31Deadline && nowTs < Date.parse('2026-12-31T23:59:00Z');
                const titleText =
                  isDec31Deadline && !deadlineActive
                    ? upd.projectSlug === 'orbinum'
                      ? 'Orbinum Continues With Monthly Reward Pools (Jan 2027)'
                      : 'Cancore Genesis Drop Opens 1 Jan 2027 — Season 1 Continues'
                    : upd.title.replace(/^URGENT:\s*/i, '');
                return (
                  <div key={upd.id} className="p-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                      {deadlineActive && (
                        <span className="rounded border border-rose-400/40 bg-rose-500/15 px-1.5 py-0.5 font-semibold text-rose-300">
                          URGENT · 31 Dec 2026, 23:59 UTC
                        </span>
                      )}
                      <span className="text-[#d3f372]">{upd.tag}</span>
                      <span className="text-[#9a9a9a]">• {formatUtcDate(upd.date)}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-medium text-white">
                      {upd.projectSlug ? (
                        <AppLink
                          href={`/airdrop/${upd.projectSlug}`}
                          onNavigate={onNavigate}
                          className="hover:text-[#d3f372]"
                        >
                          {titleText}
                        </AppLink>
                      ) : (
                        titleText
                      )}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-[#9a9a9a]">{upd.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
