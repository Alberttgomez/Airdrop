import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Bookmark,
  BookOpen,
  Filter,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { EDITORIAL_GUIDES } from '../data/guidesData';
import type {
  AdSenseSettings,
  AirdropCategory,
  AirdropProject,
  CampaignStatus,
  CostType,
  PlatformUpdate,
  RewardConfirmationStatus,
  SortOption,
} from '../types';
import { usePageMeta } from '../utils/seo';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { CompareBar } from '../components/CompareModal';
import { DottedGlobe } from '../components/DottedGlobe';
import { ProjectCard } from '../components/ProjectCard';

interface HomePageProps {
  projects: AirdropProject[];
  updates: PlatformUpdate[];
  favorites: string[];
  compareIds: string[];
  adSense: AdSenseSettings;
  showFavoritesOnly: boolean;
  onSetShowFavoritesOnly: (val: boolean) => void;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  onOpenProject: (slug: string) => void;
  onNavigate: (path: string) => void;
}

const ALL_STATUSES: CampaignStatus[] = [
  'ACTIVE',
  'CONFIRMED',
  'UPCOMING',
  'POTENTIAL',
  'UNCONFIRMED',
  'UNDER REVIEW',
  'ENDED',
];

const ALL_CATEGORIES: AirdropCategory[] = [
  'Active Airdrops',
  'Upcoming Airdrops',
  'Confirmed Airdrops',
  'Potential Airdrops',
  'Testnets',
  'Points Programs',
  'Retroactive Opportunities',
  'DeFi Campaigns',
  'NFT Rewards',
  'Layer 1 & Layer 2',
];

const ALL_COSTS: CostType[] = [
  'Free',
  'Gas / Bridge',
  'Deposit & Trading',
  'Hardware / Node',
];

