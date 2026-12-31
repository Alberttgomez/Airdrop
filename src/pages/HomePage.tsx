import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Bookmark,
  Filter,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  AdSenseSettings,
  AirdropCategory,
  AirdropProject,
  CampaignStatus,
  PlatformUpdate,
  RewardConfirmationStatus,
  SortOption,
} from '../types';
import { usePageMeta } from '../utils/seo';
import { AdSlot } from '../components/AdSlot';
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
  usePageMeta({
    title: 'Discover the Best Crypto Airdrops',
    description:
      'Explore upcoming token opportunities, active campaigns, testnets, points programs, and Web3 rewards across Ethereum, Solana, Base, Arbitrum, and Sui.',
    canonicalPath: '/',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'NovaDrop',
      description: 'Cryptocurrency airdrop discovery and Web3 security research platform.',
    },
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChain, setSelectedChain] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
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

  const featuredProjects = useMemo(
    () => activeProjects.filter((p) => p.featured).slice(0, 3),
    [activeProjects]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activeProjects.filter((p) => {
      if (showFavoritesOnly && !favorites.includes(p.id)) return false;
      if (selectedChain !== 'All' && p.blockchain !== selectedChain) return false;
      if (selectedStatus !== 'All' && p.status !== selectedStatus) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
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
      if (sortBy === 'recently-updated') return b.lastUpdated.localeCompare(a.lastUpdated);
      if (sortBy === 'ending-soon') {
        const aEnd = a.endDate === 'Not announced' ? '9999-12-31' : a.endDate;
        const bEnd = b.endDate === 'Not announced' ? '9999-12-31' : b.endDate;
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
    selectedRewardStatus,
    sortBy,
    showFavoritesOnly,
    favorites,
  ]);

  const compareProjects = useMemo(
    () => activeProjects.filter((p) => compareIds.includes(p.id)),
    [activeProjects, compareIds]
  );

  const activeCampaigns = useMemo(
    () => activeProjects.filter((p) => p.status === 'ACTIVE' || p.status === 'CONFIRMED'),
    [activeProjects]
  );

  const upcomingCampaigns = useMemo(
    () => activeProjects.filter((p) => p.status === 'UPCOMING' || p.status === 'UNDER REVIEW'),
    [activeProjects]
  );

  const potentialCampaigns = useMemo(
    () => activeProjects.filter((p) => p.status === 'POTENTIAL' || p.status === 'UNCONFIRMED'),
    [activeProjects]
  );

  const testnetAndPoints = useMemo(
    () =>
      activeProjects.filter(
        (p) => p.category === 'Testnets' || p.category === 'Points Programs'
      ),
    [activeProjects]
  );

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedChain('All');
    setSelectedStatus('All');
    setSelectedCategory('All');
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
    'MONAD TESTNET',
    'SUI NETWORK',
    'POINTS PROGRAMS',
    'RETROACTIVE REWARDS',
  ];

  return (
    <main className="relative overflow-hidden">
      {/* 1. HERO SECTION (Preserving Teneo Layout & DottedGlobe) */}
      <section className="relative mx-auto flex min-h-[600px] max-w-[1280px] items-center px-5 pb-16 pt-12 sm:px-8 lg:px-12">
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
            Explore upcoming token opportunities, active campaigns, testnets and Web3 rewards — all
            in one place.
          </p>

          {/* Functional Hero Search Bar */}
          <form onSubmit={handleHeroSearchSubmit} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project, blockchain, or category..."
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
            <button
              type="button"
              onClick={() => onNavigate('/safety-guide')}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#d3f372]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#d3f372]" />
              <span>Read Airdrop Safety Guide →</span>
            </button>
            <span>•</span>
            <span className="font-mono text-[11px]">
              SAMPLE &amp; VERIFIED LISTINGS • TRANSPARENT STATUSES
            </span>
          </div>
        </div>
      </section>

      {/* Discreet AdSense Slot 1 */}
      <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 lg:px-12">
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

      {/* 3. FEATURED AIRDROPS */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="t-eyebrow-lime">FEATURED OPPORTUNITIES</span>
            <h2 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Highlighted <span className="text-[#d3f372]">campaigns.</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#9a9a9a]">
            Showing curated sample &amp; verified listings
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

      {/* Compare Bar */}
      <CompareBar
        projects={compareProjects}
        onRemove={onToggleCompare}
        onClear={onClearCompare}
        onOpenProject={onOpenProject}
      />

      {/* 4. FULL SEARCH, CATEGORIES & FILTERING EXPLORER */}
      <section
        id="explorer"
        className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="t-eyebrow">DIRECTORY &amp; FILTERS</span>
            <h2 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Explore all <span className="text-[#d3f372]">airdrops &amp; testnets.</span>
            </h2>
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
            {(searchQuery ||
              selectedChain !== 'All' ||
              selectedStatus !== 'All' ||
              selectedCategory !== 'All' ||
              selectedRewardStatus !== 'All' ||
              showFavoritesOnly) && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 text-xs text-[#9a9a9a] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="t-card mt-6 grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="t-eyebrow mb-1.5 block">Blockchain</label>
            <select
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
            <label className="t-eyebrow mb-1.5 block">Status</label>
            <select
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
            <label className="t-eyebrow mb-1.5 block">Category</label>
            <select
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
            <label className="t-eyebrow mb-1.5 block">Reward Confirmation</label>
            <select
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
            <label className="t-eyebrow mb-1.5 block">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white focus:border-[#d3f372] focus:outline-none"
            >
              <option value="most-popular">Most Popular</option>
              <option value="most-recent">Most Recent</option>
              <option value="ending-soon">Ending Soon</option>
              <option value="recently-updated">Recently Updated</option>
            </select>
          </div>
        </div>

        {/* Filtered Results Grid */}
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
              No opportunities match your filters.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#09090a]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* AdSense Slot 3: After Project Cards */}
        <AdSlot placementId="home-after-cards" adSense={adSense} className="mt-10" />
      </section>

      {/* 5. DEDICATED CATEGORY SECTIONS */}
      <section className="mx-auto max-w-[1280px] space-y-16 border-t border-white/10 px-5 py-16 sm:px-8 lg:px-12">
        {/* Active & Confirmed */}
        <div>
          <span className="t-eyebrow-lime">ACCEPTING PARTICIPANTS</span>
          <h2 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
            Active &amp; Confirmed Airdrops
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeCampaigns.slice(0, 3).map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                isFavorite={favorites.includes(p.id)}
                isCompared={compareIds.includes(p.id)}
                onToggleFavorite={onToggleFavorite}
                onToggleCompare={onToggleCompare}
                onOpenProject={onOpenProject}
              />
            ))}
          </div>
        </div>

        {/* AdSense Slot 2: Between Sections */}
        <AdSlot placementId="home-between-sections" adSense={adSense} />

        {/* Upcoming & Potential Split */}
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <span className="t-eyebrow">UPCOMING OPPORTUNITIES</span>
            <h2 className="mt-2 font-display text-2xl font-medium text-white">
              Upcoming &amp; Under Review
            </h2>
            <p className="mt-1 text-xs text-[#9a9a9a]">
              Confirmed upcoming dates are separated from unconfirmed community expectations.
            </p>
            <div className="mt-5 space-y-4">
              {upcomingCampaigns.map((p) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  isFavorite={favorites.includes(p.id)}
                  isCompared={compareIds.includes(p.id)}
                  onToggleFavorite={onToggleFavorite}
                  onToggleCompare={onToggleCompare}
                  onOpenProject={onOpenProject}
                />
              ))}
            </div>
          </div>

          <div>
            <span className="t-eyebrow text-amber-300">POTENTIAL AIRDROPS</span>
            <h2 className="mt-2 font-display text-2xl font-medium text-white">
              Potential &amp; Unconfirmed
            </h2>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-amber-300/90">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span>
                These projects have not confirmed a token or airdrop. Rewards are not guaranteed.
              </span>
            </div>
            <div className="mt-5 space-y-4">
              {potentialCampaigns.map((p) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  isFavorite={favorites.includes(p.id)}
                  isCompared={compareIds.includes(p.id)}
                  onToggleFavorite={onToggleFavorite}
                  onToggleCompare={onToggleCompare}
                  onOpenProject={onOpenProject}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Testnets & Points Programs */}
        <div>
          <span className="t-eyebrow">TESTNETS &amp; POINTS PROGRAMS</span>
          <h2 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
            Testnets, Points &amp; Ecosystem Activities
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {testnetAndPoints.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                isFavorite={favorites.includes(p.id)}
                isCompared={compareIds.includes(p.id)}
                onToggleFavorite={onToggleFavorite}
                onToggleCompare={onToggleCompare}
                onOpenProject={onOpenProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. LATEST UPDATES */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <div>
            <span className="t-eyebrow-lime">LATEST UPDATES</span>
            <h2 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
              Announcements &amp; Requirement Changes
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
                <button
                  type="button"
                  onClick={() => onOpenProject(upd.projectSlug!)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition hover:border-[#d3f372] hover:text-[#d3f372]"
                >
                  <span>View Project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
