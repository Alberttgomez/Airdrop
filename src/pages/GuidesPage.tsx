import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Share2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { EDITORIAL_GUIDES, type EditorialGuide } from '../data/guidesData';
import type { AdSenseSettings, AirdropProject } from '../types';
import { usePageMeta } from '../utils/seo';
import { formatUtcDateTime } from '../utils/date';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { NewsletterBox } from '../components/NewsletterBox';
import { OptimizedImage } from '../components/OptimizedImage';

interface GuidesIndexPageProps {
  onNavigate: (path: string) => void;
}

function GuideCard({
  guide,
  onNavigate,
  stepNumber,
  eager = false,
}: {
  guide: EditorialGuide;
  onNavigate: (path: string) => void;
  stepNumber?: number;
  eager?: boolean;
}) {
  return (
    <article className="t-card flex h-full flex-col justify-between overflow-hidden rounded-2xl transition hover:border-white/25">
      <div>
        <AppLink
          href={guide.path}
          onNavigate={onNavigate}
          className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#141713]"
        >
          {guide.imageUrl ? (
            <OptimizedImage
              src={guide.imageUrl}
              alt={guide.imageAlt || guide.title}
              priority={eager}
              className="transition duration-300 hover:scale-[1.02]"
            />
          ) : null}
          <div className="absolute left-3 top-3 flex items-center gap-2">
            {typeof stepNumber === 'number' && (
              <span className="rounded-full border border-[#d3f372]/50 bg-[#0b0c0b]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#d3f372]">
                Step {stepNumber}
              </span>
            )}
            {guide.isSafety && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-[#0b0c0b]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                Safety
              </span>
            )}
          </div>
        </AppLink>

        <div className="p-5 pb-3 sm:p-6 sm:pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#9a9a9a]">
            <span className="text-[#d3f372]">{guide.group || 'Research Guide'}</span>
            <span>{guide.readTime}</span>
          </div>
          <h3 className="mt-2.5 font-display text-lg font-medium leading-snug text-white sm:text-xl">
            <AppLink
              href={guide.path}
              onNavigate={onNavigate}
              className="hover:text-[#d3f372]"
            >
              {guide.shortTitle}
            </AppLink>
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#cecece]">
            {guide.description}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-white/10 px-5 py-3.5 text-xs sm:px-6">
        <div className="flex flex-col gap-0.5 font-mono text-[10px] text-[#9a9a9a]">
          <AppLink
            href="/author/albert-gomez"
            onNavigate={onNavigate}
            className="text-[#cecece] hover:text-[#d3f372]"
          >
            By {guide.editor}
          </AppLink>
          <span>Updated {formatUtcDateTime(guide.updatedAt)}</span>
        </div>
        <AppLink
          href={guide.path}
          onNavigate={onNavigate}
          className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#d3f372] hover:underline"
        >
          <span>Read</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </AppLink>
      </div>
    </article>
  );
}

