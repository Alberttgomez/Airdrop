import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock, Share2 } from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { EDITORIAL_GUIDES, type EditorialGuide } from '../data/guidesData';
import type { AdSenseSettings, AirdropProject } from '../types';
import { usePageMeta } from '../utils/seo';
import { formatUtcDate } from '../utils/date';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';

interface GuidesIndexPageProps {
  onNavigate: (path: string) => void;
}

export function GuidesIndexPage({ onNavigate }: GuidesIndexPageProps) {
  usePageMeta({
    title: 'Crypto Airdrop & Wallet Safety Guides',
    description:
      'Original beginner-friendly guides explaining how crypto airdrops work, how to spot wallet drainers, wallet safety checklists, points programs, and snapshots.',
    canonicalPath: '/guides',
  });

  return (
    <main className="mx-auto max-w-[1280px] space-y-10 px-5 py-12 sm:px-8 lg:px-12 animate-fade-slide">
      <header className="t-card-lime rounded-2xl p-7 sm:p-10">
        <span className="t-eyebrow-lime">EDITORIAL LIBRARY</span>
        <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
          Airdrop &amp; Web3 Safety Guides
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#cecece]">
          Plain-English, independent guides covering how airdrops work, how to protect your
          wallets, and how to separate confirmed token distributions from speculative points
          campaigns.
        </p>
        <p className="mt-3 font-mono text-xs text-[#9a9a9a]">
          Edited by{' '}
          <AppLink
            href="/author/albert-gomez"
            onNavigate={onNavigate}
            className="text-white underline hover:text-[#d3f372]"
          >
            {APP_CONFIG.editorName}
          </AppLink>
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EDITORIAL_GUIDES.map((guide) => (
          <article key={guide.slug} className="t-card flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <div className="flex aspect-[16/9] w-full flex-col justify-end border-b border-white/10 bg-gradient-to-br from-[#141a12] via-[#0e110d] to-[#192014] p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#d3f372]">
                  Dropty Research Guide
                </span>
                <span className="mt-1 font-display text-lg font-medium leading-snug text-white">
                  {guide.shortTitle}
                </span>
              </div>
              <div className="p-6 pb-3">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#9a9a9a]">
                  <span className="text-[#d3f372]">{guide.readTime}</span>
                  <span>Updated {formatUtcDate(guide.updatedAt)}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-medium text-white">
                  <AppLink
                    href={guide.path}
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    {guide.title}
                  </AppLink>
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#cecece]">{guide.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-xs">
              <AppLink
                href="/author/albert-gomez"
                onNavigate={onNavigate}
                className="font-mono text-[11px] text-[#9a9a9a] hover:text-[#d3f372]"
              >
                By {guide.editor}
              </AppLink>
              <AppLink
                href={guide.path}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 font-semibold text-[#d3f372] hover:underline"
              >
                <span>Read Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
            </div>
          </article>
        ))}

        {/* Interactive Safety Guide Card */}
        <article className="t-card-lime flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#9a9a9a]">
              <span className="text-[#d3f372]">Interactive Lab</span>
              <span>Safety</span>
            </div>
            <h2 className="mt-3 font-display text-xl font-medium text-white">
              <AppLink
                href="/safety-guide"
                onNavigate={onNavigate}
                className="hover:text-[#d3f372]"
              >
                Airdrop Safety Guide &amp; Phishing Simulator
              </AppLink>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#cecece]">
              Compare safe read-only wallet connections against simulated malicious approval
              prompts before interacting with any Web3 site.
            </p>
          </div>
          <div className="mt-6 border-t border-white/10 pt-4">
            <AppLink
              href="/safety-guide"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d3f372] hover:underline"
            >
              <span>Open Safety Guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </AppLink>
          </div>
        </article>
      </section>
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
    description: guide.description,
    canonicalPath: guide.path,
    ogType: 'article',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        author: { '@type': 'Person', name: guide.editor, url: `${baseUrl}/about` },
        editor: { '@type': 'Person', name: guide.editor, url: `${baseUrl}/about` },
        publisher: { '@type': 'Organization', name: APP_CONFIG.appName, url: baseUrl },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${baseUrl}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: `${baseUrl}${guide.path}` },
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
          href="/guides"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#cecece] hover:border-white/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Guides</span>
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

      <article className="t-card rounded-2xl p-7 sm:p-10 space-y-8">
        <header className="border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#9a9a9a]">
            <span className="inline-flex items-center gap-1 text-[#d3f372]">
              <BookOpen className="h-3.5 w-3.5" />
              EDITORIAL GUIDE
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
            <span>•</span>
            <span>Published {formatUtcDate(guide.publishedAt)}</span>
            <span>•</span>
            <span>Updated {formatUtcDate(guide.updatedAt)}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-white sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#cecece]">{guide.description}</p>
          <p className="mt-3 font-mono text-[11px] text-[#9a9a9a]">
            By{' '}
            <AppLink
              href="/author/albert-gomez"
              onNavigate={onNavigate}
              className="text-white underline hover:text-[#d3f372]"
            >
              {guide.editor}
            </AppLink>
          </p>
        </header>

        <div className="space-y-8 text-sm leading-relaxed text-[#cecece]">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl font-medium text-white">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-[#cecece]">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Visible FAQs */}
        {guide.faqs.length > 0 && (
          <section className="border-t border-white/10 pt-6 space-y-4">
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
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9a9a9a]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Listings & Safety Guide Links */}
        <section className="border-t border-white/10 pt-6 space-y-4">
          <h2 className="font-display text-lg font-medium text-white">
            Related Listings &amp; Resources
          </h2>
          <div className="flex flex-wrap gap-2.5">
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
            <AppLink
              href="/safety-guide"
              onNavigate={onNavigate}
              className="rounded-full border border-[#d3f372]/40 bg-[#141414] px-4 py-1.5 text-xs font-medium text-[#d3f372] hover:bg-[#d3f372]/10"
            >
              Interactive Airdrop Safety Guide →
            </AppLink>
          </div>
          <p className="text-[11px] text-[#9a9a9a]">
            Informational only — not financial, investment, or tax advice. Never share seed
            phrases or private keys.
          </p>
        </section>
      </article>

      <AdSlot placementId="guide-inline" adSense={adSense} />
    </main>
  );
}
