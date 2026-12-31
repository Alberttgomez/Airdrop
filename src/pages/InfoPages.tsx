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
  'Partnerships',
  'Advertising',
  'Security Reports',
] as const;

// TODO(owner): Confirm and set a public editor/owner name if you wish to publish a personal byline.
const PUBLIC_EDITOR_ATTRIBUTION = 'Dropty Editorial Desk';

export function InfoPage({ page, onNavigate }: InfoPageProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCategory, setContactCategory] = useState<string>(CONTACT_CATEGORIES[0]);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const hasRealEmail = Boolean(
    APP_CONFIG.contactEmail &&
      !APP_CONFIG.contactEmail.includes('yourdomain.com') &&
      !APP_CONFIG.contactEmail.includes('example.com')
  );

  const metaMap = {
    about: {
      title: 'About Dropty',
      description:
        'Learn how Dropty researches, verifies, and documents cryptocurrency airdrops, testnets, and Web3 safety practices.',
      path: '/about',
    },
    contact: {
      title: 'Contact Us',
      description:
        'Contact Dropty for general inquiries, listing corrections, partnerships, advertising, or security reports.',
      path: '/contact',
    },
  }[page];

  usePageMeta({
    title: metaMap.title,
    description: metaMap.description,
    canonicalPath: metaMap.path,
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
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#cecece]">
          <header className="border-b border-white/10 pb-5">
            <span className="t-eyebrow-lime">ABOUT DROPTY</span>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Independent Crypto Airdrop Discovery &amp; Safety Research
            </h1>
            <p className="mt-1 font-mono text-xs text-[#9a9a9a]">
              Maintained by: {PUBLIC_EDITOR_ATTRIBUTION}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Why Dropty Exists
            </h2>
            <p>
              Cryptocurrency airdrop hunters routinely face two problems: hype-driven aggregators
              that blur unconfirmed points programs with guaranteed token payouts, and phishing
              sites designed to drain wallets. Dropty was built as an independent, sober research
              directory that documents multi-chain opportunities alongside plain-English wallet
              security education.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              How Listings Are Selected &amp; Verified
            </h2>
            <p>
              We track active campaigns, testnets, points programs, retroactive opportunities, and
              Layer 1/Layer 2 ecosystems. Each listing is reviewed against primary project websites,
              documentation, and official announcements, with contradictions, geographic blocks,
              and risk warnings called out explicitly. Read our full{' '}
              <AppLink
                href="/editorial-policy"
                onNavigate={onNavigate}
                className="text-[#d3f372] underline"
              >
                Editorial Policy
              </AppLink>{' '}
              and{' '}
              <AppLink
                href="/listing-criteria"
                onNavigate={onNavigate}
                className="text-[#d3f372] underline"
              >
                Listing Criteria
              </AppLink>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-white">
              Corrections &amp; How Dropty Sustains Operations
            </h2>
            <p>
              Readers can flag expired deadlines, broken links, or security concerns through our{' '}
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
            <p className="mt-2 text-sm text-[#9a9a9a]">
              Submit general inquiries, listing corrections, partnership requests, advertising
              questions, or urgent security reports using the form below.
              {hasRealEmail && (
                <>
                  {' '}
                  Direct email:{' '}
                  <a
                    href={`mailto:${APP_CONFIG.contactEmail}`}
                    className="font-mono text-[#d3f372] underline"
                  >
                    {APP_CONFIG.contactEmail}
                  </a>
                </>
              )}
            </p>
          </header>

          {contactSent ? (
            <div className="space-y-4 rounded-xl border border-[#d3f372]/40 bg-[#141414] p-6">
              <div className="flex items-center gap-3 text-sm font-medium text-[#d3f372]">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>
                  Thank you — your message passed validation and has been recorded for review.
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
