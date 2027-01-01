import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { APP_CONFIG } from './config/env';
import { getGuideByPath } from './data/guidesData';
import { useBinanceTicker } from './hooks/useBinanceTicker';
import { useMarketData } from './hooks/useMarketData';
import { usePlatformStore } from './store/platformStore';
import {
  type CookiePreferences,
  getStoredConsent,
  saveStoredConsent,
} from './utils/consent';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { LiveTickerBar } from './components/LiveTickerBar';
import { RouteSkeleton } from './components/RouteSkeleton';
import { HomePage } from './pages/HomePage';

const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const AuthorPage = lazy(() => import('./pages/AuthorPage').then((m) => ({ default: m.AuthorPage })));
const MarketsPage = lazy(() => import('./pages/MarketsPage').then((m) => ({ default: m.MarketsPage })));
const AirdropsPage = lazy(() => import('./pages/AirdropsPage').then((m) => ({ default: m.AirdropsPage })));
const NewsletterPage = lazy(() =>
  import('./pages/NewsletterPage').then((m) => ({ default: m.NewsletterPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const InfoPage = lazy(() => import('./pages/InfoPages').then((m) => ({ default: m.InfoPage })));
const LegalPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.LegalPage })));
const TrustPage = lazy(() => import('./pages/TrustPages').then((m) => ({ default: m.TrustPage })));
const GuidesIndexPage = lazy(() =>
  import('./pages/GuidesPage').then((m) => ({ default: m.GuidesIndexPage }))
);
const GuideDetailPage = lazy(() =>
  import('./pages/GuidesPage').then((m) => ({ default: m.GuideDetailPage }))
);
const SafetyGuidePage = lazy(() =>
  import('./pages/SafetyGuidePage').then((m) => ({ default: m.SafetyGuidePage }))
);
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const LEGACY_NEWS_REDIRECTS: Record<string, string> = {
  '/news/variational-omni-migrates-to-circle-arc-ahead-of-var-tge':
    '/news/circle-commits-300-million-variational-omni-arc',
  '/news/genlayer-launches-gen-token-and-season-2-testnet-clarke': '/airdrop/genlayer',
  '/news/risex-resumes-withdrawals-with-temporary-daily-limit-after-security-incident':
    '/airdrop/risex',
  '/news/kraken-backed-ink-layer-2-outlines-q1-2027-ink-token-plan': '/airdrop/ink-chain',
  '/news/vperp-announces-15m-funding-and-post-quantum-l1-perpetuals-testnet': '/airdrop/vperp',
};

