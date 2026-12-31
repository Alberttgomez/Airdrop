import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { AppLink } from '../components/AppLink';
import { usePageMeta } from '../utils/seo';

interface InfoPageProps {
  page: 'about' | 'contact';
  onNavigate: (path: string) => void;
}

const CONTACT_CATEGORIES = [
  'General Inquiries',
  'Corrections',
  'Listing Updates',
  'Safety Reports',
  'Business Inquiries',
] as const;

export function InfoPage({ page, onNavigate }: InfoPageProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCategory, setContactCategory] = useState<string>(CONTACT_CATEGORIES[0]);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const baseUrl = APP_CONFIG.siteUrl.replace(/\/$/, '');

  const metaMap = {
    about: {
      title: 'About Dropty',
      description:
        'Learn about Dropty, founded and edited by Albert Gomez to provide transparent cryptocurrency airdrop tracking and Web3 wallet safety research.',
      path: '/about',
    },
    contact: {
      title: 'Contact Us',
      description:
        'Contact Albert Gomez at Dropty for corrections, listing updates, safety reports, and business inquiries.',
      path: '/contact',
    },
  }[page];

  usePageMeta({
    title: metaMap.title,
    description: metaMap.description,
    canonicalPath: metaMap.path,
    structuredData:
      page === 'about'
        ? {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Dropty',
            url: `${baseUrl}/about`,
            mainEntity: {
              '@type': 'Person',
              name: APP_CONFIG.editorName,
              jobTitle: 'Founder and Editor',
              email: APP_CONFIG.contactEmail,
              url: `${baseUrl}/about`,
            },
          }
        : undefined,
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !contactName.trim() ||
      !contactEmail.includes('@') ||
      !contactSubject.trim() ||
      contactMessage.trim().length < 10
    ) {
      setContactError(
        'Please complete all required fields with a valid email address and a message of at least 10 characters.'
      );
      return;
    }
    setContactError('');
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactSubject('');
    setContactMessage('');
  };

  return (
    <main className="mx-auto max-w-[960px] space-y-8 px-5 py-14 sm:px-8 animate-fade-slide">
      {page === 'about' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-7 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-6">
            <span className="t-eyebrow-lime">ABOUT DROPTY</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Independent Crypto Media, Market Intelligence &amp; Airdrop Research
            </h1>
          </header>

          {/* Founder & Editor Identity Section */}
          <section className="flex flex-col gap-5 rounded-2xl border border-[#d3f372]/30 bg-[#141414] p-6 sm:flex-row sm:items-start">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d3f372]/50 bg-[#0b0c0b] font-display text-xl font-bold text-[#d3f372]"
              aria-hidden="true"
            >
              AG
            </div>
            <div className="space-y-2">
              <div>
                <h2 className="font-display text-xl font-medium text-white">
                  {APP_CONFIG.editorName}
                </h2>
                <p className="font-mono text-xs text-[#d3f372]">Founder &amp; Editor of Dropty</p>
              </div>
              <p className="text-xs leading-relaxed text-[#cecece] sm:text-sm">
                Dropty is founded and edited by {APP_CONFIG.editorName}, who is responsible for
                selecting listings, checking official project sources, distinguishing confirmed
                rewards from speculative or points-only campaigns, updating campaign statuses, and
                handling reader corrections.
              </p>
              <p className="text-xs text-[#9a9a9a]">
                Direct contact:{' '}
                <a
                  href={`mailto:${APP_CONFIG.contactEmail}`}
                  className="font-mono text-[#d3f372] underline hover:text-[#e1f99a]"
                >
                  {APP_CONFIG.contactEmail}
                </a>
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Why Dropty Exists
            </h2>
            <p>
              Dropty is an independent cryptocurrency media and intelligence platform covering
              source-verified crypto news, live market data, briefings, and airdrop research.
              Readers routinely face two problems online: hype-driven aggregators that blur
              speculative points programs with guaranteed payouts, and unverified links that put
              wallets at risk. Dropty publishes plain-English reporting, primary-source links, and
              safety guidance without profit promises.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              What Dropty Covers
            </h2>
            <p>
              Dropty publishes independent reporting and reference guides across four pillars:
              crypto news (Bitcoin, Ethereum, DeFi, Security, Blockchain Technology, and Funding and
              Investments), live USD market data powered by CoinGecko, curated email briefings, and
              transparent airdrop research spanning testnets, points programs, and retroactive
              opportunities.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Verification &amp; Editorial Standards
            </h2>
            <p>
              Every article separates confirmed facts, primary documents, company-reported figures,
              and secondary press coverage. Where information is unconfirmed or a tracker uses a
              distinct methodology, we state that explicitly and never upgrade proposals, staff
              statements, or preliminary court orders into final rules. All reporting is strictly
              informational—no financial advice, no price predictions presented as fact, and no
              guaranteed-profit claims.
            </p>
            <p>
              See our{' '}
              <AppLink
                href="/editorial-policy"
                onNavigate={onNavigate}
                className="text-[#d3f372] underline"
              >
                Editorial Policy
              </AppLink>{' '}
              and{' '}
              <AppLink
                href="/author/albert-gomez"
                onNavigate={onNavigate}
                className="text-[#d3f372] underline"
              >
                Albert Gomez’s Author Archive
              </AppLink>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              How Airdrop Listings Are Evaluated
            </h2>
            <p>
              We review every airdrop listing against official project websites, documentation, and
              announcements, calling out costs, geographic restrictions, and risks. Crucially,
              &ldquo;listing verified&rdquo; confirms the official links and stated rules—it never
              implies a guaranteed token or payout. Review our{' '}
              <AppLink
                href="/listing-criteria"
                onNavigate={onNavigate}
                className="text-[#d3f372] underline"
              >
                Listing Criteria
              </AppLink>{' '}
              for full details.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Corrections &amp; Revenue Model
            </h2>
            <p>
              Readers can flag expired deadlines, broken links, or security concerns directly by
              emailing{' '}
              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="font-mono text-[#d3f372] underline"
              >
                {APP_CONFIG.contactEmail}
              </a>{' '}
              or using our{' '}
              <AppLink href="/contact" onNavigate={onNavigate} className="text-[#d3f372] underline">
                Contact page
              </AppLink>
              . To fund site infrastructure and ongoing research, Dropty may display non-intrusive
              advertising (such as Google AdSense) and may use clearly disclosed affiliate or
              sponsored placements in the future. Commercial revenue never influences verification
              statuses or safety warnings.
            </p>
          </section>
        </article>
      )}

      {page === 'contact' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">GET IN TOUCH</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white">Contact Us</h1>
            <p className="mt-2 text-sm leading-relaxed text-[#cecece]">
              Reach out to{' '}
              <AppLink href="/about" onNavigate={onNavigate} className="text-white underline hover:text-[#d3f372]">
                {APP_CONFIG.editorName}
              </AppLink>{' '}
              for corrections, listing updates, safety reports, and business inquiries.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#d3f372]/30 bg-[#141414] px-4 py-3 text-xs">
              <Mail className="h-4 w-4 shrink-0 text-[#d3f372]" />
              <span className="text-[#cecece]">Direct email:</span>
              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="font-mono font-medium text-[#d3f372] underline hover:text-[#e1f99a]"
              >
                {APP_CONFIG.contactEmail}
              </a>
            </div>
          </header>

          {contactSent ? (
            <div className="space-y-4 rounded-xl border border-[#d3f372]/40 bg-[#141414] p-6">
              <div className="flex items-center gap-3 text-sm font-medium text-[#d3f372]">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>
                  Thank you — your message passed validation. For urgent corrections or safety
                  reports, you can also email{' '}
                  <a href={`mailto:${APP_CONFIG.contactEmail}`} className="underline">
                    {APP_CONFIG.contactEmail}
                  </a>{' '}
                  directly.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setContactSent(false)}
                className="rounded-full border border-white/20 px-4 py-2 text-xs text-white hover:border-white/50"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="t-eyebrow mb-1.5 block">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="t-eyebrow mb-1.5 block">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-category" className="t-eyebrow mb-1.5 block">
                    Category *
                  </label>
                  <select
                    id="contact-category"
                    value={contactCategory}
                    onChange={(e) => setContactCategory(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                  >
                    {CONTACT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-subject" className="t-eyebrow mb-1.5 block">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="t-eyebrow mb-1.5 block">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                />
              </div>

              {contactError && (
                <p role="alert" className="text-xs text-rose-400">
                  {contactError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#d3f372] px-6 py-3 text-sm font-semibold text-[#09090a] hover:bg-[#e1f99a]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </article>
      )}
    </main>
  );
}
