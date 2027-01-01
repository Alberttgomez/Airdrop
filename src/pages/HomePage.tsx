import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  Newspaper,
  ShieldCheck,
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
  NewsletterEdition,
  PlatformUpdate,
} from '../types';
import { usePageMeta } from '../utils/seo';
import {
  formatUtcDate,
  formatUtcDateTime,
  formatUtcTime,
  getActiveUrgentDeadline,
  isPublishedNow,
} from '../utils/date';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { OptimizedImage } from '../components/OptimizedImage';
import { StatusBadge } from '../components/StatusBadge';
import { getSecondaryStripAssets, STABLECOIN_SYMBOLS } from '../utils/marketStrip';

interface HomePageProps {
  projects: AirdropProject[];
  articles: NewsArticle[];
  newsletters: NewsletterEdition[];
  updates: PlatformUpdate[];
  marketData: MarketOverviewData | null;
  adSense: AdSenseSettings;
  onNavigate: (path: string) => void;
}

const USD_2 = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const USD_4 = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
});

function formatUsd(val: number): string {
  return val < 1 ? USD_4.format(val) : USD_2.format(val);
}

function compute7dChangePct(points: number[]): number | null {
  if (!points || points.length < 2) return null;
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || first <= 0) return null;
  return ((last - first) / first) * 100;
}

