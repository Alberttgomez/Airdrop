import { APP_CONFIG } from '../config/env';
import { AppLink } from './AppLink';
import { StarburstMark } from './Navbar';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookieSettings: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const { x, discord, telegram } = APP_CONFIG.socialLinks;
  const hasSocials = Boolean(x || discord || telegram);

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
            <p className="mt-3 text-xs leading-relaxed text-[#9a9a9a]">
              Independent cryptocurrency airdrop discovery, verification, and Web3 security
              research platform. All content is informational only and does not guarantee rewards
              or constitute financial advice.
            </p>

            {hasSocials && (
              <div className="mt-4 flex flex-wrap gap-2">
                {x && (
                  <a
                    href={x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 text-[11px] text-[#cecece] hover:border-[#d3f372]"
                  >
                    X
                  </a>
                )}
                {discord && (
                  <a
                    href={discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 text-[11px] text-[#cecece] hover:border-[#d3f372]"
                  >
                    Discord
                  </a>
                )}
                {telegram && (
                  <a
                    href={telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 text-[11px] text-[#cecece] hover:border-[#d3f372]"
                  >
                    Telegram
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <div className="t-eyebrow">GUIDES</div>
              <ul className="mt-3 space-y-2 text-xs text-[#cecece]">
                <li>
                  <AppLink href="/guides" onNavigate={onNavigate} className="hover:text-[#d3f372]">
                    All Guides
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/how-airdrops-work"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    How Airdrops Work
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
                  <AppLink
                    href="/guides/spot-fake-airdrops-and-drainers"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Spot Fake Airdrops
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/guides/wallet-safety-checklist"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Wallet Safety Checklist
                  </AppLink>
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

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#9a9a9a] sm:flex-row">
          <span>
            © {CURRENT_YEAR} {APP_CONFIG.appName}
          </span>
          <span className="font-mono text-[11px] text-[#9a9a9a]">
            INFORMATIONAL ONLY • NOT FINANCIAL ADVICE • DYOR
          </span>
        </div>
      </div>
    </footer>
  );
}
