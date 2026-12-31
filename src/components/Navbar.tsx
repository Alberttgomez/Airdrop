import { useState } from 'react';
import { Bookmark, Menu, ShieldCheck, X } from 'lucide-react';
import { AppLink } from './AppLink';

interface NavbarProps {
  currentPath: string;
  favoritesCount: number;
  onNavigate: (path: string) => void;
  onOpenFavorites?: () => void;
}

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

export function Navbar({
  currentPath,
  favoritesCount,
  onNavigate,
  onOpenFavorites,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Discover' },
    { path: '/guides', label: 'Guides' },
    { path: '/how-airdrops-work', label: 'How Airdrops Work' },
    { path: '/safety-guide', label: 'Safety Guide' },
    { path: '/about', label: 'About' },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0c0b]/85 backdrop-blur-xl">
      {/* Transparency & Trust Strip */}
      <div className="border-b border-white/10 bg-[#0f100f] px-4 py-1.5 text-center text-[11px] font-medium text-[#cecece]">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#d3f372]" />
          <span>
            <strong className="font-mono uppercase tracking-wider text-[#d3f372]">
              Informational Platform:
            </strong>{' '}
            We never request seed phrases, private keys, or deposits. Always verify official links.
          </span>
        </span>
      </div>

      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        {/* Left: Starburst Emblem + wordmark */}
        <div className="flex items-center gap-8 lg:gap-10">
          <AppLink
            href="/"
            onNavigate={handleNav}
            className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d3f372] rounded-lg"
          >
            <StarburstMark className="h-6 w-6 text-white" />
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Dropty
            </span>
          </AppLink>

          {/* Center-left Nav Links */}
          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path === '/guides' && currentPath.startsWith('/guides/'));
              return (
                <AppLink
                  key={item.path}
                  href={item.path}
                  onNavigate={handleNav}
                  className={`text-[14px] font-medium transition-colors ${
                    isActive ? 'text-[#d3f372]' : 'text-[#cecece] hover:text-white'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>
        </div>

        {/* Right: Pill CTAs */}
        <div className="flex items-center gap-3">
          {onOpenFavorites && (
            <button
              type="button"
              onClick={onOpenFavorites}
              className="hidden items-center gap-1.5 rounded-full border border-white/22 bg-transparent px-4 py-2 text-sm font-medium text-white transition hover:border-white/50 sm:inline-flex"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#d3f372]" />
              <span>Saved ({favoritesCount})</span>
            </button>
          )}

          <AppLink
            href="/safety-guide"
            onNavigate={handleNav}
            className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#09090a] transition hover:bg-[#e6e6e6]"
          >
            Safety Guide
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b0c0b] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <AppLink
                key={item.path}
                href={item.path}
                onNavigate={handleNav}
                className={`text-left text-sm font-medium ${
                  currentPath === item.path ? 'text-[#d3f372]' : 'text-[#cecece]'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
            {onOpenFavorites && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenFavorites();
                }}
                className="text-left text-sm font-medium text-[#cecece]"
              >
                Saved Opportunities ({favoritesCount})
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
