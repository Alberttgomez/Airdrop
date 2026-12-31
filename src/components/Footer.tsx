import { APP_CONFIG } from '../config/env';
import { AppLink } from './AppLink';
import { StarburstMark } from './Navbar';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookieSettings: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0b0c0b] py-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 lg:flex-row lg:items-start">
          <div className="max-w-sm">
            <AppLink
              href="/"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2.5"
            >
              <StarburstMark className="h-5 w-5 text-white" />
              <span className="font-display text-lg font-bold text-white">
                {APP_CONFIG.appName}
              </span>
            </AppLink>
            <p className="mt-3 text-[13px] leading-relaxed text-[#b0b5ae]">
              Independent crypto media covering verified news, live market data, briefings, and
              airdrop research. All content is informational only and does not guarantee rewards or
              constitute financial advice.
            </p>
            <p className="mt-3 text-[13px] text-[#d8dad6]">
              Edited by{' '}
              <AppLink
                href="/author/albert-gomez"
                onNavigate={onNavigate}
                className="text-white underline hover:text-[#d3f372]"
              >
                {APP_CONFIG.editorName}
              </AppLink>{' '}
              ·{' '}
              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="font-mono text-xs text-[#b0b5ae] hover:text-[#d3f372] hover:underline"
              >
                {APP_CONFIG.contactEmail}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <div className="t-eyebrow">PLATFORM</div>
              <ul className="mt-3 space-y-2 text-xs text-[#cecece]">
                <li>
                  <AppLink href="/news" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Crypto News
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/markets" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Live Markets
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/airdrops" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Airdrop Discovery
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/research" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Research &amp; Guides
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/newsletter" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Newsletter Archive
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/safety-guide"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Airdrop Safety Guide
                  </AppLink>
                </li>
                <li>
                  <a href="/rss.xml" className="hover:text-[#d3f372]">
                    RSS Feed
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="t-eyebrow">TRANSPARENCY</div>
              <ul className="mt-3 space-y-2 text-xs text-[#cecece]">
                <li>
                  <AppLink href="/about" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    About Us
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/contact" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Contact Us
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/editorial-policy"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Editorial Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/listing-criteria"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Listing Criteria
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/sponsored-content"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Sponsored Content Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/corrections-policy"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Corrections Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/affiliate-disclosure"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Affiliate Disclosure
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <div className="t-eyebrow">LEGAL</div>
              <ul className="mt-3 space-y-2 text-xs text-[#cecece]">
                <li>
                  <AppLink href="/privacy" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Privacy Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/cookies" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Cookie Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink href="/terms" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    Terms of Service
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/disclaimer"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Risk Disclaimer
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <div className="t-eyebrow">PRIVACY</div>
              <ul className="mt-3 space-y-2 text-xs text-[#cecece]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenCookieSettings}
                    className="text-[#d3f372] hover:underline"
                  >
                    Cookie Preferences
                  </button>
                </li>
                <li className="text-[#9a9a9a]">No Seed Phrases</li>
                <li className="text-[#9a9a9a]">No Fund Custody</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[13px] text-[#b0b5ae] sm:flex-row">
          <span>
            © {CURRENT_YEAR} {APP_CONFIG.appName}
          </span>
          <span className="font-mono text-xs text-[#b0b5ae]">
            INFORMATIONAL ONLY • NOT FINANCIAL ADVICE • DYOR
          </span>
        </div>
      </div>
    </footer>
  );
}