function MiniSparkline({ points, positive }: { points: number[]; positive: boolean }) {
  if (!points || points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const width = 76;
  const height = 24;
  const coords = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / range) * (height - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline
        fill="none"
        stroke={positive ? '#34d399' : '#fb7185'}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

interface DeadlineRow {
  project: AirdropProject;
  deadlineLabel: string;
  sortKey: string;
  isUrgent: boolean;
}

function buildTop4DeadlineRows(
  projects: AirdropProject[],
  updates: PlatformUpdate[],
  nowTs: number
): DeadlineRow[] {
  const active = projects.filter(
    (p) => !p.archived && p.status !== 'ENDED' && p.riskLevel !== 'HIGH'
  );

  const rows: DeadlineRow[] = active.map((project) => {
    const urgent = getActiveUrgentDeadline(project, nowTs);
    const matchingUpdate = updates.find((u) => u.projectSlug === project.slug);
    const rawEnd = project.endDate?.trim() || '';
    const isIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(rawEnd);

    if (project.slug === 'orbinum') {
      return {
        project,
        deadlineLabel: 'Monthly pools ongoing Jan 2027 (Genesis closed 31 Dec)',
        sortKey: '2027-01-31-a',
        isUrgent: Boolean(urgent?.isUrgent),
      };
    }

    if (project.slug === 'cancore') {
      return {
        project,
        deadlineLabel: 'Genesis Drop opened 1 Jan 2027 · Weekly Friday drops',
        sortKey: '2027-01-31-b',
        isUrgent: Boolean(urgent?.isUrgent),
      };
    }

    if (project.slug === 'variational') {
      return {
        project,
        deadlineLabel: '15 Jan 2027 final points · 27 Feb 2027 reg. cutoff',
        sortKey: '2027-01-15',
        isUrgent: Boolean(urgent?.isUrgent),
      };
    }

    if (isIsoDate) {
      const endMs = Date.parse(`${rawEnd}T23:59:00Z`);
      if (!Number.isNaN(endMs) && endMs > nowTs) {
        return {
          project,
          deadlineLabel: `${formatUtcDate(rawEnd)}${
            matchingUpdate ? ` · ${matchingUpdate.tag}` : ''
          }`,
          sortKey: rawEnd,
          isUrgent: Boolean(urgent?.isUrgent),
        };
      }
    }

    return {
      project,
      deadlineLabel:
        project.snapshotInfo && project.snapshotInfo !== 'Not publicly confirmed'
          ? project.snapshotInfo
          : 'Ongoing — final date unconfirmed',
      sortKey: '9999-12-31',
      isUrgent: false,
    };
  });

  return rows.sort((a, b) => a.sortKey.localeCompare(b.sortKey)).slice(0, 4);
}

export function HomePage({
  projects,
  articles,
  newsletters,
  updates,
  marketData,
  adSense,
  onNavigate,
}: HomePageProps) {
  const baseUrl = APP_CONFIG.siteUrl.replace(/\/$/, '');

  usePageMeta({
    title: 'Crypto News, Live Markets & Verified Airdrop Deadlines',
    description:
      'Dropty is an independent cryptocurrency media site covering source-verified news, live market intelligence, daily briefings, and verified airdrop deadlines.',
    canonicalPath: '/',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: APP_CONFIG.appName,
        url: `${baseUrl}/`,
        description:
          'Independent cryptocurrency media, live market intelligence, daily briefings, and airdrop research.',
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

  const [nowTs] = useState(() => Date.now());

  // Single newsletter form state (the only subscribe form on the homepage)
  const [nlEmail, setNlEmail] = useState('');
  const [nlHoneypot, setNlHoneypot] = useState('');
  const [nlState, setNlState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [nlMessage, setNlMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nlEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNlState('error');
      setNlMessage('Please enter a valid email address.');
      return;
    }
    setNlState('loading');
    setNlMessage('');
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          format: 'Both',
          website_hp: nlHoneypot,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        subscribed?: boolean;
        emailProviderConfigured?: boolean;
        error?: string;
      };
      if (!res.ok || data.subscribed === false) {
        throw new Error(data.error || 'Could not save subscription right now.');
      }
      setNlState('success');
      setNlMessage(
        data.emailProviderConfigured
          ? 'Subscribed to Dropty Briefings.'
          : 'Subscription saved securely.'
      );
      setNlEmail('');
    } catch (err) {
      setNlState('error');
      setNlMessage(
        err instanceof Error
          ? err.message
          : 'Subscription endpoint temporarily unavailable. Browse the public archive meanwhile.'
      );
    }
  };

  // Published articles strictly newest-first (no future timestamps)
  const publishedArticles = useMemo(
    () =>
      articles
        .filter((a) => a.status === 'published' && isPublishedNow(a.publishedAt))
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()),
    [articles]
  );

  // HARD LIMITS: 1 lead, 4 secondary, 6 wire headlines
  const leadStory = publishedArticles[0];
  const secondaryStories = useMemo(() => publishedArticles.slice(1, 5), [publishedArticles]);
  const latestWireStories = useMemo(() => publishedArticles.slice(5, 11), [publishedArticles]);

  // Latest published Dropty Briefing edition
  const latestBriefing = useMemo(
    () =>
      newsletters
        .filter((n) => n.status === 'published' && isPublishedNow(n.publishedAt))
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())[0],
    [newsletters]
  );

  // HARD LIMIT: max 4 compact deadline rows (merges old Latest Updates, no Compare/Save buttons)
  const deadlineRows = useMemo(
    () => buildTop4DeadlineRows(projects, updates, nowTs),
    [projects, updates, nowTs]
  );

  // Markets Top 20 Summary: 5 distinct non-strip assets + biggest gainer & biggest loser
  const marketsSummary = useMemo(() => {
    if (!marketData || marketData.assets.length === 0) {
      return { rows: [] as MarketAsset[], gainer: null, loser: null };
    }
    const stripIds = new Set([
      'bitcoin',
      'ethereum',
      'solana',
      ...getSecondaryStripAssets(marketData, 6).map((a) => a.id),
    ]);

    const nonStable = marketData.assets.filter(
      (a) => !STABLECOIN_SYMBOLS.has(a.symbol.toUpperCase())
    );

    // Pick 5 assets NOT already shown in the top strip so zero assets repeat without new info
    let rows = nonStable.filter((a) => !stripIds.has(a.id)).slice(0, 5);
    if (rows.length < 5) {
      const used = new Set(rows.map((r) => r.id));
      for (const a of nonStable) {
        if (!used.has(a.id)) {
          rows.push(a);
          used.add(a.id);
          if (rows.length === 5) break;
        }
      }
    }

    const withChange = nonStable.filter((a) => typeof a.priceChangePercentage24h === 'number');
    const sortedByChange = [...withChange].sort(
      (a, b) => (b.priceChangePercentage24h ?? 0) - (a.priceChangePercentage24h ?? 0)
    );
    const gainer = sortedByChange[0] || null;
    const loser = sortedByChange[sortedByChange.length - 1] || null;

    return { rows, gainer, loser };
  }, [marketData]);

  // HARD LIMIT: max 3 Research & Safety guides with reading time, rotating daily
  // On 1 Jan (dayOfYear === 1 -> offset 0): Bitcoin Basics, Safety Lab, How Airdrops Work
  const featuredGuides = useMemo(() => {
    const pool = [
      {
        title: 'Bitcoin Basics: What It Is & How It Works',
        summary: 'Fixed 21M supply, mining, wallets, and the risks to understand first.',
        readTime: '8 min read',
        href: '/guides/bitcoin-basics-what-it-is-how-it-works',
        badge: 'Start Here',
      },
      {
        title: 'Airdrop Safety Guide & Phishing Lab',
        summary: 'Compare safe read-only connects against simulated wallet drainer approvals.',
        readTime: '5 min lab',
        href: '/safety-guide',
        badge: 'Safety Lab',
      },
      {
        title: 'How Crypto Airdrops Work',
        summary: 'Snapshots, points vs. confirmed tokens, Sybil filters, and real participation costs.',
        readTime: '8 min read',
        href: '/how-airdrops-work',
        badge: 'Airdrops',
      },
      ...EDITORIAL_GUIDES.filter(
        (g) =>
          g.slug !== 'bitcoin-basics-what-it-is-how-it-works' && g.slug !== 'how-airdrops-work'
      ).map((g) => ({
        title: g.shortTitle,
        summary: g.description,
        readTime: g.readTime,
        href: g.path,
        badge: g.isSafety ? 'Safety' : g.group || 'Guide',
      })),
    ];

    const utcNow = new Date(nowTs);
    const startOfYear = Date.UTC(utcNow.getUTCFullYear(), 0, 1);
    const dayOffset = Math.max(0, Math.floor((nowTs - startOfYear) / (24 * 3600 * 1000)));
    const startIdx = dayOffset % pool.length;

    const picked = [];
    for (let i = 0; i < 3 && i < pool.length; i++) {
      picked.push(pool[(startIdx + i) % pool.length]);
    }
    return picked;
  }, [nowTs]);

  // Editor's Picks: numbered list of 5, labeled explicitly as editorial selection,
  // excluding all 11 stories already shown in Today in Crypto (1 lead + 4 secondary + 6 Latest).
  const editorsPicks = useMemo(() => {
    const shownTopIds = new Set(publishedArticles.slice(0, 11).map((a) => a.id));
    const preferredSlugs = [
      'ethereum-glamsterdam-upgrade-january-26-2027-what-changes',
      'public-companies-1-28-million-bitcoin-strategy-concentration',
      'crypto-theft-record-10-billion-2026-chainalysis',
      'stablecoin-rails-back-office-global-payments',
      'new-york-final-stablecoin-rule-january-18-genius-act',
      'bitcoin-mining-difficulty-first-annual-decline-2026',
    ];

    const picks: NewsArticle[] = [];
    for (const slug of preferredSlugs) {
      const match = publishedArticles.find((a) => a.slug === slug && !shownTopIds.has(a.id));
      if (match) {
        picks.push(match);
        if (picks.length === 5) break;
      }
    }

    if (picks.length < 5) {
      const used = new Set([...shownTopIds, ...picks.map((p) => p.id)]);
      for (const art of publishedArticles) {
        if (!used.has(art.id)) {
          picks.push(art);
          used.add(art.id);
          if (picks.length === 5) break;
        }
      }
    }

    return picks;
  }, [publishedArticles]);

  return (
    <main className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 py-6 sm:px-8 sm:py-8 lg:px-12 animate-fade-slide">
      {/* 2. "TODAY IN CRYPTO" LEAD BLOCK — ABOVE THE FOLD, 3 COLUMNS ON DESKTOP */}
      <section aria-labelledby="today-in-crypto-heading" className="order-1 min-w-0">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Newspaper className="h-4 w-4 text-[#d3f372]" />
            <span id="today-in-crypto-heading" className="t-eyebrow-lime">
              TODAY IN CRYPTO
            </span>
          </div>
          <span className="font-mono text-xs text-[#b0b5ae]">
            Edited by{' '}
            <AppLink
              href="/author/albert-gomez"
              onNavigate={onNavigate}
              className="text-white hover:text-[#d3f372] hover:underline"
            >
              {APP_CONFIG.editorName}
            </AppLink>
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Col 1 (Desktop 5 cols): 1 Large Lead Story */}
          <div className="space-y-3 lg:col-span-5">
            {leadStory && (
              <article className="t-card-lime overflow-hidden rounded-2xl">
                <AppLink
                  href={`/news/${leadStory.slug}`}
                  onNavigate={onNavigate}
                  className="block overflow-hidden border-b border-white/10"
                >
                  <OptimizedImage
                    src={leadStory.featuredImageUrl}
                    alt={leadStory.featuredImageAlt}
                    priority
                    className="transition duration-300 hover:scale-[1.02]"
                  />
                </AppLink>

                <div className="space-y-2.5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#b0b5ae]">
                    <span className="font-semibold text-[#d3f372]">{leadStory.category}</span>
                    <span>{formatUtcDateTime(leadStory.publishedAt)}</span>
                  </div>

                  <h1 className="font-display text-2xl font-medium leading-tight text-white sm:text-[26px]">
                    <AppLink
                      href={`/news/${leadStory.slug}`}
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      {leadStory.headline}
                    </AppLink>
                  </h1>

                  <p className="line-clamp-2 text-[13.5px] leading-relaxed text-[#d8dad6]">
                    <strong className="text-[#d3f372]">Why it matters: </strong>
                    {leadStory.whyItMatters || leadStory.dek || leadStory.summary}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-[#b0b5ae]">
                    <AppLink
                      href="/author/albert-gomez"
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      By {leadStory.author}
                    </AppLink>
                    <AppLink
                      href={`/news/${leadStory.slug}`}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1 font-semibold text-[#d3f372] hover:underline"
                    >
                      <span>Read lead</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </AppLink>
                  </div>
                </div>
              </article>
            )}
          </div>

          {/* Col 2 (Desktop 4 cols): 4 Secondary Stories — Compact List, No Images */}
          <div className="rounded-2xl border border-white/12 bg-[#0f100f] p-5 lg:col-span-4">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                Top Stories
              </h2>
              <span className="font-mono text-[11px] text-[#b0b5ae]">Today’s desk</span>
            </div>

            <div className="divide-y divide-white/10">
              {secondaryStories.map((story) => (
                <article key={story.id} className="py-3.5 first:pt-1 last:pb-0">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#b0b5ae]">
                    <span className="truncate text-[#d3f372]">{story.category}</span>
                    <span className="shrink-0">{formatUtcDateTime(story.publishedAt)}</span>
                  </div>
                  <h3 className="mt-1 line-clamp-2 font-display text-[17px] font-medium leading-snug text-white">
                    <AppLink
                      href={`/news/${story.slug}`}
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      {story.headline}
                    </AppLink>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#b0b5ae]">
                    {story.dek || story.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Col 3 (Desktop 3 cols): "Latest" Wire — Max 6 Text Headlines + "All news" Link */}
          <aside
            aria-label="Latest headlines wire"
            className="rounded-2xl border border-white/12 bg-[#0f100f] p-5 lg:col-span-3"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#d3f372]">
                Latest
              </h2>
              <AppLink
                href="/news"
                onNavigate={onNavigate}
                className="font-mono text-xs font-medium text-[#d3f372] hover:underline"
              >
                All news →
              </AppLink>
            </div>

            <ul className="divide-y divide-white/10">
              {latestWireStories.map((item) => (
                <li key={item.id} className="py-2.5 first:pt-0.5 last:pb-0">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#b0b5ae]">
                    <span className="truncate text-[#d3f372]">{item.category}</span>
                    <span className="shrink-0">{formatUtcDateTime(item.publishedAt)}</span>
                  </div>
                  <AppLink
                    href={`/news/${item.slug}`}
                    onNavigate={onNavigate}
                    className="mt-1 line-clamp-2 block text-[13px] font-medium leading-snug text-white hover:text-[#d3f372]"
                  >
                    {item.headline}
                  </AppLink>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <AdSlot placementId="home-top-discreet" adSense={adSense} className="order-2 min-w-0" />

      {/* 2B. "THE WEEK IN CRYPTO": FEATURED WEEKLY RECAP CARD + INSTAGRAM DAILY BRIEFING LINE */}
      {latestBriefing && (
        <section
          aria-labelledby="week-in-crypto-heading"
          className="order-2 min-w-0 space-y-3 border-t border-white/10 pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="t-eyebrow-lime">WEEKLY RECAP</span>
              <h2
                id="week-in-crypto-heading"
                className="mt-1 font-display text-2xl font-medium text-white"
              >
                The Week in Crypto
              </h2>
            </div>
            <AppLink
              href="/newsletter"
              onNavigate={onNavigate}
              className="font-mono text-xs font-semibold text-[#d3f372] hover:underline"
            >
              All Weekly Recaps →
            </AppLink>
          </div>

          <article className="t-card-lime overflow-hidden rounded-2xl">
            <div className="grid gap-0 md:grid-cols-12">
              <AppLink
                href={`/newsletter/${latestBriefing.slug}`}
                onNavigate={onNavigate}
                className="block overflow-hidden border-b border-white/10 md:col-span-4 md:border-b-0 md:border-r"
              >
                <OptimizedImage
                  src={
                    leadStory?.featuredImageUrl ||
                    '/news/bitcoin-opens-2027-near-49k-after-45-percent-fall-2026.jpg'
                  }
                  alt={latestBriefing.title}
                  className="h-full w-full object-cover transition duration-300 hover:scale-[1.02]"
                />
              </AppLink>
              <div className="flex flex-col justify-between gap-3 p-5 md:col-span-8">
                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#b0b5ae]">
                    {formatUtcDateTime(latestBriefing.publishedAt)}
                  </div>
                  <h3 className="font-display text-xl font-medium leading-snug text-white">
                    <AppLink
                      href={`/newsletter/${latestBriefing.slug}`}
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      {latestBriefing.title}
                    </AppLink>
                  </h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-[#d8dad6]">
                    {latestBriefing.summary}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
                  <AppLink
                    href={`/newsletter/${latestBriefing.slug}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1 font-semibold text-[#d3f372] hover:underline"
                  >
                    <span>Read weekly recap</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </AppLink>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[#b0b5ae] hover:text-[#d3f372] hover:underline"
                  >
                    Daily briefing on Instagram →
                  </a>
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* 3. "DEADLINES & AIRDROPS": MAX 4 COMPACT ROWS SORTED BY DEADLINE (NO COMPARE/SAVE) */}
      <section
        aria-labelledby="deadlines-airdrops-heading"
        className="order-3 min-w-0 space-y-4 border-t border-white/10 pt-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              DEADLINE &amp; SNAPSHOT CALENDAR
            </span>
            <h2
              id="deadlines-airdrops-heading"
              className="mt-1 font-display text-2xl font-medium text-white"
            >
              Deadlines &amp; Airdrops
            </h2>
          </div>
          <AppLink
            href="/airdrops"
            onNavigate={onNavigate}
            className="font-mono text-xs font-semibold text-[#d3f372] hover:underline"
          >
            Full Airdrop Directory →
          </AppLink>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0f100f]">
          <div className="divide-y divide-white/10">
            {deadlineRows.map(({ project, deadlineLabel, isUrgent }) => (
              <div
                key={project.id}
                className="flex flex-col justify-between gap-3 p-4 transition hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-5"
              >
                {/* Project + Type + Cost */}
                <div className="flex items-center gap-3">
                  <img
                    src={project.logoUrl}
                    alt={`${project.name} logo`}
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-9 w-9 shrink-0 rounded-full border border-white/15 bg-[#141414] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <AppLink
                        href={`/airdrop/${project.slug}`}
                        onNavigate={onNavigate}
                        className="font-display text-base font-medium text-white hover:text-[#d3f372]"
                      >
                        {project.name}
                      </AppLink>
                      <span className="rounded-full border border-white/15 bg-[#141414] px-2 py-0.5 font-mono text-[10.5px] text-[#d8dad6]">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10.5px] text-[#b0b5ae]">
                        {project.costType || 'Free'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#b0b5ae]">{deadlineLabel}</p>
                  </div>
                </div>

                {/* Status + Last Verified Date */}
                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={project.status} />
                    {isUrgent && (
                      <span className="rounded-full border border-rose-400/45 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-300">
                        URGENT
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-[#b0b5ae]">
                    Verified {formatUtcDate(project.lastVerified)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Single summary line linking to the full directory */}
          <div className="border-t border-white/10 bg-[#121511] px-4 py-3 text-xs text-[#d8dad6] sm:px-5">
            All listings are verified against official project documentation (rewards never
            guaranteed).{' '}
            <AppLink
              href="/airdrops"
              onNavigate={onNavigate}
              className="font-semibold text-[#d3f372] hover:underline"
            >
              Browse all verified active campaigns, testnets &amp; points programs →
            </AppLink>
          </div>
        </div>
      </section>

      {/* 4. NEWSLETTER — ONCE ONLY */}
      <section
        id="homepage-newsletter"
        aria-labelledby="homepage-newsletter-heading"
        className="t-card-lime order-4 min-w-0 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-1.5">
            <span className="t-eyebrow-lime">WEEKLY RECAP</span>
            <h2
              id="homepage-newsletter-heading"
              className="font-display text-xl font-medium text-white sm:text-2xl"
            >
              Dropty Briefings — the verified summary, by Albert Gomez
            </h2>
            <p className="text-xs leading-relaxed text-[#d8dad6] sm:text-sm">
              Concise weekly recaps covering verified crypto news, market context, and
              upcoming deadlines. No spam, no return promises.{' '}
              <AppLink
                href="/newsletter"
                onNavigate={onNavigate}
                className="font-medium text-[#d3f372] underline hover:text-white"
              >
                Read the public archive →
              </AppLink>
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="w-full max-w-md space-y-2" noValidate>
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={nlHoneypot}
              onChange={(e) => setNlHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <label htmlFor="home-briefing-email" className="block text-xs font-medium text-[#d8dad6]">
              Email address
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                id="home-briefing-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={nlEmail}
                onChange={(e) => setNlEmail(e.target.value)}
                placeholder="you@domain.com"
                className="min-h-[48px] flex-1 rounded-full border border-white/20 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#b0b5ae] focus:border-[#d3f372] focus:outline-none"
              />
              <button
                type="submit"
                disabled={nlState === 'loading'}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#d3f372] px-6 py-2.5 text-sm font-semibold text-[#09090a] transition hover:bg-[#e1f99a] disabled:opacity-60"
              >
                <Mail className="h-4 w-4" />
                <span>{nlState === 'loading' ? 'Saving...' : 'Subscribe'}</span>
              </button>
            </div>
            {nlMessage && (
              <p
                role={nlState === 'error' ? 'alert' : undefined}
                className={`flex items-center gap-1.5 text-xs ${
                  nlState === 'success' ? 'text-[#d3f372]' : 'text-rose-400'
                }`}
              >
                {nlState === 'success' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                <span>{nlMessage}</span>
              </p>
            )}
          </form>
        </div>
      </section>

      {/* 5. "MARKETS TOP 20" SUMMARY — 5 NON-STRIP ASSETS (PRICE, 24H, 7D) + GAINER/LOSER */}
      <section
        aria-labelledby="markets-summary-heading"
        className="order-6 min-w-0 space-y-4 border-t border-white/10 pt-8 md:order-5"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5" />
              MARKET BREADTH · BEYOND THE TOP STRIP
            </span>
            <h2
              id="markets-summary-heading"
              className="mt-1 font-display text-2xl font-medium text-white"
            >
              Markets Top 20
            </h2>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs text-[#b0b5ae]">
            {marketData?.lastUpdated && (
              <span className="hidden sm:inline">
                CoinGecko · Updated {formatUtcTime(marketData.lastUpdated)}
              </span>
            )}
            <AppLink
              href="/markets"
              onNavigate={onNavigate}
              className="font-semibold text-[#d3f372] hover:underline"
            >
              All Top 20 Markets →
            </AppLink>
          </div>
        </div>

        {/* Biggest Gainer & Biggest Loser across Top 20 */}
        {(marketsSummary.gainer || marketsSummary.loser) && (
          <div className="grid gap-3 sm:grid-cols-2">
            {marketsSummary.gainer && (
              <AppLink
                href={`/markets/${marketsSummary.gainer.id}`}
                onNavigate={onNavigate}
                className="flex items-center justify-between rounded-xl border border-white/12 bg-[#0f100f] px-4 py-3 text-xs transition hover:border-emerald-400/40"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-400">
                    Top 20 Leader (24h)
                  </span>
                  <strong className="text-sm text-white">
                    {marketsSummary.gainer.name} ({marketsSummary.gainer.symbol})
                  </strong>
                </div>
                <span className="inline-flex items-center font-mono text-xs font-semibold tabular-nums text-emerald-400">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {(marketsSummary.gainer.priceChangePercentage24h ?? 0).toFixed(2)}%
                </span>
              </AppLink>
            )}

            {marketsSummary.loser && (
              <AppLink
                href={`/markets/${marketsSummary.loser.id}`}
                onNavigate={onNavigate}
                className="flex items-center justify-between rounded-xl border border-white/12 bg-[#0f100f] px-4 py-3 text-xs transition hover:border-rose-400/40"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-rose-400">
                    Top 20 Laggard (24h)
                  </span>
                  <strong className="text-sm text-white">
                    {marketsSummary.loser.name} ({marketsSummary.loser.symbol})
                  </strong>
                </div>
                <span className="inline-flex items-center font-mono text-xs font-semibold tabular-nums text-rose-400">
                  <ArrowDownRight className="h-3.5 w-3.5" />
                  {Math.abs(marketsSummary.loser.priceChangePercentage24h ?? 0).toFixed(2)}%
                </span>
              </AppLink>
            )}
          </div>
        )}

        {/* Compact 5-Row Table */}
        <div className="overflow-x-auto rounded-2xl border border-white/12 bg-[#0f100f]">
          {marketsSummary.rows.length > 0 ? (
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[11px] uppercase text-[#b0b5ae]">
                  <th className="px-4 py-3">Asset</th>
                  <th className="px-4 py-3">Price (USD)</th>
                  <th className="px-4 py-3">24h %</th>
                  <th className="px-4 py-3">7d %</th>
                  <th className="px-4 py-3">7d Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {marketsSummary.rows.map((asset) => {
                  const change24 = asset.priceChangePercentage24h ?? 0;
                  const up24 = change24 >= 0;
                  const change7d = compute7dChangePct(asset.sparkline7d);
                  const up7d = (change7d ?? 0) >= 0;

                  return (
                    <tr key={asset.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3">
                        <AppLink
                          href={`/markets/${asset.id}`}
                          onNavigate={onNavigate}
                          className="inline-flex items-center gap-2 font-medium text-white hover:text-[#d3f372]"
                        >
                          <span className="font-mono text-[11px] text-[#b0b5ae]">
                            #{asset.marketCapRank}
                          </span>
                          <span>{asset.name}</span>
                          <span className="font-mono text-[11px] text-[#b0b5ae]">
                            {asset.symbol}
                          </span>
                        </AppLink>
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums text-white">
                        {formatUsd(asset.currentPrice)}
                      </td>
                      <td
                        className={`px-4 py-3 font-mono tabular-nums ${
                          up24 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {up24 ? '+' : ''}
                        {change24.toFixed(2)}%
                      </td>
                      <td
                        className={`px-4 py-3 font-mono tabular-nums ${
                          change7d === null
                            ? 'text-[#b0b5ae]'
                            : up7d
                              ? 'text-emerald-400'
                              : 'text-rose-400'
                        }`}
                      >
                        {change7d !== null
                          ? `${up7d ? '+' : ''}${change7d.toFixed(2)}%`
                          : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <MiniSparkline points={asset.sparkline7d} positive={up7d} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="p-6 text-center text-xs text-[#b0b5ae]">
              Loading Top 20 market breadth via CoinGecko...
            </div>
          )}
        </div>
      </section>

      {/* 6. "RESEARCH & SAFETY": MAX 3 COMPACT GUIDES WITH READING TIME (ROTATING) */}
      <section
        aria-labelledby="research-safety-heading"
        className="order-5 min-w-0 space-y-4 border-t border-white/10 pt-8 md:order-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              ESSENTIAL READING
            </span>
            <h2
              id="research-safety-heading"
              className="mt-1 font-display text-2xl font-medium text-white"
            >
              Research &amp; Safety
            </h2>
          </div>
          <AppLink
            href="/research"
            onNavigate={onNavigate}
            className="font-mono text-xs font-semibold text-[#d3f372] hover:underline"
          >
            All Research &amp; Guides →
          </AppLink>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredGuides.map((g) => (
            <article
              key={g.href}
              className="t-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#b0b5ae]">
                  <span className="inline-flex items-center gap-1 text-[#d3f372]">
                    {g.badge.includes('Safety') && <ShieldCheck className="h-3.5 w-3.5" />}
                    {g.badge}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {g.readTime}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-medium leading-snug text-white">
                  <AppLink
                    href={g.href}
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    {g.title}
                  </AppLink>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#b0b5ae]">
                  {g.summary}
                </p>
              </div>
              <div className="mt-4 border-t border-white/10 pt-3">
                <AppLink
                  href={g.href}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#d3f372] hover:underline"
                >
                  <span>Open guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. "EDITOR'S PICKS": NUMBERED LIST OF 5, LABELED AS EDITORIAL SELECTION */}
      {editorsPicks.length === 5 && (
        <section
          aria-labelledby="editors-picks-heading"
          className="order-7 min-w-0 space-y-4 border-t border-white/10 pt-8 pb-4"
        >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="t-eyebrow">EDITORIAL SELECTION</span>
            <h2
              id="editors-picks-heading"
              className="mt-1 font-display text-2xl font-medium text-white"
            >
              Editor&apos;s Picks
            </h2>
          </div>
          <span className="font-mono text-xs text-[#b0b5ae]">
            Curated by {APP_CONFIG.editorName} (editorial selection)
          </span>
        </div>

        <ol className="grid gap-4 rounded-2xl border border-white/12 bg-[#0f100f] p-5 md:grid-cols-5">
          {editorsPicks.map((item, idx) => (
            <li
              key={item.id}
              className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 last:border-b-0 last:pb-0 md:border-b-0 md:border-r md:pb-0 md:pr-4 md:last:border-r-0 md:last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-base font-bold text-[#d3f372]">
                    0{idx + 1}
                  </span>
                  <span className="truncate pl-2 text-[11px] text-[#b0b5ae]">
                    {item.category}
                  </span>
                </div>
                <AppLink
                  href={`/news/${item.slug}`}
                  onNavigate={onNavigate}
                  className="mt-2 line-clamp-3 block font-display text-sm font-medium leading-snug text-white hover:text-[#d3f372]"
                >
                  {item.headline}
                </AppLink>
              </div>
              <span className="font-mono text-[10.5px] text-[#b0b5ae]">
                {formatUtcDate(item.publishedAt)}
              </span>
            </li>
          ))}
        </ol>
      </section>
      )}
    </main>
  );
}
