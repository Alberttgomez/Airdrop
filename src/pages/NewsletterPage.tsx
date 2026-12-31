import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import type { NewsletterEdition } from '../types';
import { usePageMeta } from '../utils/seo';
import { formatUtcDateTime } from '../utils/date';
import { AppLink } from '../components/AppLink';
import { NewsletterBox } from '../components/NewsletterBox';

interface NewsletterPageProps {
  slug?: string;
  editions: NewsletterEdition[];
  onNavigate: (path: string) => void;
}

export function NewsletterPage({ slug, editions, onNavigate }: NewsletterPageProps) {
  const [unsubEmail, setUnsubEmail] = useState('');
  const [unsubStatus, setUnsubStatus] = useState('');

  const published = editions
    .filter((e) => e.status === 'published')
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const edition = slug ? published.find((e) => e.slug === slug) : undefined;

  usePageMeta({
    title: edition ? edition.title : 'Dropty Briefings & Weekly Crypto Newsletter',
    description: edition
      ? edition.summary
      : 'Subscribe to Dropty Briefings and Dropty Weekly for concise crypto news, live market updates, and verified airdrop research written by Albert Gomez.',
    canonicalPath: slug ? `/newsletter/${slug}` : '/newsletter',
    ogType: edition ? 'article' : 'website',
    noIndex: Boolean(slug && !edition),
  });

  const handleUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unsubEmail.includes('@')) return;
    try {
      const res = await fetch('/api/newsletter/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: unsubEmail.trim() }),
      });
      if (res.ok) {
        setUnsubStatus('Your email has been marked unsubscribed.');
        setUnsubEmail('');
      }
    } catch {
      setUnsubStatus('Unsubscribe endpoint is currently offline.');
    }
  };

  if (slug) {
    if (!edition) {
      return (
        <main className="mx-auto max-w-[960px] px-5 py-20 text-center">
          <h1 className="font-display text-3xl text-white">Edition Not Found</h1>
          <AppLink
            href="/newsletter"
            onNavigate={onNavigate}
            className="mt-6 inline-block rounded-full bg-[#d3f372] px-6 py-3 text-xs font-semibold text-[#09090a]"
          >
            Back to Newsletter Archive
          </AppLink>
        </main>
      );
    }

    return (
      <main className="mx-auto max-w-[960px] space-y-8 px-5 py-12 sm:px-8 animate-fade-slide">
        <AppLink
          href="/newsletter"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#cecece] hover:border-white/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Newsletter Archive</span>
        </AppLink>

        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-8">
          <header className="border-b border-white/10 pb-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9a9a9a]">
              <span className="rounded-full border border-[#d3f372]/40 px-2.5 py-0.5 text-[#d3f372]">
                {edition.format === 'Dropty Daily' ? 'Dropty Briefings' : edition.format}
              </span>
              <span>Published {formatUtcDateTime(edition.publishedAt)}</span>
              <span>•</span>
              <span>
                Written by{' '}
                <AppLink
                  href="/author/albert-gomez"
                  onNavigate={onNavigate}
                  className="text-white underline hover:text-[#d3f372]"
                >
                  {edition.author}
                </AppLink>
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-medium text-white sm:text-4xl">
              {edition.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#cecece]">{edition.summary}</p>
          </header>

          <div className="space-y-6">
            {edition.sections.map((sec) => (
              <section
                key={sec.heading}
                className="rounded-xl border border-white/10 bg-[#141414] p-5 space-y-2.5"
              >
                <h2 className="font-display text-lg font-medium text-white">{sec.heading}</h2>
                <p className="text-sm leading-relaxed text-[#cecece]">{sec.content}</p>
                {sec.links && sec.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {sec.links.map((lk) => (
                      <AppLink
                        key={lk.url}
                        href={lk.url}
                        onNavigate={onNavigate}
                        className="rounded-full border border-white/20 px-3.5 py-1 text-xs text-[#d3f372] hover:border-[#d3f372]"
                      >
                        {lk.label} →
                      </AppLink>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>

        <NewsletterBox compact onNavigate={onNavigate} />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] space-y-12 px-5 py-12 sm:px-8 lg:px-12 animate-fade-slide">
      <NewsletterBox onNavigate={onNavigate} />

      {/* Formats Overview */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="t-card rounded-2xl p-6">
          <span className="t-eyebrow-lime">FORMAT 1 · BRIEFINGS</span>
          <h2 className="mt-2 font-display text-xl font-medium text-white">Dropty Briefings</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#cecece]">
            Concise notes written by Albert Gomez when major verified news or deadlines warrant an
            update (sent in UTC; not guaranteed on a fixed daily schedule) covering BTC, ETH, and
            SOL moves, headlines, and safety alerts.
          </p>
        </div>
        <div className="t-card rounded-2xl p-6">
          <span className="t-eyebrow">FORMAT 2 · WEEKLY DIGEST</span>
          <h2 className="mt-2 font-display text-xl font-medium text-white">Dropty Weekly</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#cecece]">
            A periodic synthesis covering market context, regulatory and protocol developments,
            airdrop research updates, and security highlights—published cleanly to the public
            archive below.
          </p>
        </div>
      </section>

      {/* Complete Sample Edition */}
      {published[0] && (
        <section className="t-card rounded-2xl p-7 sm:p-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <span className="t-eyebrow-lime">SAMPLE EDITION</span>
              <h2 className="mt-1 font-display text-2xl font-medium text-white">
                {published[0].title}
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#9a9a9a]">
              {formatUtcDateTime(published[0].publishedAt)} · By{' '}
              <AppLink
                href="/author/albert-gomez"
                onNavigate={onNavigate}
                className="text-[#d3f372] hover:underline"
              >
                {published[0].author}
              </AppLink>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#cecece]">{published[0].summary}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {published[0].sections.map((sec) => (
              <div
                key={sec.heading}
                className="rounded-xl border border-white/10 bg-[#141414] p-4 space-y-2"
              >
                <h3 className="font-display text-sm font-medium text-[#d3f372]">{sec.heading}</h3>
                <p className="text-xs leading-relaxed text-[#cecece]">{sec.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Public Archive */}
      <section className="space-y-5">
        <div>
          <span className="t-eyebrow-lime">PUBLIC ARCHIVE</span>
          <h2 className="mt-1 font-display text-2xl font-medium text-white">
            Previous Editions
          </h2>
        </div>

        <div
          className={`grid gap-6 ${
            published.length === 1
              ? 'grid-cols-1'
              : published.length === 3
                ? 'md:grid-cols-3'
                : 'md:grid-cols-2'
          }`}
        >
          {published.map((ed) => (
            <article key={ed.id} className="t-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#b0b5ae]">
                  <span className="text-[#d3f372]">
                    {ed.format === 'Dropty Daily' ? 'Dropty Briefings' : ed.format}
                  </span>
                  <span>{formatUtcDateTime(ed.publishedAt)}</span>
                </div>
                <h3 className="mt-3 line-clamp-3 font-display text-xl font-medium text-white">
                  <AppLink
                    href={`/newsletter/${ed.slug}`}
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    {ed.title}
                  </AppLink>
                </h3>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[#d8dad6]">{ed.summary}</p>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <AppLink
                  href={`/newsletter/${ed.slug}`}
                  onNavigate={onNavigate}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#d3f372] hover:underline"
                >
                  <span>Read Edition</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Unsubscribe Section */}
      <section className="t-card rounded-2xl p-6">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <Mail className="h-4 w-4 text-[#9a9a9a]" />
          <span>Manage / Unsubscribe</span>
        </div>
        <p className="mt-1 text-xs text-[#9a9a9a]">
          Want to stop receiving Dropty emails? Enter your email below to unsubscribe immediately.
        </p>
        <form onSubmit={handleUnsubscribe} className="mt-4 max-w-md space-y-2">
          <label htmlFor="unsub-email" className="block text-xs font-medium text-[#d8dad6]">
            Email address
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="unsub-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              value={unsubEmail}
              onChange={(e) => setUnsubEmail(e.target.value)}
              placeholder="your@email.com"
              className="min-h-[48px] flex-1 rounded-full border border-white/20 bg-[#141414] px-4 py-2 text-sm text-white placeholder-[#b0b5ae] focus:border-[#d3f372] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[48px] rounded-full border border-white/25 px-5 py-2 text-sm font-medium text-white transition hover:border-rose-400"
            >
              Unsubscribe
            </button>
          </div>
        </form>
        {unsubStatus && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-[#d3f372]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{unsubStatus}</span>
          </p>
        )}
      </section>
    </main>
  );
}
