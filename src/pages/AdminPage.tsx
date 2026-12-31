import { useEffect, useMemo, useState } from 'react';
import {
  Archive,
  BarChart3,
  CheckCircle2,
  DollarSign,
  Edit3,
  Globe,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import type {
  AdSenseSettings,
  AirdropCategory,
  AirdropProject,
  CampaignStatus,
  MarketOverviewData,
  NewsArticle,
  NewsletterEdition,
  PlatformUpdate,
  RewardConfirmationStatus,
} from '../types';
import { usePageMeta } from '../utils/seo';
import { StatusBadge } from '../components/StatusBadge';
import { AiEditorialAssistant } from '../components/AiEditorialAssistant';
import { NewsletterAdmin } from '../components/NewsletterAdmin';

interface AdminPageProps {
  projects: AirdropProject[];
  articles: NewsArticle[];
  newsletters: NewsletterEdition[];
  updates: PlatformUpdate[];
  marketData: MarketOverviewData | null;
  adSense: AdSenseSettings;
  onUpsertProject: (project: AirdropProject) => void;
  onDeleteProject: (id: string) => void;
  onUpsertArticle: (article: NewsArticle) => void;
  onDeleteArticle: (id: string) => void;
  onUpsertNewsletter: (edition: NewsletterEdition) => void;
  onDeleteNewsletter: (id: string) => void;
  onAddUpdate: (update: PlatformUpdate) => void;
  onDeleteUpdate: (id: string) => void;
  onUpdateAdSense: (settings: AdSenseSettings) => void;
  onResetSampleData: () => void;
}

interface AnalyticsSnapshot {
  totalVisitors?: number | null;
  uniqueVisitors?: number | null;
  totalPageViews?: number | null;
  activeVisitors?: number | null;
  sources?: { label: string; visits: number | null }[];
  popularPages?: { path: string; title: string; views: number | null }[];
  countries?: { country: string; visits: number | null }[];
}

const STATUS_OPTIONS: CampaignStatus[] = [
  'ACTIVE',
  'UPCOMING',
  'ENDED',
  'CONFIRMED',
  'UNCONFIRMED',
  'POTENTIAL',
  'UNDER REVIEW',
];

const CATEGORY_OPTIONS: AirdropCategory[] = [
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

const TRAFFIC_SOURCE_LABELS = [
  'Google Search',
  'Instagram',
  'TikTok',
  'YouTube',
  'X (Twitter)',
  'Direct',
  'Other Referrals',
];

function createEmptyProject(): AirdropProject {
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: `proj-${Date.now()}`,
    slug: '',
    name: '',
    logoUrl: 'https://api.dicebear.com/9.x/shapes/svg?seed=newproject&backgroundColor=0f100f',
    shortDescription: '',
    fullDescription: '',
    blockchain: 'Ethereum (L2)',
    category: 'Active Airdrops',
    status: 'UNDER REVIEW',
    rewardConfirmation: 'Unconfirmed',
    tokenSymbol: 'Not announced',
    rewardInfo: 'Unconfirmed — awaiting official announcement.',
    requirements: ['Self-custody wallet'],
    possibleCosts: 'Standard network gas fees',
    riskWarnings: ['Always verify official links before interacting.'],
    startDate: 'Not announced',
    endDate: 'Not announced',
    publishedAt: today,
    lastUpdated: today,
    lastVerified: today,
    popularityScore: 70,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Verify Official Website',
        description: 'Confirm the official domain before connecting any wallet.',
      },
    ],
    officialLinks: {
      website: 'https://example.com',
      twitter: '',
      discord: '',
      docs: '',
    },
  };
}

