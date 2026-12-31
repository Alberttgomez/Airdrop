import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import type { AdSenseSettings } from '../types';
import { usePageMeta } from '../utils/seo';
import { AdSlot } from '../components/AdSlot';

interface InfoPageProps {
  page: 'about' | 'contact' | 'how-airdrops-work';
  adSense: AdSenseSettings;
  onNavigate: (path: string) => void;
}

const CONTACT_CATEGORIES = [
  'General Inquiries',
  'Corrections',
  'Partnerships',
  'Advertising',
  'Security Reports',
] as const;

export function InfoPage({ page, adSense, onNavigate }: InfoPageProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCategory, setContactCategory] = useState<string>(CONTACT_CATEGORIES[0]);
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const metaMap = {
    about: {
      title: 'About Us',
      description:
        'Learn about Dropty, an independent cryptocurrency airdrop discovery and Web3 security research resource.',
      path: '/about',
    },
    contact: {
      title: 'Contact Us',
      description:
        'Contact Dropty for general inquiries, listing corrections, partnerships, advertising, or security reports.',
      path: '/contact',
    },
    'how-airdrops-work': {
      title: 'How Crypto Airdrops Work',
      description:
        'Understand retroactive airdrops, testnets, points programs, and token eligibility criteria.',
      path: '/how-airdrops-work',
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
      setContactError('Please complete all fields with a valid email and message (min 10 chars).');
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
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-5 text-sm leading-relaxed text-[#cecece]">
          <span className="t-eyebrow-lime">ABOUT US</span>
          <h1 className="font-display text-3xl font-medium text-white sm:text-4xl">
            Independent Airdrop Discovery &amp; Research
          </h1>
          <p>
            Dropty is an independent cryptocurrency airdrop discovery and educational resource
            built to help Web3 users find, evaluate, and understand token opportunities across
            multiple blockchain ecosystems.
          </p>
          <p>
            We cover active campaigns, upcoming launches, testnets, points programs, retroactive
            opportunities, DeFi campaigns, and NFT rewards across Layer 1 and Layer 2 networks.
          </p>
          <h2 className="pt-2 font-display text-xl font-medium text-white">
            Transparency &amp; Evaluation
          </h2>
          <p>
            Every listing is researched using public documentation and official channels. We
            explicitly separate confirmed campaigns from potential or unconfirmed opportunities,
            display a &ldquo;Last Verified&rdquo; date, and never request seed phrases, private
            keys, or user funds.
          </p>
        </article>
      )}

      {page === 'how-airdrops-work' && (
        <article className="space-y-8">
          <div className="t-card rounded-2xl p-7 sm:p-10 space-y-5">
            <span className="t-eyebrow-lime">EDUCATIONAL GUIDE</span>
            <h1 className="font-display text-3xl font-medium text-white sm:text-4xl">
              How Cryptocurrency Airdrops Work
            </h1>
            <p className="text-sm leading-relaxed text-[#cecece]">
              Web3 protocols distribute tokens to early testers, liquidity providers, governance
              participants, and community contributors to decentralize ownership and bootstrap
              network adoption.
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
                <h2 className="font-display text-base font-medium text-white">
                  1. Retroactive Airdrops
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9a9a9a]">
                  Projects take a historical snapshot of on-chain activity and reward users who
                  genuinely used the protocol before a token was announced.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#141414] p-5">
                <h2 className="font-display text-base font-medium text-white">
                  2. Testnets &amp; Points Programs
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9a9a9a]">
                  Users test pre-mainnet networks or earn points. Future token conversions are
                  often unconfirmed and never guaranteed.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/safety-guide')}
              className="rounded-full bg-[#d3f372] px-6 py-3 text-xs font-semibold text-[#09090a]"
            >
              Read Airdrop Safety Guide →
            </button>
          </div>
          <AdSlot placementId="guide-inline" adSense={adSense} />
        </article>
      )}

      {page === 'contact' && (
        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6">
          <div>
            <span className="t-eyebrow-lime">GET IN TOUCH</span>
            <h1 className="mt-1 font-display text-3xl font-medium text-white">Contact Us</h1>
            <p className="mt-2 text-sm text-[#9a9a9a]">
              Reach out for general inquiries, listing corrections, partnerships, advertising, or
              security reports using the form below.
              {APP_CONFIG.contactEmail &&
                !APP_CONFIG.contactEmail.includes('yourdomain.com') &&
                !APP_CONFIG.contactEmail.includes('example.com') && (
                  <>
                    {' '}
                    Direct email:{' '}
                    <span className="font-mono text-[#d3f372]">{APP_CONFIG.contactEmail}</span>
                  </>
                )}
            </p>
          </div>

          {contactSent ? (
            <div className="space-y-4 rounded-xl border border-[#d3f372]/40 bg-[#141414] p-6">
              <div className="flex items-center gap-3 text-sm font-medium text-[#d3f372]">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Your message has been validated and recorded locally.</span>
              </div>
              <button
                type="button"
                onClick={() => setContactSent(false)}
                className="rounded-full border border-white/20 px-4 py-2 text-xs text-white"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="t-eyebrow mb-1.5 block">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1.5 block">Email Address *</label>
                  <input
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
                  <label className="t-eyebrow mb-1.5 block">Category *</label>
                  <select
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
                  <label className="t-eyebrow mb-1.5 block">Subject *</label>
                  <input
                    type="text"
                    required
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="t-eyebrow mb-1.5 block">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-3 text-sm text-white focus:border-[#d3f372] focus:outline-none"
                />
              </div>

              {contactError && <p className="text-xs text-rose-400">{contactError}</p>}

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
