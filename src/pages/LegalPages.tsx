import { ShieldAlert } from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { usePageMeta } from '../utils/seo';

interface LegalPageProps {
  page: 'privacy' | 'cookies' | 'terms' | 'disclaimer';
  onOpenCookieSettings: () => void;
  onNavigate: (path: string) => void;
}

export function LegalPage({
  page,
  onOpenCookieSettings,
  onNavigate,
}: LegalPageProps) {
  const metaMap = {
    privacy: {
      title: 'Privacy Policy',
      description:
        'Comprehensive Privacy Policy explaining data handling, local browser storage, Google AdSense cookies, and user privacy rights on Dropty.',
      path: '/privacy',
    },
    cookies: {
      title: 'Cookie Policy',
      description:
        'Detailed Cookie Policy covering essential storage, analytics, advertising cookies, and how to manage consent preferences.',
      path: '/cookies',
    },
    terms: {
      title: 'Terms of Service',
      description:
        'Terms of Service governing acceptable use, third-party links, intellectual property, and limitations of liability.',
      path: '/terms',
    },
    disclaimer: {
      title: 'Risk Disclaimer',
      description:
        'Cryptocurrency and airdrop risk disclaimer: informational purpose, no guaranteed rewards, and independent research responsibilities.',
      path: '/disclaimer',
    },
  }[page];

  usePageMeta({
    title: metaMap.title,
    description: metaMap.description,
    canonicalPath: metaMap.path,
  });

  const lastUpdated = 'December 30, 2026';

  return (
    <main className="mx-auto max-w-[960px] px-5 py-14 sm:px-8 animate-fade-slide">
      {page === 'privacy' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">LEGAL &amp; PRIVACY</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last updated: {lastUpdated}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              1. Information We Collect &amp; Store
            </h2>
            <p>
              Dropty is designed to minimize data collection. We do not require user accounts,
              and we never request, collect, or store cryptocurrency seed phrases, private keys, or
              custodial wallet credentials.
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-xs text-[#cecece]">
              <li>
                <strong>Browser Local Storage:</strong> Saved favorite listings, comparison
                selections, and your cookie consent choices are stored locally in your browser via{' '}
                <code>localStorage</code> and are not transmitted to an external database by us.
              </li>
              <li>
                <strong>Contact Form Submissions:</strong> If you submit a message on our Contact
                page, the name, email address, subject, and message you enter are used solely to
                review and respond to your inquiry.
              </li>
              <li>
                <strong>Technical &amp; Server Logs:</strong> When you access any website over the
                internet, standard hosting infrastructure may temporarily process technical metadata
                such as IP addresses, browser type, device information, and requested URLs for
                security and delivery.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              2. How Information Is Used
            </h2>
            <p>
              Technical and preference data is used strictly to operate the platform, remember your
              saved opportunities and consent preferences, maintain site security, and respond to
              user inquiries or correction requests.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              3. Google AdSense &amp; Third-Party Advertising
            </h2>
            <p>
              Where enabled by the site administrator and consented to by the visitor, Dropty
              uses Google AdSense to display advertisements. Third-party vendors, including Google,
              use cookies or similar technologies to serve ads based on a user’s prior visits to
              this website or other websites.
            </p>
            <p>
              Non-essential advertising and analytics scripts remain disabled until you grant
              consent through our Cookie Preferences interface. For users in the EEA, UK, and
              Switzerland, personalized advertising requires valid consent through a
              Google-certified Consent Management Platform (CMP) implementing the IAB Transparency
              and Consent Framework (TCF).
            </p>
            <p className="text-xs text-[#9a9a9a]">
              You may opt out of personalized advertising by visiting Google Ads Settings or{' '}
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="text-[#d3f372] underline"
              >
                updating your Cookie Preferences here
              </button>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              4. Data Retention, Security &amp; Your Rights
            </h2>
            <p>
              Local browser preferences remain on your device until you clear your browser storage
              or change your consent settings. Depending on your jurisdiction (such as the EEA, UK,
              or California), you may have rights to access, correct, delete, or restrict the
              processing of personal data, or to withdraw consent at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              5. Privacy Contact
            </h2>
            <p>
              For privacy-related questions or requests, please reach out via our{' '}
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="text-[#d3f372] underline"
              >
                Contact Page
              </button>
              {APP_CONFIG.contactEmail &&
                !APP_CONFIG.contactEmail.includes('yourdomain.com') &&
                !APP_CONFIG.contactEmail.includes('example.com') && (
                  <>
                    {' '}
                    or email{' '}
                    <span className="font-mono text-[#d3f372]">{APP_CONFIG.contactEmail}</span>
                  </>
                )}
              .
            </p>
          </section>
        </article>
      )}

      {page === 'cookies' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">COOKIE DISCLOSURE</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Cookie Policy
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last updated: {lastUpdated}
            </p>
          </header>

          <p>
            This Cookie Policy explains how Dropty uses cookies and browser storage technologies,
            consistent with our active consent implementation.
          </p>

          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
              <h2 className="font-display text-base font-medium text-white">
                1. Essential Cookies &amp; Local Storage
              </h2>
              <p className="mt-1 text-xs text-[#9a9a9a]">
                Necessary for core site functionality, including remembering your saved
                opportunities, comparison selections, and your cookie consent choices. These
                cannot be disabled without breaking local preferences.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
              <h2 className="font-display text-base font-medium text-white">
                2. Analytics Cookies
              </h2>
              <p className="mt-1 text-xs text-[#9a9a9a]">
                Optional cookies used only when an analytics integration is configured and you have
                explicitly consented to Analytics in Cookie Preferences.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
              <h2 className="font-display text-base font-medium text-white">
                3. Advertising &amp; Third-Party Cookies (Google AdSense)
              </h2>
              <p className="mt-1 text-xs text-[#9a9a9a]">
                When Google AdSense is configured and you grant Advertising consent, Google and
                its partners may set third-party cookies to deliver, cap, and measure
                advertisements. Advertising slots remain paused if you reject non-essential cookies.
              </p>
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Managing or Disabling Cookies
            </h2>
            <p>
              You can change or withdraw your consent at any time using our persistent preference
              manager, or block cookies directly through your browser settings.
            </p>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="mt-2 rounded-full bg-[#d3f372] px-5 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
            >
              Manage Cookie Preferences
            </button>
          </section>
        </article>
      )}

      {page === 'terms' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">LEGAL AGREEMENT</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last updated: {lastUpdated}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              1. Purpose &amp; Scope of Service
            </h2>
            <p>
              Dropty provides informational listings, educational guides, and security resources
              related to cryptocurrency airdrops, testnets, and Web3 campaigns. We do not operate
              a wallet, exchange, or token distribution contract.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              2. Acceptable Use &amp; User Responsibilities
            </h2>
            <p>
              You agree not to scrape, disrupt, impersonate, or misuse the platform. You are solely
              responsible for verifying official project URLs, evaluating smart contract risks, and
              complying with laws in your jurisdiction.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              3. Third-Party Links &amp; Content Accuracy
            </h2>
            <p>
              Listings include links to external websites operated by third parties. Dropty does
              not control third-party sites and makes no warranties regarding their availability,
              security, or reward distributions. Campaign details may change without notice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              4. Intellectual Property &amp; Limitation of Liability
            </h2>
            <p>
              Platform text, layout, and original guides belong to Dropty; third-party project
              names and logos remain the property of their respective owners. To the fullest extent
              permitted by law, Dropty shall not be liable for any direct, indirect, or
              consequential losses arising from use of this website or third-party protocols.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              5. Changes &amp; Contact
            </h2>
            <p>
              We may update these Terms periodically. Questions may be submitted via our{' '}
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="text-[#d3f372] underline"
              >
                Contact Page
              </button>
              {APP_CONFIG.contactEmail &&
                !APP_CONFIG.contactEmail.includes('yourdomain.com') &&
                !APP_CONFIG.contactEmail.includes('example.com') && (
                  <>
                    {' '}
                    or at{' '}
                    <span className="font-mono text-[#d3f372]">{APP_CONFIG.contactEmail}</span>
                  </>
                )}
              .
            </p>
          </section>
        </article>
      )}

      {page === 'disclaimer' && (
        <article className="t-card-danger rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <div className="flex items-center gap-2 text-rose-400">
              <ShieldAlert className="h-5 w-5" />
              <span className="t-eyebrow text-rose-400">RISK DISCLAIMER</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Cryptocurrency &amp; Airdrop Risk Disclaimer
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last updated: {lastUpdated}
            </p>
          </header>

          <ul className="space-y-3 text-sm leading-relaxed text-[#cecece]">
            <li>
              <strong className="text-white">Informational Only:</strong> All content on Dropty
              is provided strictly for informational and educational purposes. Nothing on this
              website constitutes financial, investment, legal, or tax advice.
            </li>
            <li>
              <strong className="text-white">No Guaranteed Rewards:</strong> Airdrops, testnets,
              and points programs are never guaranteed to distribute tokens or generate financial
              value.
            </li>
            <li>
              <strong className="text-white">Financial &amp; Technical Risks:</strong>{' '}
              Cryptocurrency activities involve substantial risk, including smart contract bugs,
              network fee loss, token volatility, and protocol discontinuation.
            </li>
            <li>
              <strong className="text-white">Rule Changes &amp; Disappearances:</strong> Projects
              may modify eligibility rules, apply Sybil filtering, delay launches, or shut down at
              any time.
            </li>
            <li>
              <strong className="text-white">Wallet &amp; Transaction Risks:</strong> Connecting
              wallets to external sites and signing blockchain transactions can expose you to
              malicious approvals or asset loss. Always verify what a transaction does before
              signing.
            </li>
            <li>
              <strong className="text-white">Independent Research (DYOR):</strong> Users are solely
              responsible for conducting independent research. Dropty is not responsible for
              losses resulting from third-party projects or protocols.
            </li>
          </ul>
        </article>
      )}
    </main>
  );
}