export function GuidesIndexPage({ onNavigate }: GuidesIndexPageProps) {
  usePageMeta({
    title: 'Research & Guides — Crypto Basics, ETFs, Airdrops & Safety',
    description:
      'Clear, independent explanations of how Bitcoin and crypto work, how ETFs differ from self-custody, how to stay safe, and how airdrops really operate.',
    canonicalPath: '/research',
  });

  const bySlug = (slug: string) => EDITORIAL_GUIDES.find((g) => g.slug === slug);

  const startHere = [
    bySlug('bitcoin-basics-what-it-is-how-it-works'),
    bySlug('how-to-buy-and-store-bitcoin-safely'),
    bySlug('crypto-glossary-essential-terms'),
  ].filter((g): g is EditorialGuide => Boolean(g));

  const etfGuide = bySlug('crypto-etfs-explained');

  const airdropsAndSafety = [
    bySlug('how-airdrops-work'),
    bySlug('points-testnets-retroactive-airdrops'),
    bySlug('spot-fake-airdrops-and-drainers'),
    bySlug('wallet-safety-checklist'),
  ].filter((g): g is EditorialGuide => Boolean(g));

  const snapshotsGuide = bySlug('how-snapshots-and-eligibility-work');

  return (
    <main className="mx-auto max-w-[1280px] space-y-12 px-5 py-12 sm:px-8 lg:px-12 animate-fade-slide">
      <header className="t-card-lime rounded-2xl p-7 sm:p-10">
        <span className="t-eyebrow-lime">DROPTY RESEARCH</span>
        <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
          Research &amp; Guides
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#cecece]">
          Clear explanations of how crypto works, how to stay safe, and how airdrops really
          operate—written without hype, price predictions, or financial advice.
        </p>
        <p className="mt-3 font-mono text-xs text-[#9a9a9a]">
          By{' '}
          <AppLink
            href="/author/albert-gomez"
            onNavigate={onNavigate}
            className="text-white underline hover:text-[#d3f372]"
          >
            {APP_CONFIG.editorName}
          </AppLink>
        </p>
      </header>

      {/* Start Here — Reading Path */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#d3f372]">
              <Compass className="h-3.5 w-3.5" />
              Start Here
            </span>
            <h2 className="mt-1 font-display text-2xl font-medium text-white">
              New to crypto? Follow this reading path
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#9a9a9a]">3 essential guides</span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {startHere.map((guide, idx) => (
            <GuideCard
              key={guide.slug}
              guide={guide}
              onNavigate={onNavigate}
              stepNumber={idx + 1}
              eager
            />
          ))}
        </div>
      </section>

      {/* Bitcoin & Markets */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#d3f372]">
              <TrendingUp className="h-3.5 w-3.5" />
              Bitcoin &amp; Markets
            </span>
            <h2 className="mt-1 font-display text-2xl font-medium text-white">
              Market structure &amp; institutional products
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {etfGuide && <GuideCard guide={etfGuide} onNavigate={onNavigate} />}

          <div className="t-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#d3f372]">
                Live Data &amp; Reporting
              </span>
              <h3 className="font-display text-2xl font-medium text-white">
                Pair guides with live market data
              </h3>
              <p className="text-sm leading-relaxed text-[#cecece]">
                Track cached prices from CoinGecko alongside our latest Bitcoin and
                institutional news coverage—keeping educational guides grounded in real market
                context.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <AppLink
                href="/markets"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#d3f372] px-5 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
              >
                <span>Open Live Markets</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
              <AppLink
                href="/news?category=Bitcoin"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white hover:border-[#d3f372] hover:text-[#d3f372]"
              >
                <span>Bitcoin News</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* Glossary Banner */}
      <section className="t-card flex flex-col justify-between gap-5 rounded-2xl border border-[#d3f372]/30 bg-gradient-to-r from-[#121710] via-[#0e110d] to-[#141713] p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#d3f372]">
            Reference Dictionary
          </span>
          <h2 className="font-display text-2xl font-medium text-white">
            Crypto Glossary: Every Term in Plain English
          </h2>
          <p className="max-w-2xl text-xs leading-relaxed text-[#cecece] sm:text-sm">
            From <strong className="text-white">Authorized Participant</strong> and{' '}
            <strong className="text-white">Halving</strong> to{' '}
            <strong className="text-white">Drainer</strong>,{' '}
            <strong className="text-white">Seed Phrase</strong>, and{' '}
            <strong className="text-white">TVL</strong>—bookmark our reference guide when you
            run into unfamiliar jargon.
          </p>
        </div>
        <AppLink
          href="/guides/crypto-glossary-essential-terms"
          onNavigate={onNavigate}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#d3f372]"
        >
          <span>Open Glossary</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </AppLink>
      </section>

      {/* Airdrops & Safety */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#d3f372]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Airdrops &amp; Safety
            </span>
            <h2 className="mt-1 font-display text-2xl font-medium text-white">
              Understand campaigns &amp; protect your wallet
            </h2>
          </div>
          <AppLink
            href="/airdrops"
            onNavigate={onNavigate}
            className="font-mono text-xs text-[#d3f372] hover:underline"
          >
            Browse Airdrops →
          </AppLink>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {airdropsAndSafety.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} onNavigate={onNavigate} />
          ))}

          {/* Interactive Safety Simulator Card */}
          <article className="t-card-lime flex h-full flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <AppLink
                href="/safety-guide"
                onNavigate={onNavigate}
                className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#141713]"
              >
                <OptimizedImage
                  src="/research/airdrop-safety-simulator.webp"
                  alt="Split interface illustrating a safe wallet connection contrasted with a suspicious simulated approval warning."
                  className="transition duration-300 hover:scale-[1.02]"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-[#0b0c0b]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  Safety · Interactive
                </span>
              </AppLink>
              <div className="p-5 pb-3 sm:p-6 sm:pb-3">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#9a9a9a]">
                  <span className="text-[#d3f372]">Interactive Lab</span>
                  <span>Educational</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-medium leading-snug text-white sm:text-xl">
                  <AppLink
                    href="/safety-guide"
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    Airdrop Safety Guide &amp; Phishing Simulator
                  </AppLink>
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#cecece]">
                  Compare safe read-only wallet connections against simulated malicious approval
                  prompts. No real funds or wallet connections required.
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-white/10 px-5 py-3.5 text-xs sm:px-6">
              <span className="font-mono text-[10px] text-[#9a9a9a]">No wallet required</span>
              <AppLink
                href="/safety-guide"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 font-semibold text-[#d3f372] hover:underline"
              >
                <span>Open Lab</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
            </div>
          </article>
        </div>

        {snapshotsGuide && (
          <div className="t-card flex flex-col justify-between gap-3 rounded-xl px-5 py-4 sm:flex-row sm:items-center">
            <div className="text-xs text-[#cecece]">
              <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-[#d3f372]">
                Additional Guide
              </span>
              <strong className="text-white">{snapshotsGuide.title}</strong> —{' '}
              {snapshotsGuide.readTime} · Updated {formatUtcDateTime(snapshotsGuide.updatedAt)}
            </div>
            <AppLink
              href={snapshotsGuide.path}
              onNavigate={onNavigate}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#d3f372] hover:underline"
            >
              <span>Read Guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </AppLink>
          </div>
        )}
      </section>

      <NewsletterBox onNavigate={onNavigate} />
    </main>
  );
}

interface GuideDetailPageProps {
  guide: EditorialGuide;
  projects: AirdropProject[];
  adSense: AdSenseSettings;
  onNavigate: (path: string) => void;
}

export function GuideDetailPage({
  guide,
  projects,
  adSense,
  onNavigate,
}: GuideDetailPageProps) {
  const [copied, setCopied] = useState(false);

  const baseUrl = APP_CONFIG.siteUrl.replace(/\/$/, '');

  usePageMeta({
    title: guide.title,
    description: guide.seoDescription || guide.description,
    canonicalPath: guide.path,
    ogType: 'article',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.seoDescription || guide.description,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        image: guide.imageUrl ? `${baseUrl}${guide.imageUrl}` : undefined,
        author: {
          '@type': 'Person',
          name: guide.editor,
          url: `${baseUrl}/author/albert-gomez`,
        },
        editor: {
          '@type': 'Person',
          name: guide.editor,
          url: `${baseUrl}/author/albert-gomez`,
        },
        publisher: { '@type': 'Organization', name: APP_CONFIG.appName, url: baseUrl },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Research', item: `${baseUrl}/research` },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.shortTitle,
            item: `${baseUrl}${guide.path}`,
          },
        ],
      },
    ],
  });

  const relatedProjects = projects.filter(
    (p) => !p.archived && guide.relatedProjectSlugs.includes(p.slug)
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${baseUrl}${guide.path}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <main className="mx-auto max-w-[960px] space-y-8 px-5 py-12 sm:px-8 animate-fade-slide">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AppLink
          href="/research"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#cecece] hover:border-white/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Research &amp; Guides</span>
        </AppLink>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#cecece] hover:border-[#d3f372] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#d3f372]" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" />
              <span>Share Guide</span>
            </>
          )}
        </button>
      </div>

      <article className="t-card overflow-hidden rounded-2xl">
        <div className="space-y-7 p-6 sm:p-10">
          {/* Headline-First Header: Group -> H1 -> Dek -> Byline/Date -> Hero Image */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#b0b5ae]">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#d3f372]/40 bg-[#d3f372]/10 px-3 py-1 text-[#d3f372]">
                <BookOpen className="h-3.5 w-3.5" />
                {guide.group ? guide.group.toUpperCase() : 'RESEARCH GUIDE'}
              </span>
              {guide.isSafety && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  SAFETY
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {guide.readTime}
              </span>
            </div>

            <h1 className="font-display text-[28px] font-medium leading-[1.15] text-white sm:text-4xl">
              {guide.title}
            </h1>
            <p className="text-base leading-relaxed text-[#d8dad6] sm:text-lg">
              {guide.dek || guide.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4 font-mono text-xs text-[#b0b5ae]">
              <span>
                By{' '}
                <AppLink
                  href="/author/albert-gomez"
                  onNavigate={onNavigate}
                  className="text-white underline hover:text-[#d3f372]"
                >
                  {guide.editor}
                </AppLink>
              </span>
              <span>•</span>
              <span>Published {formatUtcDateTime(guide.publishedAt)}</span>
              <span>•</span>
              <span>Updated {formatUtcDateTime(guide.updatedAt)}</span>
            </div>
          </header>

          {guide.imageUrl && (
            <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#141713]">
              <OptimizedImage
                src={guide.imageUrl}
                alt={guide.imageAlt || guide.title}
                priority
              />
              {guide.imageCredit && (
                <figcaption className="px-4 py-2.5 font-mono text-xs text-[#b0b5ae]">
                  {guide.imageAlt} — Credit: {guide.imageCredit}
                </figcaption>
              )}
            </figure>
          )}

          {guide.keyPoints && guide.keyPoints.length > 0 && (
            <section className="rounded-xl border border-[#d3f372]/30 bg-[#121710] p-5 sm:p-6">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#d3f372]">
                Key Points
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#e5e5e5] sm:text-sm">
                {guide.keyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d3f372]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="space-y-8 text-sm leading-relaxed text-[#cecece]">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-xl font-medium text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-[#cecece] sm:text-sm">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {guide.tags && guide.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {guide.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 font-mono text-[10px] text-[#9a9a9a]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {guide.faqs.length > 0 && (
            <section className="space-y-4 border-t border-white/10 pt-6">
              <h2 className="font-display text-xl font-medium text-white">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {guide.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-white/10 bg-[#141414] p-4"
                  >
                    <h3 className="text-sm font-semibold text-white">{faq.question}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9a9a9a]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related Guides, Categories & Listings */}
          <section className="space-y-4 border-t border-white/10 pt-6">
            <h2 className="font-display text-lg font-medium text-white">
              Continue Reading &amp; Related Resources
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {guide.relatedLinks?.map((link) => (
                <AppLink
                  key={link.href}
                  href={link.href}
                  onNavigate={onNavigate}
                  className="rounded-full border border-[#d3f372]/35 bg-[#141414] px-4 py-1.5 text-xs font-medium text-[#d3f372] hover:bg-[#d3f372]/10"
                >
                  {link.label} →
                </AppLink>
              ))}
              {relatedProjects.map((p) => (
                <AppLink
                  key={p.slug}
                  href={`/airdrop/${p.slug}`}
                  onNavigate={onNavigate}
                  className="rounded-full border border-white/20 bg-[#141414] px-4 py-1.5 text-xs text-white hover:border-[#d3f372] hover:text-[#d3f372]"
                >
                  {p.name} →
                </AppLink>
              ))}
            </div>
            <p className="text-[11px] text-[#9a9a9a]">
              Informational only — not financial, investment, or tax advice. Never share seed
              phrases or private keys.
            </p>
          </section>
        </div>
      </article>

      <NewsletterBox compact onNavigate={onNavigate} />

      <AdSlot placementId="guide-inline" adSense={adSense} />
    </main>
  );
}