export function HomePage({
  projects,
  updates,
  favorites,
  compareIds,
  adSense,
  showFavoritesOnly,
  onSetShowFavoritesOnly,
  onToggleFavorite,
  onToggleCompare,
  onClearCompare,
  onOpenProject,
  onNavigate,
}: HomePageProps) {
  const baseUrl = APP_CONFIG.siteUrl.replace(/\/$/, '');

  usePageMeta({
    title: 'Discover Verified Crypto Airdrops & Web3 Safety Guides',
    description:
      'Independent cryptocurrency airdrop directory and wallet safety guide covering active campaigns, testnets, points programs, and official verification sources.',
    canonicalPath: '/',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: APP_CONFIG.appName,
        url: `${baseUrl}/`,
        description:
          'Independent cryptocurrency airdrop discovery and Web3 security research platform.',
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

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChain, setSelectedChain] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCost, setSelectedCost] = useState<string>('All');
  const [selectedRewardStatus, setSelectedRewardStatus] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('most-popular');

  const activeProjects = useMemo(
    () => projects.filter((p) => !p.archived),
    [projects]
  );

  const blockchains = useMemo(
    () => ['All', ...Array.from(new Set(activeProjects.map((p) => p.blockchain)))],
    [activeProjects]
  );

  const hasActiveFilter = Boolean(
    searchQuery.trim() ||
      selectedChain !== 'All' ||
      selectedStatus !== 'All' ||
      selectedCategory !== 'All' ||
      selectedCost !== 'All' ||
      selectedRewardStatus !== 'All' ||
      showFavoritesOnly
  );

  const featuredProjects = useMemo(
    () => activeProjects.filter((p) => p.featured && p.status !== 'ENDED').slice(0, 3),
    [activeProjects]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activeProjects.filter((p) => {
      if (showFavoritesOnly && !favorites.includes(p.id)) return false;
      if (selectedChain !== 'All' && p.blockchain !== selectedChain) return false;
      if (selectedStatus !== 'All' && p.status !== selectedStatus) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedCost !== 'All' && p.costType !== (selectedCost as CostType)) return false;
      if (
        selectedRewardStatus !== 'All' &&
        p.rewardConfirmation !== (selectedRewardStatus as RewardConfirmationStatus)
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.slug} ${p.tokenSymbol} ${p.blockchain} ${p.category} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'most-popular') return b.popularityScore - a.popularityScore;
      if (sortBy === 'most-recent') return b.publishedAt.localeCompare(a.publishedAt);
      if (sortBy === 'recently-updated') return b.lastVerified.localeCompare(a.lastVerified);
      if (sortBy === 'ending-soon') {
        const aEnd =
          a.endDate === 'Not publicly confirmed' || a.endDate === 'Not announced'
            ? '9999-12-31'
            : a.endDate;
        const bEnd =
          b.endDate === 'Not publicly confirmed' || b.endDate === 'Not announced'
            ? '9999-12-31'
            : b.endDate;
        return aEnd.localeCompare(bEnd);
      }
      return 0;
    });
  }, [
    activeProjects,
    searchQuery,
    selectedChain,
    selectedStatus,
    selectedCategory,
    selectedCost,
    selectedRewardStatus,
    sortBy,
    showFavoritesOnly,
    favorites,
  ]);

  const compareProjects = useMemo(
    () => activeProjects.filter((p) => compareIds.includes(p.id)),
    [activeProjects, compareIds]
  );

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedChain('All');
    setSelectedStatus('All');
    setSelectedCategory('All');
    setSelectedCost('All');
    setSelectedRewardStatus('All');
    onSetShowFavoritesOnly(false);
  };

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('explorer');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const marqueeItems = [
    'ETHEREUM L1/L2',
    'SOLANA ECOSYSTEM',
    'BASE ONCHAIN',
    'ARBITRUM ORBIT',
    'CANTON NETWORK',
    'APTOS & HYPERLIQUID',
    'POINTS PROGRAMS',
    'TESTNETS & SAFETY GUIDES',
  ];

  return (
    <main className="relative overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative mx-auto flex min-h-[560px] max-w-[1280px] items-center px-5 pb-14 pt-12 sm:px-8 lg:px-12">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(46% 62% at 84% 52%, rgba(211, 243, 114, 0.13) 0%, rgba(211, 243, 114, 0) 72%)',
          }}
        />

        <div className="pointer-events-none absolute -right-40 top-2 -z-10 opacity-75 md:-right-24 lg:right-0">
          <DottedGlobe size={640} />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(11,12,11,0) 55%, #0b0c0b 94%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[680px]">
          <span className="t-eyebrow-lime mb-4 inline-block">
            MULTI-CHAIN AIRDROP DISCOVERY &amp; TRACKING
          </span>

          <h1 className="font-display text-[42px] font-medium leading-[1.04] tracking-tight text-white sm:text-[60px] lg:text-[74px]">
            Discover the Best
            <br />
            <span className="text-[#d3f372]">Crypto Airdrops.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#cecece] sm:text-lg">
            Explore verified token opportunities, active campaigns, testnets, and plain-English
            wallet safety guides — all in one place.
          </p>

          {/* Global Search Bar */}
          <form
            onSubmit={handleHeroSearchSubmit}
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            role="search"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
              <input
                type="search"
                aria-label="Search crypto airdrops by project, blockchain, or category"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 24 listings by project, ticker, chain, or category..."
                className="w-full rounded-full border border-white/20 bg-[#141414] py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#9a9a9a] focus:border-[#d3f372] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d3f372] px-6 py-3.5 text-sm font-semibold text-[#09090a] transition hover:bg-[#e1f99a]"
            >
              <span>Search</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#9a9a9a]">
            <AppLink
              href="/safety-guide"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#d3f372]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#d3f372]" />
              <span>Read Airdrop Safety Guide →</span>
            </AppLink>
            <span>•</span>
            <span className="font-mono text-[11px]">
              INDEPENDENTLY VERIFIED • TRANSPARENT STATUSES
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pb-8 sm:px-8 lg:px-12">
        <AdSlot placementId="home-top-discreet" adSense={adSense} />
      </div>

      {/* 2. MARQUEE BAR */}
      <div className="border-y border-white/10 bg-[#0b0c0b] py-4">
        <div className="mx-auto flex max-w-[1280px] items-center gap-6 px-5 sm:px-8 lg:px-12">
          <span className="t-eyebrow shrink-0">ECOSYSTEMS</span>
          <div className="t-mq-mask flex-1 overflow-hidden">
            <div className="animate-t-mq gap-10">
              {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="whitespace-nowrap font-mono text-xs font-medium tracking-widest text-[#9a9a9a]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. FEATURED HIGHLIGHTS (Hidden when searching/filtering so search is global & unambiguous) */}
      {!hasActiveFilter && featuredProjects.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="t-eyebrow-lime">EDITORIAL HIGHLIGHTS</span>
              <h2 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
                Featured <span className="text-[#d3f372]">campaigns.</span>
              </h2>
            </div>
            <span className="font-mono text-xs text-[#9a9a9a]">
              Curated &amp; verified multi-chain listings
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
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
      )}

      {/* Compare Bar */}
      <CompareBar
        projects={compareProjects}
        onRemove={onToggleCompare}
        onClear={onClearCompare}
        onOpenProject={onOpenProject}
      />

      {/* 4. GLOBAL DIRECTORY & FILTERS (Single unified catalogue — eliminates homepage repetition) */}
      <section
        id="explorer"
        className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-14 sm:px-8 lg:px-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="t-eyebrow">COMPLETE DIRECTORY</span>
            <h2 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Explore all <span className="text-[#d3f372]">airdrops &amp; testnets.</span>
            </h2>
            <p className="mt-1.5 font-mono text-xs text-[#9a9a9a]">
              Showing <strong className="text-white">{filteredProjects.length}</strong> of{' '}
              {activeProjects.length} verified listings
              {searchQuery.trim() && (
                <>
                  {' '}
                  for <span className="text-[#d3f372]">&ldquo;{searchQuery.trim()}&rdquo;</span>
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSetShowFavoritesOnly(!showFavoritesOnly)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${
                showFavoritesOnly
                  ? 'border-[#d3f372] bg-[#d3f372]/15 text-[#d3f372]'
                  : 'border-white/20 text-[#cecece] hover:border-white/45'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Saved Only ({favorites.length})</span>
            </button>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-2 text-xs text-white hover:border-[#d3f372]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset All</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="t-card mt-6 grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-6">
          <div>
            <label htmlFor="filter-chain" className="t-eyebrow mb-1.5 block">
              Blockchain
            </label>
            <select
              id="filter-chain"
              value={selectedChain}
              onChange={(e) => setSelectedChain(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            >
              {blockchains.map((chain) => (
                <option key={chain} value={chain}>
                  {chain}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-status" className="t-eyebrow mb-1.5 block">
              Status
            </label>
            <select
              id="filter-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              {ALL_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-category" className="t-eyebrow mb-1.5 block">
              Category
            </label>
            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            >
              <option value="All">All Categories</option>
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-cost" className="t-eyebrow mb-1.5 block">
              Cost
            </label>
            <select
              id="filter-cost"
              value={selectedCost}
              onChange={(e) => setSelectedCost(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            >
              <option value="All">Any Cost</option>
              {ALL_COSTS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-reward" className="t-eyebrow mb-1.5 block">
              Confidence
            </label>
            <select
              id="filter-reward"
              value={selectedRewardStatus}
              onChange={(e) => setSelectedRewardStatus(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            >
              <option value="All">All</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Points Only">Points Only</option>
              <option value="Unconfirmed">Unconfirmed</option>
              <option value="No Reward Announced">No Reward Announced</option>
              <option value="Speculative">Speculative</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-sort" className="t-eyebrow mb-1.5 block">
              Sort By
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            >
              <option value="most-popular">Most Popular</option>
              <option value="ending-soon">Ending Soon</option>
              <option value="recently-updated">Recently Verified</option>
              <option value="most-recent">Most Recent</option>
            </select>
          </div>
        </div>

        {/* Directory Results Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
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
        ) : (
          <div className="t-card mt-8 flex flex-col items-center justify-center rounded-2xl py-14 text-center">
            <Filter className="h-8 w-8 text-[#9a9a9a]" />
            <p className="mt-3 font-display text-lg text-white">
              No opportunities match your search or filters.
            </p>
            <p className="mt-1 text-xs text-[#9a9a9a]">
              Try clearing a filter or searching by chain name (e.g., Base, Solana, Canton).
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#09090a]"
            >
              Reset All Filters
            </button>
          </div>
        )}

        <AdSlot placementId="home-after-cards" adSense={adSense} className="mt-10" />
      </section>

      {/* 5. EDITORIAL GUIDES LIBRARY (Original content, zero project repetition) */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="t-eyebrow-lime">LEARN &amp; STAY SAFE</span>
            <h2 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
              Original Airdrop &amp; Wallet Safety Guides
            </h2>
          </div>
          <AppLink
            href="/guides"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d3f372] hover:underline"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>View All Guides →</span>
          </AppLink>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EDITORIAL_GUIDES.slice(0, 3).map((guide) => (
            <article key={guide.slug} className="t-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <span className="font-mono text-[10px] text-[#d3f372]">{guide.readTime}</span>
                <h3 className="mt-2 font-display text-lg font-medium text-white">
                  <AppLink
                    href={guide.path}
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    {guide.shortTitle}
                  </AppLink>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9a9a9a]">{guide.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10">
                <AppLink
                  href={guide.path}
                  onNavigate={onNavigate}
                  className="text-xs font-medium text-white hover:text-[#d3f372]"
                >
                  Read guide →
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. LATEST UPDATES */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <div>
            <span className="t-eyebrow-lime">LATEST UPDATES</span>
            <h2 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
              Announcements &amp; Deadline Alerts
            </h2>
          </div>
          <Bell className="h-5 w-5 text-[#d3f372]" />
        </div>

        <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#0f100f]">
          {updates.map((upd) => (
            <div
              key={upd.id}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#d3f372]/35 px-2.5 py-0.5 font-mono text-[10px] text-[#d3f372]">
                    {upd.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[#9a9a9a]">{upd.date}</span>
                </div>
                <h3 className="mt-1.5 font-display text-base font-medium text-white">
                  {upd.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#cecece]">{upd.summary}</p>
              </div>

              {upd.projectSlug && (
                <AppLink
                  href={`/airdrop/${upd.projectSlug}`}
                  onNavigate={onNavigate}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition hover:border-[#d3f372] hover:text-[#d3f372]"
                >
                  <span>View Project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </AppLink>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
