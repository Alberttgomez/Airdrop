import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { EDITORIAL_GUIDES } from '../data/guidesData';
import type { AirdropProject, NewsArticle } from '../types';
import { isPublishedNow } from '../utils/date';
import { AppLink } from './AppLink';

interface NavbarProps {
  currentPath: string;
  articles: NewsArticle[];
  projects: AirdropProject[];
  onNavigate: (path: string) => void;
}

const BANNER_DISMISSED_KEY = 'dropty_security_banner_dismissed_v1';

const NEWS_DROPDOWN_CATEGORIES = [
  'Bitcoin',
  'Ethereum',
  'DeFi',
  'Security',
  'Blockchain Technology',
  'Funding and Investments',
] as const;

export function StarburstMark({ className = 'h-6 w-6 text-white' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" />
      <circle cx="12" cy="4.2" r="1.7" />
      <circle cx="12" cy="19.8" r="1.7" />
      <circle cx="5.2" cy="8.1" r="1.7" />
      <circle cx="18.8" cy="8.1" r="1.7" />
      <circle cx="5.2" cy="15.9" r="1.7" />
      <circle cx="18.8" cy="15.9" r="1.7" />
    </svg>
  );
}

export function Navbar({ currentPath, articles, projects, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newsDropdownOpen, setNewsDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(BANNER_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const navItems = [
    { path: '/markets', label: 'Markets' },
    { path: '/airdrops', label: 'Airdrops' },
    { path: '/research', label: 'Research' },
    { path: '/newsletter', label: 'Briefing' },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    setNewsDropdownOpen(false);
    setSearchOpen(false);
    onNavigate(path);
  };

  const handleSubscribeClick = () => {
    setMobileOpen(false);
    setNewsDropdownOpen(false);
    setSearchOpen(false);
    if (currentPath === '/') {
      const el = document.getElementById('homepage-newsletter');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input[type="email"]') as HTMLInputElement | null;
        window.setTimeout(() => input?.focus({ preventScroll: true }), 250);
        return;
      }
    }
    onNavigate('/newsletter');
  };

  const dismissBanner = () => {
    setBannerDismissed(true);
    try {
      window.localStorage.setItem(BANNER_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!newsDropdownOpen && !searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNewsDropdownOpen(false);
        setSearchOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (
        newsDropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setNewsDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, [newsDropdownOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { news: [], airdrops: [], guides: [] };

    const news = articles
      .filter((a) => a.status === 'published' && isPublishedNow(a.publishedAt))
      .filter((a) =>
        `${a.headline} ${a.summary} ${a.category} ${a.tags.join(' ')}`.toLowerCase().includes(q)
      )
      .slice(0, 5);

    const airdrops = projects
      .filter((p) => !p.archived)
      .filter((p) =>
        `${p.name} ${p.blockchain} ${p.category} ${p.shortDescription}`.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const guides = EDITORIAL_GUIDES.filter((g) =>
      `${g.title} ${g.shortTitle} ${g.description}`.toLowerCase().includes(q)
    ).slice(0, 3);

    return { news, airdrops, guides };
  }, [searchQuery, articles, projects]);

  const isNewsActive = currentPath === '/news' || currentPath.startsWith('/news/');

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0c0b]/90 backdrop-blur-xl">
        {/* Thin, single-line dismissible security banner */}
        {!bannerDismissed && (
          <div className="border-b border-white/10 bg-[#0f100f] px-3 py-1 text-[11px] text-[#d8dad6] sm:px-6">
            <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2">
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#d3f372]" />
                <span className="truncate">
                  <strong className="font-mono uppercase tracking-wider text-[#d3f372]">
                    Security Notice:
                  </strong>{' '}
                  Dropty never asks for seed phrases, private keys, or wallet approvals.
                </span>
              </span>
              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Dismiss security notice"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-[#b0b5ae] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-2.5 sm:px-8 sm:py-3 lg:px-12">
          {/* Left: Logo + Primary Navigation */}
          <div className="flex items-center gap-7 lg:gap-9">
            <AppLink
              href="/"
              onNavigate={handleNav}
              aria-label="Dropty home"
              className="flex items-center gap-2.5 rounded-lg text-left"
            >
              <StarburstMark className="h-6 w-6 text-white" />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Dropty
              </span>
            </AppLink>

            <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
              {/* News + Category Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    if (!newsDropdownOpen) {
                      hoverOpenedAtRef.current = Date.now();
                    }
                    setNewsDropdownOpen(true);
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') {
                    setNewsDropdownOpen(false);
                  }
                }}
              >
                <div className="inline-flex items-center gap-0.5">
                  <AppLink
                    href="/news"
                    onNavigate={handleNav}
                    className={`text-[14px] font-medium transition-colors ${
                      isNewsActive ? 'text-[#d3f372]' : 'text-[#d8dad6] hover:text-white'
                    }`}
                  >
                    News
                  </AppLink>
                  <button
                    type="button"
                    onClick={() => {
                      if (Date.now() - hoverOpenedAtRef.current < 350) {
                        setNewsDropdownOpen(true);
                        hoverOpenedAtRef.current = 0;
                        return;
                      }
                      setNewsDropdownOpen((v) => !v);
                    }}
                    aria-label="Toggle News categories"
                    aria-expanded={newsDropdownOpen}
                    className={`inline-flex h-6 w-6 items-center justify-center rounded transition-colors ${
                      isNewsActive ? 'text-[#d3f372]' : 'text-[#b0b5ae] hover:text-white'
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        newsDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {newsDropdownOpen && (
                  <div className="absolute left-0 top-full z-50 pt-2">
                    <div
                      role="menu"
                      aria-label="News categories"
                      className="w-56 rounded-xl border border-white/15 bg-[#121411] p-2 shadow-2xl"
                    >
                      {NEWS_DROPDOWN_CATEGORIES.map((cat) => (
                        <AppLink
                          key={cat}
                          href={`/news?category=${encodeURIComponent(cat)}`}
                          onNavigate={handleNav}
                          className="block rounded-lg px-3 py-2 text-xs font-medium text-[#d8dad6] transition hover:bg-white/[0.06] hover:text-[#d3f372]"
                        >
                          {cat}
                        </AppLink>
                      ))}
                      <div className="my-1 border-t border-white/10" />
                      <AppLink
                        href="/news"
                        onNavigate={handleNav}
                        className="block rounded-lg px-3 py-2 font-mono text-[11px] font-semibold text-[#d3f372] transition hover:bg-white/[0.06]"
                      >
                        All News →
                      </AppLink>
                    </div>
                  </div>
                )}
              </div>

              {navItems.map((item) => {
                const isActive =
                  currentPath === item.path ||
                  currentPath.startsWith(`${item.path}/`) ||
                  (item.path === '/airdrops' && currentPath.startsWith('/airdrop/')) ||
                  (item.path === '/research' &&
                    (currentPath === '/guides' ||
                      currentPath.startsWith('/guides/') ||
                      currentPath === '/how-airdrops-work' ||
                      currentPath === '/safety-guide'));
                return (
                  <AppLink
                    key={item.path}
                    href={item.path}
                    onNavigate={handleNav}
                    className={`text-[14px] font-medium transition-colors ${
                      isActive ? 'text-[#d3f372]' : 'text-[#d8dad6] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </AppLink>
                );
              })}
            </nav>
          </div>

          {/* Right: Search Icon + Subscribe + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Dropty"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#141414] text-[#d8dad6] transition hover:border-[#d3f372] hover:text-white sm:h-9 sm:w-9"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleSubscribeClick}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#d3f372] px-3.5 py-2 text-xs font-semibold text-[#09090a] transition hover:bg-[#e1f99a] sm:px-4 sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Subscribe</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#d3f372] md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer: Sections + News Categories Inside */}
        {mobileOpen && (
          <div className="animate-menu-reveal border-t border-white/10 bg-[#0b0c0b] px-5 py-3 md:hidden">
            <nav className="flex flex-col" aria-label="Mobile navigation">
              <div className="border-b border-white/10 pb-3">
                <AppLink
                  href="/news"
                  onNavigate={handleNav}
                  className={`flex min-h-[44px] items-center text-left text-base font-medium ${
                    isNewsActive ? 'text-[#d3f372]' : 'text-white'
                  }`}
                >
                  News
                </AppLink>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {NEWS_DROPDOWN_CATEGORIES.map((cat) => (
                    <AppLink
                      key={cat}
                      href={`/news?category=${encodeURIComponent(cat)}`}
                      onNavigate={handleNav}
                      className="rounded-full border border-white/15 bg-[#121411] px-3 py-1.5 text-xs text-[#d8dad6] hover:border-[#d3f372] hover:text-[#d3f372]"
                    >
                      {cat}
                    </AppLink>
                  ))}
                </div>
              </div>

              {navItems.map((item) => (
                <AppLink
                  key={item.path}
                  href={item.path}
                  onNavigate={handleNav}
                  className={`flex min-h-[44px] items-center border-b border-white/5 text-left text-base font-medium transition-colors last:border-b-0 ${
                    currentPath === item.path ? 'text-[#d3f372]' : 'text-[#d8dad6] hover:text-white'
                  }`}
                >
                  {item.label}
                </AppLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Dropty"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#111310] shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#d3f372]" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news, airdrops, or research guides..."
                aria-label="Search news, airdrops, or research guides"
                className="min-h-[38px] flex-1 bg-transparent text-sm text-white placeholder-[#b0b5ae] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#b0b5ae] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 text-xs">
              {!searchQuery.trim() ? (
                <div className="space-y-2 text-[#b0b5ae]">
                  <p>Type to search across articles, airdrop listings, and guides.</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {NEWS_DROPDOWN_CATEGORIES.map((cat) => (
                      <AppLink
                        key={cat}
                        href={`/news?category=${encodeURIComponent(cat)}`}
                        onNavigate={handleNav}
                        className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#d8dad6] hover:border-[#d3f372] hover:text-[#d3f372]"
                      >
                        {cat}
                      </AppLink>
                    ))}
                  </div>
                </div>
              ) : searchResults.news.length === 0 &&
                searchResults.airdrops.length === 0 &&
                searchResults.guides.length === 0 ? (
                <p className="py-6 text-center text-[#b0b5ae]">
                  No results matching &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                <div className="space-y-4">
                  {searchResults.news.length > 0 && (
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#d3f372]">
                        News
                      </div>
                      <ul className="mt-1.5 divide-y divide-white/5">
                        {searchResults.news.map((n) => (
                          <li key={n.id}>
                            <AppLink
                              href={`/news/${n.slug}`}
                              onNavigate={handleNav}
                              className="block py-2 text-sm text-white hover:text-[#d3f372]"
                            >
                              {n.headline}
                            </AppLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {searchResults.airdrops.length > 0 && (
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#d3f372]">
                        Airdrops
                      </div>
                      <ul className="mt-1.5 divide-y divide-white/5">
                        {searchResults.airdrops.map((p) => (
                          <li key={p.id}>
                            <AppLink
                              href={`/airdrop/${p.slug}`}
                              onNavigate={handleNav}
                              className="flex items-center justify-between py-2 text-sm text-white hover:text-[#d3f372]"
                            >
                              <span>{p.name}</span>
                              <span className="font-mono text-[11px] text-[#b0b5ae]">
                                {p.status}
                              </span>
                            </AppLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {searchResults.guides.length > 0 && (
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#d3f372]">
                        Research &amp; Guides
                      </div>
                      <ul className="mt-1.5 divide-y divide-white/5">
                        {searchResults.guides.map((g) => (
                          <li key={g.slug}>
                            <AppLink
                              href={g.path}
                              onNavigate={handleNav}
                              className="block py-2 text-sm text-white hover:text-[#d3f372]"
                            >
                              {g.title}
                            </AppLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
