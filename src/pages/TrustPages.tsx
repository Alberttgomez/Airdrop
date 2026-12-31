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
      description: 'How NovaDrop researches, verifies, labels, and updates cryptocurrency airdrop listings.',
      path: '/editorial-policy',
    },
    'listing-criteria': {
      title: 'Listing Criteria',
      description: 'Standards and transparency requirements projects must meet to be listed on NovaDrop.',
      path: '/listing-criteria',
    },
    'sponsored-content': {
      title: 'Sponsored Content Policy',
      description: 'How paid placements and sponsored campaigns are labeled and separated from editorial verification.',
      path: '/sponsored-content',
    },
    'corrections-policy': {
      title: 'Corrections Policy',
      description: 'How visitors can report inaccurate campaign details, broken links, or outdated requirements.',
      path: '/corrections-policy',
    },
    'affiliate-disclosure': {
      title: 'Affiliate Disclosure',
      description: 'Transparency statement regarding affiliate links, referral compensation, and editorial independence.',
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
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-5 text-sm leading-relaxed text-[#cecece]">
          <span className="t-eyebrow-lime">TRUST &amp; TRANSPARENCY</span>
          <h1 className="font-display text-3xl font-medium text-white">Editorial Policy</h1>
          <p>
            NovaDrop evaluates airdrop and Web3 reward opportunities using publicly available
            documentation, official announcements, and on-chain verification.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-xs">
            <li>
              <strong>Confirmed vs. Unconfirmed:</strong> We never present speculative or potential
              campaigns as confirmed token distributions.
            </li>
            <li>
              <strong>Verification Dates:</strong> Every listing displays a &ldquo;Last
              Verified&rdquo; date so visitors know when links and statuses were last reviewed.
            </li>
            <li>
              <strong>No Fabricated Claims:</strong> Unannounced token symbols, dates, or reward
              pools are explicitly marked &ldquo;Not announced&rdquo; or &ldquo;Unconfirmed&rdquo;.
            </li>
          </ul>
        </article>
      )}

      {page === 'listing-criteria' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-5 text-sm leading-relaxed text-[#cecece]">
          <span className="t-eyebrow-lime">STANDARDS</span>
          <h1 className="font-display text-3xl font-medium text-white">Listing Criteria</h1>
          <p>
            To be listed on NovaDrop, a campaign or protocol must meet baseline transparency and
            safety criteria:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-xs">
            <li>Verifiable official website and public documentation or social channels.</li>
            <li>Clear description of required user actions and potential gas or capital costs.</li>
            <li>No requirement to share seed phrases, private keys, or deposit funds to &ldquo;unlock&rdquo; rewards.</li>
            <li>Accurate status classification (`ACTIVE`, `UPCOMING`, `CONFIRMED`, `POTENTIAL`, `UNDER REVIEW`, or `ENDED`).</li>
          </ul>
        </article>
      )}

      {page === 'sponsored-content' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-5 text-sm leading-relaxed text-[#cecece]">
          <span className="t-eyebrow-lime">COMMERCIAL TRANSPARENCY</span>
          <h1 className="font-display text-3xl font-medium text-white">
            Sponsored Content Policy
          </h1>
          <p>
            Any paid placement, featured sponsorship, or promotional campaign on NovaDrop is
            explicitly labeled with a visible <strong>SPONSORED</strong> badge.
          </p>
          <p>
            Payment for placement never buys editorial endorsement or a &ldquo;Confirmed&rdquo;
            verification status. Sponsored campaigns remain subject to our safety disclosures and
            risk warnings.
          </p>
        </article>
      )}

      {page === 'corrections-policy' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-5 text-sm leading-relaxed text-[#cecece]">
          <span className="t-eyebrow-lime">ACCURACY</span>
          <h1 className="font-display text-3xl font-medium text-white">Corrections Policy</h1>
          <p>
            Cryptocurrency campaigns evolve rapidly. If you spot an outdated deadline, changed
            requirement, or suspicious lookalike link, please report it immediately through our{' '}
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="text-[#d3f372] underline"
            >
              Contact Page
            </button>{' '}
            under the <strong>Corrections</strong> or <strong>Security Reports</strong> category.
          </p>
          <p>
            Verified corrections are applied promptly and reflected in the listing’s &ldquo;Last
            Updated&rdquo; and &ldquo;Last Verified&rdquo; timestamps.
          </p>
        </article>
      )}

      {page === 'affiliate-disclosure' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-5 text-sm leading-relaxed text-[#cecece]">
          <span className="t-eyebrow-lime">DISCLOSURE</span>
          <h1 className="font-display text-3xl font-medium text-white">
            Affiliate Disclosure
          </h1>
          <p>
            NovaDrop may include referral or affiliate links to third-party tools or platforms in
            the future, from which the site could earn a commission at no extra cost to users.
          </p>
          <p>
            Currently, sample and editorial listings direct users to official project websites
            without hidden affiliate tracking. Any future affiliate links will be clearly
            disclosed in accordance with applicable transparency guidelines.
          </p>
        </article>
      )}
    </main>
  );
}