function getNormalizedPath(): string {
  const raw = window.location.pathname || '/';
  const path = raw.length > 1 && raw.endsWith('/') ? raw.slice(0, -1) : raw;
  return LEGACY_NEWS_REDIRECTS[path] || path;
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(getNormalizedPath);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [consent, setConsent] = useState<CookiePreferences | null>(getStoredConsent);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  const market = useMarketData();
  const liveTicker = useBinanceTicker(market.data);

  const {
    projects,
    updates,
    articles,
    newsletters,
    favorites,
    compareIds,
    adSense,
    toggleFavorite,
    toggleCompare,
    setCompareIds,
    upsertProject,
    deleteProject,
    upsertArticle,
    deleteArticle,
    upsertNewsletter,
    deleteNewsletter,
    addUpdate,
    deleteUpdate,
    setAdSense,
    resetToSampleData,
  } = usePlatformStore();

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(getNormalizedPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Load Google-certified CMP script only if configured
  useEffect(() => {
    if (!APP_CONFIG.cmpScriptUrl) return;
    if (document.querySelector(`script[src="${APP_CONFIG.cmpScriptUrl}"]`)) return;
    const script = document.createElement('script');
    script.src = APP_CONFIG.cmpScriptUrl;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  // Load Google Analytics 4 (gtag.js) strictly when configured AND analytics consent is granted
  useEffect(() => {
    const gaId = APP_CONFIG.ga4MeasurementId;
    if (!gaId || !consent?.analytics) return;
    const src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    if (!document.querySelector(`script[src="${src}"]`)) {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      document.head.appendChild(s);

      const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag(...args: unknown[]) {
        w.dataLayer?.push(args);
      };
      w.gtag('js', new Date());
      w.gtag('config', gaId, { anonymize_ip: true });
    }
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', 'page_view', { page_path: currentPath });
  }, [consent?.analytics, currentPath]);

  const handleSaveConsent = useCallback((prefs: CookiePreferences) => {
    saveStoredConsent(prefs);
    setConsent(prefs);
    setCookieModalOpen(false);
  }, []);

  const navigate = useCallback((path: string) => {
    // Blur clicked link/button immediately so mobile browsers never auto-scroll to it
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    // Immediate jump to top on forward navigation; popstate handles Back/Forward restore
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    requestAnimationFrame(() => {
      const h1 = document.querySelector('main h1') as HTMLElement | null;
      if (h1) {
        h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: true });
      }
    });
  }, []);

  const openProject = useCallback(
    (slug: string) => {
      navigate(`/airdrop/${slug}`);
    },
    [navigate]
  );

  const renderPage = () => {
    if (currentPath === '/') {
      return (
        <HomePage
          projects={projects}
          articles={articles}
          updates={updates}
          marketData={market.data}
          liveTickerItems={liveTicker.items}
          favorites={favorites}
          compareIds={compareIds}
          adSense={adSense}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          onOpenProject={openProject}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/news') {
      return <NewsPage articles={articles} adSense={adSense} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/news/')) {
      const targetRedirect = LEGACY_NEWS_REDIRECTS[currentPath];
      if (targetRedirect) {
        window.history.replaceState({}, '', targetRedirect);
      }
      const effectivePath = targetRedirect || currentPath;
      if (effectivePath.startsWith('/airdrop/')) {
        const projSlug = effectivePath.replace('/airdrop/', '');
        const project = projects.find((p) => p.slug === projSlug && !p.archived);
        return (
          <ProjectDetailPage
            project={project}
            isFavorite={project ? favorites.includes(project.id) : false}
            adSense={adSense}
            onToggleFavorite={toggleFavorite}
            onBack={() => navigate('/airdrops')}
            onNavigate={navigate}
          />
        );
      }
      return (
        <NewsPage
          slug={effectivePath.replace('/news/', '')}
          articles={articles}
          adSense={adSense}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/author/albert-gomez') {
      return <AuthorPage articles={articles} onNavigate={navigate} />;
    }

    if (currentPath === '/markets') {
      return (
        <MarketsPage
          marketData={market.data}
          liveTickerItems={liveTicker.items}
          wsConnected={liveTicker.wsConnected}
          flashes={market.flashes}
          loading={market.loading}
          refreshing={market.refreshing}
          error={market.error}
          onRefresh={market.refresh}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath.startsWith('/markets/')) {
      return (
        <MarketsPage
          assetId={currentPath.replace('/markets/', '')}
          marketData={market.data}
          liveTickerItems={liveTicker.items}
          wsConnected={liveTicker.wsConnected}
          flashes={market.flashes}
          loading={market.loading}
          refreshing={market.refreshing}
          error={market.error}
          onRefresh={market.refresh}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/airdrops') {
      return (
        <AirdropsPage
          projects={projects}
          favorites={favorites}
          compareIds={compareIds}
          adSense={adSense}
          showFavoritesOnly={showFavoritesOnly}
          onSetShowFavoritesOnly={setShowFavoritesOnly}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          onClearCompare={() => setCompareIds([])}
          onOpenProject={openProject}
        />
      );
    }

    if (currentPath.startsWith('/airdrop/')) {
      const slug = currentPath.replace('/airdrop/', '');
      const project = projects.find((p) => p.slug === slug && !p.archived);
      return (
        <ProjectDetailPage
          project={project}
          isFavorite={project ? favorites.includes(project.id) : false}
          adSense={adSense}
          onToggleFavorite={toggleFavorite}
          onBack={() => navigate('/airdrops')}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/newsletter') {
      return <NewsletterPage editions={newsletters} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/newsletter/')) {
      return (
        <NewsletterPage
          slug={currentPath.replace('/newsletter/', '')}
          editions={newsletters}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/guides' || currentPath === '/research') {
      return <GuidesIndexPage onNavigate={navigate} />;
    }

    const matchedGuide = getGuideByPath(currentPath);
    if (matchedGuide) {
      return (
        <GuideDetailPage
          guide={matchedGuide}
          projects={projects}
          adSense={adSense}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/safety-guide') {
      return <SafetyGuidePage adSense={adSense} onNavigate={navigate} />;
    }

    if (currentPath === '/admin') {
      return (
        <AdminPage
          projects={projects}
          articles={articles}
          newsletters={newsletters}
          updates={updates}
          marketData={market.data}
          adSense={adSense}
          onUpsertProject={upsertProject}
          onDeleteProject={deleteProject}
          onUpsertArticle={upsertArticle}
          onDeleteArticle={deleteArticle}
          onUpsertNewsletter={upsertNewsletter}
          onDeleteNewsletter={deleteNewsletter}
          onAddUpdate={addUpdate}
          onDeleteUpdate={deleteUpdate}
          onUpdateAdSense={setAdSense}
          onResetSampleData={resetToSampleData}
        />
      );
    }

    if (
      currentPath === '/privacy' ||
      currentPath === '/cookies' ||
      currentPath === '/terms' ||
      currentPath === '/disclaimer'
    ) {
      const legalKey = currentPath.slice(1) as
        | 'privacy'
        | 'cookies'
        | 'terms'
        | 'disclaimer';
      return (
        <LegalPage
          page={legalKey}
          onOpenCookieSettings={() => setCookieModalOpen(true)}
          onNavigate={navigate}
        />
      );
    }

    if (
      currentPath === '/editorial-policy' ||
      currentPath === '/listing-criteria' ||
      currentPath === '/sponsored-content' ||
      currentPath === '/corrections-policy' ||
      currentPath === '/affiliate-disclosure'
    ) {
      const trustKey = currentPath.slice(1) as
        | 'editorial-policy'
        | 'listing-criteria'
        | 'sponsored-content'
        | 'corrections-policy'
        | 'affiliate-disclosure';
      return <TrustPage page={trustKey} onNavigate={navigate} />;
    }

    if (currentPath === '/about' || currentPath === '/contact') {
      const pageKey = currentPath.slice(1) as 'about' | 'contact';
      return <InfoPage page={pageKey} onNavigate={navigate} />;
    }

    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0c0b] text-white">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      {currentPath !== '/admin' && (
        <LiveTickerBar
          items={liveTicker.items}
          wsConnected={liveTicker.wsConnected}
          onNavigate={navigate}
        />
      )}
      <div className="flex-1" style={{ overflowAnchor: 'none' }}>
        <Suspense
          fallback={
            <RouteSkeleton
              variant={
                currentPath.startsWith('/news/') ||
                currentPath.startsWith('/guides/') ||
                currentPath === '/how-airdrops-work'
                  ? 'article'
                  : currentPath.startsWith('/markets')
                    ? 'table'
                    : 'grid'
              }
            />
          }
        >
          {renderPage()}
        </Suspense>
      </div>
      <Footer
        onNavigate={navigate}
        onOpenCookieSettings={() => setCookieModalOpen(true)}
      />
      <CookieConsent
        consent={consent}
        isModalOpen={cookieModalOpen}
        onOpenModal={() => setCookieModalOpen(true)}
        onCloseModal={() => setCookieModalOpen(false)}
        onSaveConsent={handleSaveConsent}
        onNavigate={navigate}
      />
    </div>
  );
}

export default App;
