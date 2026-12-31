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
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { DottedGlobe } from '../components/DottedGlobe';
import { NewsletterBox } from '../components/NewsletterBox';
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
    title: 'Crypto News, Market Intelligence & Verified Airdrop Discovery',
    description:
      'Dropty is an independent cryptocurrency media and intelligence platform covering verified crypto news, live BTC/ETH/SOL market data, airdrop discovery, and daily briefings.',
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

  const publishedArticles = useMemo(
    () =>
      articles
        .filter((a) => a.status === 'published')
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [articles]
  );

  const activeProjects = useMemo(
    () => projects.filter((p) => !p.archived),
    [projects]
  );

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
      `${a.headline} ${a.summary} ${a.category} ${a.tags.join(' ')}`
        .toLowerCase()
        .includes(query)
    );
  }, [publishedArticles, query]);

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

  const featuredLead = matchingArticles[0];
  const latestStories = matchingArticles.slice(1, 5);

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
            ) : (
              <span className="font-mono text-[11px] text-[#9a9a9a]">
                {marketLoading ? 'Loading live CoinGecko prices...' : 'Market feed temporarily unavailable'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] text-[#9a9a9a]">
            {marketData && (
              <span>
                via CoinGecko • {new Date(marketData.lastUpdated).toLocaleTimeString()}
              </span>
            )}
            <AppLink href="/markets" onNavigate={onNavigate} className="text-[#d3f372] hover:underline">
              All Markets →
            </AppLink>
          </div>
        </div>
      </div>

      {/* 2. EDITORIAL HERO */}
      <section className="relative mx-auto flex min-h-[480px] max-w-[1280px] items-center px-5 py-14 sm:px-8 lg:px-12">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(46% 62% at 84% 52%, rgba(211, 243, 114, 0.12) 0%, rgba(211, 243, 114, 0) 72%)',
          }}
        />
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 opacity-70 md:-right-24 lg:right-0">
          <DottedGlobe size={580} />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(11,12,11,0) 55%, #0b0c0b 94%)' }}
          />
        </div>

        <div className="relative z-10 max-w-[680px]">
          <span className="t-eyebrow-lime mb-4 inline-block">
            CRYPTO MEDIA • MARKET INTELLIGENCE • AIRDROP RADAR
          </span>

          <h1 className="font-display text-[40px] font-medium leading-[1.05] tracking-tight text-white sm:text-[56px] lg:text-[68px]">
            Your daily edge in
            <br />
            <span className="text-[#d3f372]">crypto intelligence.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#cecece] sm:text-lg">
            Verified crypto news, live market data, independent research, and transparent airdrop
            tracking—without hype or guaranteed-profit claims.
          </p>

          {/* Global Cross-Platform Search */}
          <div className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
              <input
                type="search"
                aria-label="Search Dropty news and airdrops"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search news, ecosystems, or airdrop listings..."
                className="w-full rounded-full border border-white/20 bg-[#141414] py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#9a9a9a] focus:border-[#d3f372] focus:outline-none"
              />
            </div>
            <AppLink
              href="/newsletter"
              onNavigate={onNavigate}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d3f372] px-6 py-3.5 text-sm font-semibold text-[#09090a] transition hover:bg-[#e1f99a]"
            >
              <span>Join Newsletter</span>
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pb-6 sm:px-8 lg:px-12">
        <AdSlot placementId="home-top-discreet" adSense={adSense} />
      </div>

      {/* 3. FEATURED & LATEST CRYPTO NEWS */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
              <Newspaper className="h-3.5 w-3.5" />
              CRYPTO NEWS &amp; BRIEFINGS
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-white">
              Featured &amp; Latest <span className="text-[#d3f372]">Stories.</span>
            </h2>
          </div>
          <AppLink href="/news" onNavigate={onNavigate} className="text-xs font-semibold text-[#d3f372] hover:underline">
            All Crypto News →
          </AppLink>
        </div>

        {featuredLead ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Lead Story */}
            <article className="t-card-lime flex flex-col justify-between rounded-2xl p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9a9a9a]">
                  <span className="rounded-full border border-[#d3f372]/40 px-2.5 py-0.5 text-[#d3f372]">
                    {featuredLead.category}
                  </span>
                  <span>{featuredLead.publishedAt}</span>
                  <span>•</span>
                  <span>By {featuredLead.author}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium leading-snug text-white sm:text-3xl">
                  <AppLink
                    href={`/news/${featuredLead.slug}`}
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    {featuredLead.headline}
                  </AppLink>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#cecece]">
                  {featuredLead.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-[11px] text-[#9a9a9a]">
                  {featuredLead.sources.length} primary sources linked
                </span>
                <AppLink
                  href={`/news/${featuredLead.slug}`}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09090a] hover:bg-[#d3f372]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </AppLink>
              </div>
            </article>

            {/* Latest Stories List */}
            <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#0f100f] lg:col-span-5">
              {latestStories.map((story) => (
                <article key={story.id} className="p-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-[#9a9a9a]">
                    <span className="text-[#d3f372]">{story.category}</span>
                    <span>•</span>
                    <span>{story.publishedAt}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-medium text-white">
                    <AppLink
                      href={`/news/${story.slug}`}
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      {story.headline}
                    </AppLink>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#9a9a9a]">{story.summary}</p>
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
          </div>
          <AppLink
            href="/airdrops"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-[#d3f372] hover:text-[#d3f372]"
          >
            <span>Explore All {activeProjects.length} Airdrops</span>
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
        <div className="grid gap-10 lg:grid-cols-12">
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
              {EDITORIAL_GUIDES.slice(0, 4).map((guide) => (
                <article key={guide.slug} className="t-card rounded-2xl p-5">
                  <span className="font-mono text-[10px] text-[#d3f372]">{guide.readTime}</span>
                  <h3 className="mt-1.5 font-display text-base font-medium text-white">
                    <AppLink
                      href={guide.path}
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      {guide.shortTitle}
                    </AppLink>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#9a9a9a]">{guide.description}</p>
                </article>
              ))}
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
              {updates.slice(0, 5).map((upd) => (
                <div key={upd.id} className="p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    <span className="text-[#d3f372]">{upd.tag}</span>
                    <span className="text-[#9a9a9a]">• {upd.date}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-medium text-white">
                    {upd.projectSlug ? (
                      <AppLink
                        href={`/airdrop/${upd.projectSlug}`}
                        onNavigate={onNavigate}
                        className="hover:text-[#d3f372]"
                      >
                        {upd.title}
                      </AppLink>
                    ) : (
                      upd.title
                    )}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[#9a9a9a]">{upd.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