export function AdminPage({
  projects,
  articles,
  newsletters,
  updates,
  marketData,
  adSense,
  onUpsertProject,
  onDeleteProject,
  onUpsertArticle,
  onDeleteArticle,
  onUpsertNewsletter,
  onDeleteNewsletter,
  onAddUpdate,
  onDeleteUpdate,
  onUpdateAdSense,
  onResetSampleData,
}: AdminPageProps) {
  usePageMeta({
    title: 'Private Owner Dashboard',
    description: 'Private website owner administration and analytics overview.',
    canonicalPath: '/admin',
    noIndex: true,
  });

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sessionChecking, setSessionChecking] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<
    'overview' | 'editorial' | 'news' | 'listings' | 'newsletter' | 'updates' | 'adsense'
  >('overview');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/session', { credentials: 'include' })
      .then((res) => {
        if (!cancelled) setIsAuthenticated(res.ok);
      })
      .catch(() => {
        if (!cancelled) setIsAuthenticated(false);
      })
      .finally(() => {
        if (!cancelled) setSessionChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  const [dateRange, setDateRange] = useState<'today' | '7d' | '30d'>('7d');
  const [analyticsData, setAnalyticsData] = useState<AnalyticsSnapshot | null>(null);
  const analyticsLoading = false;

  // Project editor state
  const [editing, setEditing] = useState<AirdropProject | null>(null);
  const [requirementsText, setRequirementsText] = useState('');
  const [stepsText, setStepsText] = useState('');
  const [saveNotice, setSaveNotice] = useState('');

  // Update form state
  const [updTitle, setUpdTitle] = useState('');
  const [updSummary, setUpdSummary] = useState('');
  const [updTag, setUpdTag] = useState<PlatformUpdate['tag']>('New Listing');
  const [updProjectSlug, setUpdProjectSlug] = useState('');

  // Fetch real analytics only when a backend analytics endpoint is configured
  useEffect(() => {
    if (!isAuthenticated || !APP_CONFIG.analyticsEndpoint) {
      return;
    }
    let cancelled = false;
    fetch(`${APP_CONFIG.analyticsEndpoint}?range=${dateRange}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AnalyticsSnapshot | null) => {
        if (!cancelled) setAnalyticsData(data);
      })
      .catch(() => {
        if (!cancelled) setAnalyticsData(null);
      });
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, dateRange]);

  const contentStats = useMemo(() => {
    const published = projects.filter((p) => !p.archived);
    return {
      total: published.length,
      active: published.filter((p) => p.status === 'ACTIVE' || p.status === 'CONFIRMED').length,
      upcoming: published.filter((p) => p.status === 'UPCOMING').length,
      potential: published.filter(
        (p) => p.status === 'POTENTIAL' || p.status === 'UNCONFIRMED'
      ).length,
      ended: published.filter((p) => p.status === 'ENDED').length,
      articles: 2, // How Airdrops Work + Airdrop Safety Guide
      recent: [...published].sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated)).slice(0, 5),
    };
  }, [projects]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || 'Invalid administrator email or password.');
        return;
      }
      setIsAuthenticated(true);
      setPassword('');
    } catch {
      setAuthError('Private admin API is unreachable. Ensure `npm run api` is running.');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // Ignore network errors on logout
    }
    setIsAuthenticated(false);
    setPassword('');
  };

  const startEdit = (proj: AirdropProject) => {
    setEditing({ ...proj });
    setRequirementsText(proj.requirements.join('\n'));
    setStepsText(proj.steps.map((s) => `${s.title} :: ${s.description}`).join('\n'));
    setSaveNotice('');
  };

  const startNew = () => {
    startEdit(createEmptyProject());
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditing({ ...editing, logoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    const slug =
      editing.slug.trim() ||
      editing.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const parsedSteps = stepsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const [title, ...rest] = line.split('::');
        return {
          stepNumber: idx + 1,
          title: (title || `Step ${idx + 1}`).trim(),
          description: rest.join('::').trim() || title.trim(),
        };
      });

    const parsedRequirements = requirementsText
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);

    onUpsertProject({
      ...editing,
      slug,
      lastUpdated: today,
      lastVerified: today,
      requirements: parsedRequirements.length ? parsedRequirements : ['Self-custody wallet'],
      steps: parsedSteps.length ? parsedSteps : editing.steps,
    });
    setEditing(null);
    setSaveNotice('Listing saved.');
  };

  const handlePublishUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updTitle.trim() || !updSummary.trim()) return;
    const linked = projects.find((p) => p.slug === updProjectSlug);
    onAddUpdate({
      id: `upd-${Date.now()}`,
      title: updTitle.trim(),
      summary: updSummary.trim(),
      tag: updTag,
      projectSlug: linked?.slug,
      projectName: linked?.name,
      date: new Date().toISOString().slice(0, 10),
    });
    setUpdTitle('');
    setUpdSummary('');
    setUpdProjectSlug('');
  };

  if (sessionChecking) {
    return (
      <main className="mx-auto max-w-md px-5 py-20 text-center text-xs text-[#9a9a9a]">
        Verifying session...
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="mx-auto max-w-md px-5 py-20 animate-fade-slide">
        <div className="t-card-lime rounded-2xl p-7">
          <div className="flex items-center gap-2 text-[#d3f372]">
            <Lock className="h-5 w-5" />
            <span className="t-eyebrow-lime">PRIVATE ACCESS</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-medium text-white">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-xs text-[#9a9a9a]">
            Restricted to the website owner. Enter your administrator email and password.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="t-eyebrow mb-1.5 block">Administrator Email</label>
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@domain.com"
                className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
              />
            </div>
            <div>
              <label className="t-eyebrow mb-1.5 block">Password</label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
              />
            </div>
            {authError && <p className="text-xs text-rose-400">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-[#d3f372] py-3 text-sm font-semibold text-[#09090a] hover:bg-[#e1f99a]"
            >
              Sign In
            </button>
          </form>
        </div>
      </main>
    );
  }

  const ga4Connected = Boolean(APP_CONFIG.ga4MeasurementId);
  const analyticsApiConnected = Boolean(APP_CONFIG.analyticsEndpoint && analyticsData);
  const adSenseConnected = Boolean(adSense.clientId.trim());
  const enabledAdSlots = adSense.placements.filter((p) => p.enabled).length;

  return (
    <main className="mx-auto max-w-[1280px] space-y-8 px-5 py-10 sm:px-8 lg:px-12 animate-fade-slide">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="t-eyebrow-lime">PRIVATE OWNER CONSOLE</span>
          <h1 className="mt-1 font-display text-3xl font-medium text-white">
            Website Overview &amp; Management
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onResetSampleData}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs text-[#cecece] hover:border-white/50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Sample Data</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs text-white hover:border-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'overview', label: 'Overview' },
            { id: 'editorial', label: 'AI Editorial' },
            { id: 'news', label: `News (${articles.length})` },
            { id: 'listings', label: `Airdrops (${projects.length})` },
            { id: 'newsletter', label: `Newsletter (${newsletters.length})` },
            { id: 'updates', label: `Alerts (${updates.length})` },
            { id: 'adsense', label: 'AdSense' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
              activeTab === tab.id
                ? 'bg-[#d3f372] text-[#09090a]'
                : 'border border-white/15 bg-[#0f100f] text-[#cecece] hover:border-white/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {saveNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-[#d3f372]/40 bg-[#141414] px-4 py-3 text-xs text-[#d3f372]">
          <CheckCircle2 className="h-4 w-4" />
          <span>{saveNotice}</span>
        </div>
      )}

      {/* TAB 0: OVERVIEW & ANALYTICS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Date Range + GA4 Connection Status */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#9a9a9a]">
              <BarChart3 className="h-4 w-4 text-[#d3f372]" />
              <span>
                GA4 Tracking:{' '}
                <strong className={ga4Connected ? 'text-[#d3f372]' : 'text-amber-300'}>
                  {ga4Connected
                    ? `Configured (${APP_CONFIG.ga4MeasurementId})`
                    : 'Not connected (set VITE_GA4_MEASUREMENT_ID)'}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0f100f] p-1">
              {(
                [
                  { id: 'today', label: 'Today' },
                  { id: '7d', label: 'Last 7 Days' },
                  { id: '30d', label: 'Last 30 Days' },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setDateRange(r.id)}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                    dateRange === r.id
                      ? 'bg-white text-[#09090a]'
                      : 'text-[#9a9a9a] hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Website Traffic Cards (Never fabricated) */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Total Visitors',
                value: analyticsApiConnected
                  ? analyticsData?.totalVisitors?.toLocaleString() ?? 'No data'
                  : 'Analytics not connected',
                icon: Users,
              },
              {
                label: 'Unique Visitors',
                value: analyticsApiConnected
                  ? analyticsData?.uniqueVisitors?.toLocaleString() ?? 'No data'
                  : 'Analytics not connected',
                icon: Users,
              },
              {
                label: 'Total Page Views',
                value: analyticsApiConnected
                  ? analyticsData?.totalPageViews?.toLocaleString() ?? 'No data'
                  : 'Analytics not connected',
                icon: TrendingUp,
              },
              {
                label: 'Active Now',
                value: analyticsApiConnected
                  ? analyticsData?.activeVisitors?.toLocaleString() ?? 'No data'
                  : 'Analytics not connected',
                icon: Globe,
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="t-card rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="t-eyebrow">{stat.label}</span>
                    <Icon className="h-4 w-4 text-[#d3f372]" />
                  </div>
                  <div className="mt-3 font-display text-xl font-medium text-white">
                    {analyticsLoading ? 'Loading...' : stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-[#9a9a9a]">
                    Range: {dateRange === 'today' ? 'Today' : dateRange === '7d' ? '7 Days' : '30 Days'}
                  </div>
                </div>
              );
            })}
          </section>

          {/* Content & Website Performance (Live from Platform Store) */}
          <section className="t-card-lime rounded-2xl p-6">
            <span className="t-eyebrow-lime">LIVE CONTENT PERFORMANCE</span>
            <h2 className="mt-1 font-display text-xl font-medium text-white">
              Published Listings &amp; Guides
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: 'Published News', val: articles.filter((a) => a.status === 'published').length },
                { label: 'Draft News', val: articles.filter((a) => a.status === 'draft').length },
                { label: 'Total Airdrops', val: contentStats.total },
                { label: 'Active Airdrops', val: contentStats.active },
                { label: 'Ended Airdrops', val: contentStats.ended },
                { label: 'Newsletters', val: newsletters.length },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-[#141414] p-4"
                >
                  <div className="text-[11px] text-[#9a9a9a]">{item.label}</div>
                  <div className="mt-1 font-display text-2xl font-medium text-white">
                    {item.val}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Traffic Sources + Popular Pages + Countries */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Traffic Sources */}
            <section className="t-card rounded-2xl p-6">
              <span className="t-eyebrow">TRAFFIC SOURCES</span>
              <h2 className="mt-1 font-display text-lg font-medium text-white">
                Acquisition Channels
              </h2>
              <div className="mt-4 space-y-2.5">
                {TRAFFIC_SOURCE_LABELS.map((source) => {
                  const match = analyticsData?.sources?.find((s) => s.label === source);
                  return (
                    <div
                      key={source}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-xs"
                    >
                      <span className="text-[#cecece]">{source}</span>
                      <span className="font-mono text-[#9a9a9a]">
                        {match?.visits != null ? match.visits.toLocaleString() : 'No data yet'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Popular Pages */}
            <section className="t-card rounded-2xl p-6">
              <span className="t-eyebrow">POPULAR PAGES</span>
              <h2 className="mt-1 font-display text-lg font-medium text-white">
                Top Pages &amp; Listings
              </h2>
              {analyticsApiConnected && analyticsData?.popularPages?.length ? (
                <div className="mt-4 space-y-2.5">
                  {analyticsData.popularPages.map((pg) => (
                    <div
                      key={pg.path}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-xs"
                    >
                      <span className="truncate text-[#cecece]">{pg.title || pg.path}</span>
                      <span className="font-mono text-[#d3f372]">
                        {pg.views?.toLocaleString() ?? 0}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-white/15 bg-[#141414] p-6 text-center text-xs text-[#9a9a9a]">
                  No data available yet. Configure <code className="text-white">VITE_ANALYTICS_ENDPOINT</code>{' '}
                  to stream GA4 Data API page views securely from your backend.
                </div>
              )}
            </section>

            {/* Geographic Distribution */}
            <section className="t-card rounded-2xl p-6">
              <span className="t-eyebrow">GEOGRAPHY</span>
              <h2 className="mt-1 font-display text-lg font-medium text-white">
                Top Countries
              </h2>
              {analyticsApiConnected && analyticsData?.countries?.length ? (
                <div className="mt-4 space-y-2.5">
                  {analyticsData.countries.map((c) => (
                    <div
                      key={c.country}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-xs"
                    >
                      <span className="text-[#cecece]">{c.country}</span>
                      <span className="font-mono text-[#93c4ce]">
                        {c.visits?.toLocaleString() ?? 0}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-white/15 bg-[#141414] p-6 text-center text-xs text-[#9a9a9a]">
                  Analytics not connected. Country distribution will appear once GA4 Data API is
                  linked.
                </div>
              )}
            </section>
          </div>

          {/* Advertising Overview + Recently Updated Campaigns */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="t-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="t-eyebrow">ADVERTISING OVERVIEW</span>
                  <h2 className="mt-1 font-display text-lg font-medium text-white">
                    Google AdSense
                  </h2>
                </div>
                <DollarSign className="h-5 w-5 text-[#d3f372]" />
              </div>

              {adSenseConnected ? (
                <div className="mt-4 space-y-3 text-xs text-[#cecece]">
                  <p>
                    Publisher ID configured:{' '}
                    <span className="font-mono text-[#d3f372]">{adSense.clientId}</span>
                  </p>
                  <p>Active reserved placements: {enabledAdSlots} of {adSense.placements.length}</p>
                  <p className="text-[#9a9a9a]">
                    Estimated earnings, impressions, clicks, and Page RPM are available in your
                    Google AdSense console (or via a connected AdSense Management API endpoint).
                  </p>
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-white/15 bg-[#141414] p-5 text-xs text-[#9a9a9a]">
                  Google AdSense is not connected yet. Advertising statistics (estimated earnings,
                  impressions, clicks, and Page RPM) will become available after integration.
                </div>
              )}
            </section>

            <section className="t-card rounded-2xl p-6">
              <span className="t-eyebrow">RECENT ACTIVITY</span>
              <h2 className="mt-1 font-display text-lg font-medium text-white">
                Recently Updated Campaigns
              </h2>
              <div className="mt-4 divide-y divide-white/10">
                {contentStats.recent.map((p) => (
                  <div key={p.id} className="flex items-center justify-between py-2.5 text-xs">
                    <span className="font-medium text-white">{p.name}</span>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={p.status} />
                      <span className="font-mono text-[11px] text-[#9a9a9a]">{p.lastUpdated}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* TAB: AI EDITORIAL ASSISTANT */}
      {activeTab === 'editorial' && (
        <AiEditorialAssistant
          onPublishProject={(project) => {
            onUpsertProject(project);
            setSaveNotice(`Published airdrop "${project.name}" to the public directory.`);
          }}
          onPublishArticle={(article) => {
            onUpsertArticle(article);
            setSaveNotice(`Published article "${article.headline}" to Crypto News.`);
          }}
        />
      )}

      {/* TAB: NEWS MANAGEMENT */}
      {activeTab === 'news' && (
        <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#0f100f]">
          {articles.map((art) => (
            <div
              key={art.id}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                  <span className="text-[#d3f372]">{art.category}</span>
                  <span className="text-[#9a9a9a]">• {art.status.toUpperCase()}</span>
                  <span className="text-[#9a9a9a]">• {art.publishedAt}</span>
                </div>
                <div className="mt-1 font-display text-base font-medium text-white">
                  {art.headline}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onUpsertArticle({
                      ...art,
                      status: art.status === 'published' ? 'draft' : 'published',
                    })
                  }
                  className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-white hover:border-[#d3f372]"
                >
                  {art.status === 'published' ? 'Move to Draft' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteArticle(art.id)}
                  className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 px-3 py-1.5 text-xs text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB: NEWSLETTER & SUBSCRIBERS */}
      {activeTab === 'newsletter' && (
        <NewsletterAdmin
          editions={newsletters}
          articles={articles}
          projects={projects}
          marketData={marketData}
          onUpsertEdition={onUpsertNewsletter}
          onDeleteEdition={onDeleteNewsletter}
        />
      )}

      {/* TAB 1: LISTINGS */}
      {activeTab === 'listings' && (
        <div className="space-y-6">
          {!editing ? (
            <>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={startNew}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d3f372] px-5 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create New Listing</span>
                </button>
              </div>

              <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#0f100f]">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={p.logoUrl}
                        alt={p.name}
                        className="h-10 w-10 rounded-full border border-white/15 object-cover"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-base font-medium text-white">
                            {p.name}
                          </span>
                          <StatusBadge status={p.status} />
                          {p.featured && (
                            <span className="font-mono text-[10px] text-[#d3f372]">FEATURED</span>
                          )}
                          {p.sponsored && (
                            <span className="font-mono text-[10px] text-[#93c4ce]">SPONSORED</span>
                          )}
                          {p.archived && (
                            <span className="font-mono text-[10px] text-rose-400">ARCHIVED</span>
                          )}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#9a9a9a]">
                          {p.blockchain} • {p.category} • Updated {p.lastUpdated}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(p)}
                        className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-white hover:border-[#d3f372]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpsertProject({ ...p, archived: !p.archived })}
                        className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-[#cecece] hover:border-amber-400"
                      >
                        <Archive className="h-3.5 w-3.5" />
                        <span>{p.archived ? 'Unarchive' : 'Archive'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProject(p.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 px-3.5 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <form onSubmit={handleSaveProject} className="t-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="font-display text-xl font-medium text-white">
                  {editing.name ? `Edit: ${editing.name}` : 'New Airdrop Listing'}
                </h2>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="text-xs text-[#9a9a9a] hover:text-white"
                >
                  Cancel
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="t-eyebrow mb-1 block">Project Name *</label>
                  <input
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">URL Slug</label>
                  <input
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    placeholder="auto-generated-from-name"
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Blockchain</label>
                  <input
                    value={editing.blockchain}
                    onChange={(e) => setEditing({ ...editing, blockchain: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="t-eyebrow mb-1 block">Category</label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value as AirdropCategory })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="t-eyebrow mb-1 block">Campaign Status</label>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as CampaignStatus })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="t-eyebrow mb-1 block">Reward Confirmation</label>
                  <select
                    value={editing.rewardConfirmation}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        rewardConfirmation: e.target.value as RewardConfirmationStatus,
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Unconfirmed">Unconfirmed</option>
                    <option value="Speculative">Speculative</option>
                  </select>
                </div>

                <div>
                  <label className="t-eyebrow mb-1 block">Token Symbol</label>
                  <input
                    value={editing.tokenSymbol}
                    onChange={(e) => setEditing({ ...editing, tokenSymbol: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Start Date</label>
                  <input
                    value={editing.startDate}
                    onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">End Date</label>
                  <input
                    value={editing.endDate}
                    onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="t-eyebrow mb-1 block">Logo Image URL</label>
                  <input
                    value={editing.logoUrl}
                    onChange={(e) => setEditing({ ...editing, logoUrl: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Or Upload Logo Image</label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/25 bg-[#141414] px-3 py-2.5 text-xs text-[#cecece] hover:border-[#d3f372]">
                    <Upload className="h-4 w-4 text-[#d3f372]" />
                    <span>Choose PNG/SVG/JPG</span>
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="t-eyebrow mb-1 block">Short Description *</label>
                  <textarea
                    required
                    rows={2}
                    value={editing.shortDescription}
                    onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Full Description *</label>
                  <textarea
                    required
                    rows={2}
                    value={editing.fullDescription}
                    onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="t-eyebrow mb-1 block">Requirements (one per line)</label>
                  <textarea
                    rows={3}
                    value={requirementsText}
                    onChange={(e) => setRequirementsText(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">
                    Steps (format: Title :: Description, one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={stepsText}
                    onChange={(e) => setStepsText(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 font-mono text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="t-eyebrow mb-1 block">Official Website</label>
                  <input
                    value={editing.officialLinks.website}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        officialLinks: { ...editing.officialLinks, website: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Official X (Twitter)</label>
                  <input
                    value={editing.officialLinks.twitter || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        officialLinks: { ...editing.officialLinks, twitter: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Official Docs</label>
                  <input
                    value={editing.officialLinks.docs || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        officialLinks: { ...editing.officialLinks, docs: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-xs text-[#cecece]">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  />
                  <span>Featured on Homepage</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.sponsored}
                    onChange={(e) => setEditing({ ...editing, sponsored: e.target.checked })}
                  />
                  <span>Mark as Sponsored Content</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editing.isSampleData}
                    onChange={(e) => setEditing({ ...editing, isSampleData: e.target.checked })}
                  />
                  <span>Label as Sample Listing</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#d3f372] px-6 py-2.5 text-xs font-semibold text-[#09090a]"
                >
                  Save Listing
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TAB 2: UPDATES */}
      {activeTab === 'updates' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form onSubmit={handlePublishUpdate} className="t-card rounded-2xl p-6 space-y-4 lg:col-span-5">
            <h2 className="font-display text-lg font-medium text-white">Publish Update</h2>
            <div>
              <label className="t-eyebrow mb-1 block">Title</label>
              <input
                required
                value={updTitle}
                onChange={(e) => setUpdTitle(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="t-eyebrow mb-1 block">Tag</label>
              <select
                value={updTag}
                onChange={(e) => setUpdTag(e.target.value as PlatformUpdate['tag'])}
                className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
              >
                <option value="New Listing">New Listing</option>
                <option value="Requirement Change">Requirement Change</option>
                <option value="Snapshot Alert">Snapshot Alert</option>
                <option value="Status Update">Status Update</option>
              </select>
            </div>
            <div>
              <label className="t-eyebrow mb-1 block">Link Project (Optional)</label>
              <select
                value={updProjectSlug}
                onChange={(e) => setUpdProjectSlug(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
              >
                <option value="">None</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="t-eyebrow mb-1 block">Summary</label>
              <textarea
                required
                rows={3}
                value={updSummary}
                onChange={(e) => setUpdSummary(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#d3f372] py-2.5 text-xs font-semibold text-[#09090a]"
            >
              Publish to Latest Updates
            </button>
          </form>

          <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#0f100f] lg:col-span-7">
            {updates.map((u) => (
              <div key={u.id} className="flex items-start justify-between gap-4 p-5">
                <div>
                  <span className="font-mono text-[10px] text-[#d3f372]">
                    {u.tag} • {u.date}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold text-white">{u.title}</h3>
                  <p className="mt-1 text-xs text-[#9a9a9a]">{u.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteUpdate(u.id)}
                  className="text-rose-400 hover:text-rose-300"
                  aria-label="Delete update"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GOOGLE ADSENSE */}
      {activeTab === 'adsense' && (
        <div className="t-card rounded-2xl p-6 space-y-6">
          <div>
            <h2 className="font-display text-xl font-medium text-white">
              Google AdSense Placement Control
            </h2>
            <p className="mt-1 text-xs text-[#9a9a9a]">
              Configure your AdSense Publisher ID and toggle individual manual placements without
              touching source code.
            </p>
          </div>

          <div className="max-w-md">
            <label className="t-eyebrow mb-1.5 block">AdSense Publisher Client ID</label>
            <input
              value={adSense.clientId}
              onChange={(e) => onUpdateAdSense({ ...adSense, clientId: e.target.value })}
              placeholder="ca-pub-xxxxxxxxxxxxxxxx"
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-2.5 font-mono text-xs text-white"
            />
          </div>

          <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#141414]">
            {adSense.placements.map((pl) => (
              <div
                key={pl.id}
                className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
              >
                <label className="flex items-center gap-3 text-sm text-white">
                  <input
                    type="checkbox"
                    checked={pl.enabled}
                    onChange={(e) =>
                      onUpdateAdSense({
                        ...adSense,
                        placements: adSense.placements.map((item) =>
                          item.id === pl.id ? { ...item, enabled: e.target.checked } : item
                        ),
                      })
                    }
                  />
                  <span>{pl.label}</span>
                </label>

                <input
                  value={pl.slotId}
                  onChange={(e) =>
                    onUpdateAdSense({
                      ...adSense,
                      placements: adSense.placements.map((item) =>
                        item.id === pl.id ? { ...item, slotId: e.target.value } : item
                      ),
                    })
                  }
                  placeholder="Slot ID (e.g. 1234567890)"
                  className="rounded-xl border border-white/15 bg-[#0b0c0b] px-3 py-2 font-mono text-xs text-white sm:w-56"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
