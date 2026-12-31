import { useState } from 'react';
import { Mail, Menu, ShieldCheck, X } from 'lucide-react';
import { AppLink } from './AppLink';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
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

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/news', label: 'News' },
    { path: '/markets', label: 'Markets' },
    { path: '/airdrops', label: 'Airdrops' },
    { path: '/research', label: 'Research' },
    { path: '/newsletter', label: 'Newsletter' },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0c0b]/85 backdrop-blur-xl">
      {/* Transparency & Trust Strip — compact single line on mobile, full on sm+ */}
      <div className="hidden border-b border-white/10 bg-[#0f100f] px-4 py-1.5 text-center text-xs font-medium text-[#d8dad6] sm:block">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#d3f372]" />
          <span>
            <strong className="font-mono uppercase tracking-wider text-[#d3f372]">
              Independent Crypto Media:
            </strong>{' '}
            Verified news, live market data &amp; airdrop research. Never share seed phrases or private keys.
          </span>
        </span>
      </div>

      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-2.5 sm:px-8 sm:py-3.5 lg:px-12">
        <div className="flex items-center gap-8 lg:gap-10">
          <AppLink
            href="/"
            onNavigate={handleNav}
            className="flex items-center gap-2.5 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d3f372]"
          >
            <StarburstMark className="h-6 w-6 text-white" />
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Dropty
            </span>
          </AppLink>

          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(`${item.path}/`)) ||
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
                    isActive ? 'text-[#d3f372]' : 'text-[#cecece] hover:text-white'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <AppLink
            href="/safety-guide"
            onNavigate={handleNav}
            className="hidden rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition hover:border-white/50 sm:inline-flex"
          >
            Safety Guide
          </AppLink>

          <AppLink
            href="/newsletter"
            onNavigate={handleNav}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#d3f372] px-4 py-2 text-xs font-semibold text-[#09090a] transition hover:bg-[#e1f99a] sm:px-5 sm:text-sm"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Subscribe</span>
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#d3f372] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="animate-menu-reveal border-t border-white/10 bg-[#0b0c0b] px-5 py-3 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <AppLink
                key={item.path}
                href={item.path}
                onNavigate={handleNav}
                className={`flex min-h-[44px] items-center border-b border-white/5 text-left text-base font-medium transition-colors ${
                  currentPath === item.path ? 'text-[#d3f372]' : 'text-[#d8dad6] hover:text-white'
                }`}
              >
                {item.label}
              </AppLink>
            ))}
            <AppLink
              href="/safety-guide"
              onNavigate={handleNav}
              className="flex min-h-[44px] items-center text-left text-base font-medium text-[#d8dad6] transition-colors hover:text-[#d3f372]"
            >
              Airdrop Safety Guide
            </AppLink>
          </nav>
        </div>
      )}
    </header>
  );
}
