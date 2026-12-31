import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Filter, Search, X } from 'lucide-react';
import type {
  AdSenseSettings,
  AirdropCategory,
  AirdropProject,
  CampaignStatus,
  CostType,
  RewardConfirmationStatus,
  SortOption,
} from '../types';
import { usePageMeta } from '../utils/seo';
import { AdSlot } from '../components/AdSlot';
import { CompareBar } from '../components/CompareModal';
import { ProjectCard } from '../components/ProjectCard';

interface AirdropsPageProps {
  projects: AirdropProject[];
  favorites: string[];
  compareIds: string[];
  adSense: AdSenseSettings;
  showFavoritesOnly: boolean;
  onSetShowFavoritesOnly: (val: boolean) => void;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  onOpenProject: (slug: string) => void;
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

export function AirdropsPage({
  projects,
  favorites,
  compareIds,
  adSense,
  showFavoritesOnly,
  onSetShowFavoritesOnly,
  onToggleFavorite,
  onToggleCompare,
  onClearCompare,
  onOpenProject,
}: AirdropsPageProps) {
  usePageMeta({
    title: 'Crypto Airdrops, Testnets & Points Directory',
    description:
      'Filter 24 verified crypto airdrops, testnets, points programs, and retroactive opportunities by chain, status, cost, and reward confirmation.',
    canonicalPath: '/airdrops',
  });

  const initialParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const [searchQuery, setSearchQuery] = useState(() => initialParams.get('q') || '');
  const [selectedChain, setSelectedChain] = useState<string>(() => initialParams.get('chain') || 'All');
  const [selectedStatus, setSelectedStatus] = useState<string>(() => initialParams.get('status') || 'All');
  const [selectedCategory, setSelectedCategory] = useState<string>(() => initialParams.get('category') || 'All');
  const [selectedCost, setSelectedCost] = useState<string>(() => initialParams.get('cost') || 'All');
  const [selectedRewardStatus, setSelectedRewardStatus] = useState<string>(() => initialParams.get('reward') || 'All');
  const [sortBy, setSortBy] = useState<SortOption>(
    () => (initialParams.get('sort') as SortOption) || 'most-popular'
  );

  // Sync airdrop filter state to URL query parameters so links are shareable & Back restores filters
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedChain !== 'All') params.set('chain', selectedChain);
    if (selectedStatus !== 'All') params.set('status', selectedStatus);
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    if (selectedCost !== 'All') params.set('cost', selectedCost);
    if (selectedRewardStatus !== 'All') params.set('reward', selectedRewardStatus);
    if (sortBy !== 'most-popular') params.set('sort', sortBy);
    const qs = params.toString();
    const nextUrl = qs ? `/airdrops?${qs}` : '/airdrops';
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState({}, '', nextUrl);
    }
  }, [
    searchQuery,
    selectedChain,
    selectedStatus,
    selectedCategory,
    selectedCost,
    selectedRewardStatus,
    sortBy,
  ]);

  const activeProjects = useMemo(() => projects.filter((p) => !p.archived), [projects]);

  const blockchains = useMemo(() => {
    const known = [
      'Ethereum',
      'Base',
      'Solana',
      'Arbitrum',
      'Optimism',
      'Polygon',
      'Aptos',
      'Sui',
      'Canton Network',
      'Hyperliquid',
      'Bitcoin',
      'ARC',
      'Monad',
      'Berachain',
      'MegaETH',
      'Abstract',
    ];
    const found = new Set<string>();
    for (const p of activeProjects) {
      let matched = false;
      for (const net of known) {
        if (p.blockchain.toLowerCase().includes(net.toLowerCase())) {
          found.add(net);
          matched = true;
        }
      }
      if (!matched && !p.blockchain.includes('(') && !p.blockchain.includes(',')) {
        found.add(p.blockchain.trim());
      }
    }
    return ['All', ...Array.from(found).sort()];
  }, [activeProjects]);

  const hasActiveFilter = Boolean(
    searchQuery.trim() ||
      selectedChain !== 'All' ||
      selectedStatus !== 'All' ||
      selectedCategory !== 'All' ||
      selectedCost !== 'All' ||
      selectedRewardStatus !== 'All' ||
      showFavoritesOnly
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activeProjects.filter((p) => {
      if (showFavoritesOnly && !favorites.includes(p.id)) return false;
      if (selectedChain !== 'All' && !p.blockchain.toLowerCase().includes(selectedChain.toLowerCase())) {
        return false;
      }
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
    setSortBy('most-popular');
    onSetShowFavoritesOnly(false);
    window.history.replaceState({}, '', '/airdrops');
  };

  const activeGridProjects = useMemo(
    () =>
      selectedStatus === 'ENDED'
        ? []
        : filteredProjects.filter((p) => p.status !== 'ENDED'),
    [filteredProjects, selectedStatus]
  );

  const endedGridProjects = useMemo(
    () => filteredProjects.filter((p) => p.status === 'ENDED'),
    [filteredProjects]
  );

  return (
    <main className="mx-auto max-w-[1280px] space-y-8 px-5 py-12 sm:px-8 lg:px-12 animate-fade-slide">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="t-eyebrow-lime">AIRDROP RESEARCH DIRECTORY</span>
          <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
            Crypto <span className="text-[#d3f372]">Airdrops, Testnets &amp; Points.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#cecece]">
            Every listing is checked against official project documentation (<strong>listing verified</strong>),
            but rewards are often unconfirmed or points-only—listing verification never guarantees a
            token allocation or profit.
          </p>
          <p className="mt-2 font-mono text-xs text-[#b0b5ae]">
            {hasActiveFilter ? (
              <>
                Showing <strong className="text-white">{filteredProjects.length}</strong> matching
                listing{filteredProjects.length === 1 ? '' : 's'}
                {selectedStatus !== 'ENDED' && activeGridProjects.length !== filteredProjects.length
                  ? ` (${activeGridProjects.length} active/upcoming)`
                  : ''}
              </>
            ) : (
              <>
                Showing <strong className="text-white">{activeGridProjects.length}</strong>{' '}
                active/upcoming listings · {activeProjects.filter((p) => p.status === 'ENDED').length}{' '}
                ended archived below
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
            <span>Saved ({favorites.length})</span>
          </button>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-2 text-xs text-white hover:border-[#d3f372]"
            >
              <X className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </header>

      <CompareBar
        projects={compareProjects}
        onRemove={onToggleCompare}
        onClear={onClearCompare}
        onOpenProject={onOpenProject}
      />

      {/* Search & Filters */}
      <div className="t-card space-y-4 rounded-2xl p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by project name, ticker, blockchain, or category..."
            className="w-full rounded-full border border-white/15 bg-[#141414] py-2.5 pl-11 pr-4 text-sm text-white placeholder-[#9a9a9a] focus:border-[#d3f372] focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div>
            <label htmlFor="ad-chain" className="t-eyebrow mb-1 block">Blockchain</label>
            <select
              id="ad-chain"
              value={selectedChain}
              onChange={(e) => setSelectedChain(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
            >
              {blockchains.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ad-status" className="t-eyebrow mb-1 block">Status</label>
            <select
              id="ad-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
            >
              <option value="All">All Statuses</option>
              {ALL_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ad-cat" className="t-eyebrow mb-1 block">Category</label>
            <select
              id="ad-cat"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
            >
              <option value="All">All Categories</option>
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ad-cost" className="t-eyebrow mb-1 block">Cost</label>
            <select
              id="ad-cost"
              value={selectedCost}
              onChange={(e) => setSelectedCost(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
            >
              <option value="All">Any Cost</option>
              {ALL_COSTS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ad-conf" className="t-eyebrow mb-1 block">Confidence</label>
            <select
              id="ad-conf"
              value={selectedRewardStatus}
              onChange={(e) => setSelectedRewardStatus(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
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
            <label htmlFor="ad-sort" className="t-eyebrow mb-1 block">Sort By</label>
            <select
              id="ad-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
            >
              <option value="most-popular">Most Popular</option>
              <option value="ending-soon">Ending Soon</option>
              <option value="recently-updated">Recently Verified</option>
              <option value="most-recent">Most Recent</option>
            </select>
          </div>
        </div>
      </div>

      {activeGridProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeGridProjects.map((project) => (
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
      ) : endedGridProjects.length === 0 ? (
        <div className="t-card flex flex-col items-center justify-center rounded-2xl py-14 text-center">
          <Filter className="h-8 w-8 text-[#9a9a9a]" />
          <p className="mt-3 font-display text-lg text-white">No listings match your filters.</p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#09090a]"
          >
            Reset All Filters
          </button>
        </div>
      ) : null}

      {endedGridProjects.length > 0 && (
        <section className="space-y-5 border-t border-white/10 pt-10">
          <div>
            <span className="t-eyebrow">ARCHIVE</span>
            <h2 className="mt-1 font-display text-2xl font-medium text-white">
              Ended / Archived Campaigns ({endedGridProjects.length})
            </h2>
            <p className="mt-1 text-xs text-[#9a9a9a]">
              Participation for these campaigns has closed. Do not connect wallets expecting past
              rewards.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 opacity-85">
            {endedGridProjects.map((project) => (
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

      <AdSlot placementId="home-after-cards" adSense={adSense} />
    </main>
  );
}
