import { APP_CONFIG } from '../config/env';
import { AppLink } from '../components/AppLink';
import { usePageMeta } from '../utils/seo';

interface TrustPageProps {
  page:
    | 'editorial-policy'
    | 'listing-criteria'
    | 'sponsored-content'
    | 'corrections-policy'
    | 'affiliate-disclosure';
  onNavigate: (path: string) => void;
}

export function TrustPage({ page, onNavigate }: TrustPageProps) {
  const metaMap = {
    'editorial-policy': {
      title: 'Editorial Policy',
      description:
        'How Dropty selects, verifies, labels, and updates cryptocurrency airdrop and Web3 campaign listings.',
      path: '/editorial-policy',
    },
    'listing-criteria': {
      title: 'Listing Criteria',
      description:
        'Inclusion and rejection standards projects must meet to be listed on Dropty.',
      path: '/listing-criteria',
    },
    'sponsored-content': {
      title: 'Sponsored Content Policy',
      description:
        'How paid placements and sponsored campaigns are disclosed and kept separate from editorial verification.',
      path: '/sponsored-content',
    },
    'corrections-policy': {
      title: 'Corrections Policy',
      description:
        'How readers can report inaccurate campaign details, dead links, or changed requirements on Dropty.',
      path: '/corrections-policy',
    },
    'affiliate-disclosure': {
      title: 'Affiliate Disclosure',
      description:
        'How Dropty handles affiliate or referral links, editorial independence, and official project destinations.',
      path: '/affiliate-disclosure',
    },
  }[page];

  usePageMeta({
    title: metaMap.title,
    description: metaMap.description,
    canonicalPath: metaMap.path,
  });

  return (
    <main className="mx-auto max-w-[960px] px-5 py-14 sm:px-8 animate-fade-slide">
      {page === 'editorial-policy' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">TRUST &amp; VERIFICATION</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Editorial Policy
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last verified: 30 Dec 2026 · Editor:{' '}
              <AppLink href="/about" onNavigate={onNavigate} className="text-white underline hover:text-[#d3f372]">
                {APP_CONFIG.editorName}
              </AppLink>
            </p>
          </header>

          <p>
            Dropty publishes independent informational profiles on cryptocurrency airdrops,
            testnets, points programs, and Web3 reward campaigns. Our goal is to help readers
            understand what a project has actually announced versus what remains community
            speculation.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              1. Source Priority &amp; Verification
            </h2>
            <p>
              We verify campaign details against official project websites, documentation, official
              blogs, and official social announcements wherever those sources are linked on the
              listing page. Aggregators and community discussions are used only for initial
              discovery—never as standalone proof of a confirmed token distribution.
            </p>
            <p>
              When an aggregator or secondary report contradicts an official project document, the
              official source takes precedence and we explicitly note the discrepancy on the
              project page.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              2. Reward &amp; Status Transparency
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-xs">
              <li>
                <strong>Confirmed:</strong> Used only when the project has officially published a
                token distribution, pool, or reward program.
              </li>
              <li>
                <strong>Points Only / Unconfirmed / No Reward Announced:</strong> Used when a
                project distributes non-token points or has not officially confirmed an airdrop.
                Points are never described as guaranteed tokens or income.
              </li>
              <li>
                <strong>Ended Campaigns:</strong> Closed snapshots and ended rounds are clearly
                marked <code>ENDED</code> with primary participation buttons disabled so readers do
                not connect wallets expecting closed rewards.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              3. Honest &ldquo;Last verified&rdquo; Dates
            </h2>
            <p>
              Every listing displays a <strong>Last verified</strong> date reflecting the most
              recent date on which our editorial review checked its official links, status, and
              key terms. We never backdate or stagger verification timestamps artificially.
            </p>
          </section>
        </article>
      )}

      {page === 'listing-criteria' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">EDITORIAL STANDARDS</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Listing Criteria
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last verified: 30 Dec 2026 · Editor:{' '}
              <AppLink href="/about" onNavigate={onNavigate} className="text-white underline hover:text-[#d3f372]">
                {APP_CONFIG.editorName}
              </AppLink>
            </p>
          </header>

          <p>
            Not every cryptocurrency campaign or social quest qualifies for publication on Dropty.
            We apply consistent inclusion and rejection criteria to protect readers from low-value
            or fraudulent promotions.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Selection Criteria (What We Look For)
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-xs">
              <li>
                <strong>Verifiable Official Presence:</strong> An active official domain, public
                documentation or announcement channel, and clear product scope.
              </li>
              <li>
                <strong>Documented Participation Path:</strong> Clear, reproducible steps (such as
                testnet usage, on-chain interaction, or points tracking) where costs and risks can
                be honestly explained.
              </li>
              <li>
                <strong>Meaningful Utility or Ecosystem Relevance:</strong> Active testnets, Layer
                1/Layer 2 protocols, DeFi infrastructure, or verifiable Web3 applications rather than
                empty engagement-farming pages.
              </li>
              <li>
                <strong>Transparent Restrictions:</strong> Disclosed geographic blocks, KYC
                requirements, or lockups where published by the project.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Rejection &amp; Removal Criteria
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-xs">
              <li>Any site requesting seed phrases, private keys, or wallet recovery files.</li>
              <li>Campaigns demanding an upfront deposit to &ldquo;unlock&rdquo; a supposed free airdrop.</li>
              <li>Suspected wallet drainers, impersonator domains, or unverified lookalike claim portals.</li>
              <li>Projects promising guaranteed financial returns or fixed profit percentages.</li>
              <li>Expired or abandoned campaigns are marked <code>ENDED</code> or archived rather than left misleadingly active.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Editorial Independence &amp; Corrections
            </h2>
            <p>
              Inclusion on Dropty is never an endorsement or financial recommendation. Readers can
              request reviews, status updates, or removals at any time via our{' '}
              <AppLink href="/contact" onNavigate={onNavigate} className="text-[#d3f372] underline">
                Contact page
              </AppLink>{' '}
              or read our{' '}
              <AppLink
                href="/corrections-policy"
                onNavigate={onNavigate}
                className="text-[#d3f372] underline"
              >
                Corrections Policy
              </AppLink>
              .
            </p>
          </section>
        </article>
      )}

      {page === 'sponsored-content' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">COMMERCIAL TRANSPARENCY</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Sponsored Content Policy
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last verified: 30 Dec 2026 · Editor:{' '}
              <AppLink href="/about" onNavigate={onNavigate} className="text-white underline hover:text-[#d3f372]">
                {APP_CONFIG.editorName}
              </AppLink>
            </p>
          </header>

          <p>
            Dropty may accept paid placements or sponsorships in the future to help fund
            independent research and site operations. Whenever sponsored content appears on the
            platform, strict separation and disclosure rules apply.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              1. Mandatory Labeling
            </h2>
            <p>
              Every paid placement, featured sponsorship, or commercial listing is clearly marked
              with a visible <strong>SPONSORED</strong> badge on both directory cards and detail
              pages, and outbound sponsored links carry <code>rel=&quot;nofollow sponsored&quot;</code>{' '}
              attributes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              2. Strict Editorial Independence
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-xs">
              <li>Payment never buys a &ldquo;Confirmed&rdquo; reward label or bypasses our Listing Criteria.</li>
              <li>Sponsored projects remain subject to full risk warnings, geographic restriction notes, and contradiction disclosures.</li>
              <li>We reject sponsorship inquiries from projects showing phishing indicators, undisclosed custody traps, or guaranteed-profit claims.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              3. Reporting Concerns
            </h2>
            <p>
              If you believe a listing or placement violates this policy, please report it via our{' '}
              <AppLink href="/contact" onNavigate={onNavigate} className="text-[#d3f372] underline">
                Contact page
              </AppLink>
              .
            </p>
          </section>
        </article>
      )}

      {page === 'corrections-policy' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">ACCURACY &amp; UPDATES</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Corrections Policy
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last verified: 30 Dec 2026 · Editor:{' '}
              <AppLink href="/about" onNavigate={onNavigate} className="text-white underline hover:text-[#d3f372]">
                {APP_CONFIG.editorName}
              </AppLink>
            </p>
          </header>

          <p>
            Web3 campaigns change frequently: snapshots close, rules evolve, domains migrate, and
            new security advisories emerge. Keeping listings accurate is a core priority.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              How to Request a Correction
            </h2>
            <p>
              If you find an outdated deadline, inaccurate requirement, broken URL, or suspicious
              lookalike link, email{' '}
              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="font-mono text-[#d3f372] underline"
              >
                {APP_CONFIG.contactEmail}
              </a>{' '}
              ({APP_CONFIG.editorName}) or submit a report through our{' '}
              <AppLink href="/contact" onNavigate={onNavigate} className="text-[#d3f372] underline">
                Contact page
              </AppLink>{' '}
              using the <strong>Corrections</strong> or <strong>Safety Reports</strong> category
              and include the official source URL supporting the update.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              How Verified Updates Are Applied
            </h2>
            <p>
              Once verified against official project documentation or announcements, we update the
              listing status, dates, or warnings and refresh its <strong>Last verified</strong>{' '}
              timestamp. Significant changes (such as early closures or security incidents) are
              also noted in the Latest Updates feed.
            </p>
          </section>
        </article>
      )}

      {page === 'affiliate-disclosure' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">TRANSPARENCY DISCLOSURE</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Affiliate Disclosure
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Last verified: 30 Dec 2026 · Editor:{' '}
              <AppLink href="/about" onNavigate={onNavigate} className="text-white underline hover:text-[#d3f372]">
                {APP_CONFIG.editorName}
              </AppLink>
            </p>
          </header>

          <p>
            Dropty is an independent informational platform covering cryptocurrency airdrops,
            testnets, and Web3 safety. To support ongoing research, hosting, and editorial
            maintenance, Dropty may earn a commission or referral fee if you interact with certain
            outbound links or third-party services marked accordingly, at no additional cost to
            you.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              1. Editorial Independence
            </h2>
            <p>
              Potential affiliate commissions never influence whether a project is listed, how it
              is ranked, its campaign status, or its reward verification label. Confirmed,
              unconfirmed, points-only, and ended classifications are determined strictly by
              verifiable official evidence.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              2. Sponsored Content &amp; Official Links
            </h2>
            <p>
              Any paid placement is labeled separately as <strong>SPONSORED</strong> under our{' '}
              <AppLink
                href="/sponsored-content"
                onNavigate={onNavigate}
                className="text-[#d3f372] underline"
              >
                Sponsored Content Policy
              </AppLink>
              . Direct official project websites and documentation links remain clearly available
              on every listing page so readers can always navigate directly to primary sources.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              3. Advertising
            </h2>
            <p>
              In addition to any future affiliate partnerships, Dropty may display third-party
              advertisements (such as Google AdSense) in clearly labeled advertising containers
              separate from navigation and participation controls.
            </p>
          </section>
        </article>
      )}
    </main>
  );
}
