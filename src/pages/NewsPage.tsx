import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Newspaper,
  Search,
  Share2,
} from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { NEWS_CATEGORIES } from '../data/newsData';
import type { AdSenseSettings, NewsArticle } from '../types';
import { usePageMeta } from '../utils/seo';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { NewsletterBox } from '../components/NewsletterBox';

interface NewsPageProps {
  slug?: string;
  articles: NewsArticle[];
  adSense: AdSenseSettings;
  onNavigate: (path: string) => void;
}

export function NewsPage({ slug, articles, adSense, onNavigate }: NewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const published = useMemo(
    () =>
      articles
        .filter((a) => a.status === 'published')
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [articles]
  );

  const article = useMemo(
    () => (slug ? published.find((a) => a.slug === slug) : undefined),
    [slug, published]
  );

  const baseUrl = APP_CONFIG.siteUrl.replace(/\/$/, '');

  usePageMeta({
    title: article ? article.seoTitle : 'Crypto News & Market Briefings',
    description: article
      ? article.metaDescription
      : 'Original, source-verified cryptocurrency news covering DeFi, Ethereum, Solana, Layer 2s, funding, and Web3 security.',
    canonicalPath: slug ? `/news/${slug}` : '/news',
    ogType: article ? 'article' : 'website',
    noIndex: Boolean(slug && !article),
    structuredData: article
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: article.headline,
            description: article.metaDescription,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt || article.publishedAt,
            author: { '@type': 'Person', name: article.author, url: `${baseUrl}/about` },
            publisher: {
              '@type': 'Organization',
              name: APP_CONFIG.appName,
              url: baseUrl,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'News', item: `${baseUrl}/news` },
              {
                '@type': 'ListItem',
                position: 3,
                name: article.headline,
                item: `${baseUrl}/news/${article.slug}`,
              },
            ],
          },
        ]
      : undefined,
  });

  // Individual Article Page
  if (slug) {
    if (!article) {
      return (
        <main className="mx-auto max-w-[960px] px-5 py-20 text-center">
          <h1 className="font-display text-3xl text-white">Article Not Found</h1>
          <AppLink
            href="/news"
            onNavigate={onNavigate}
            className="mt-6 inline-block rounded-full bg-[#d3f372] px-6 py-3 text-xs font-semibold text-[#09090a]"
          >
            Back to News
          </AppLink>
        </main>
      );
    }

    const related = published
      .filter((a) => a.id !== article.id)
      .slice(0, 3);

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(`${baseUrl}/news/${article.slug}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Ignore clipboard errors
      }
    };

    return (
      <main className="mx-auto max-w-[960px] space-y-8 px-5 py-12 sm:px-8 animate-fade-slide">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AppLink
            href="/news"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#cecece] hover:border-white/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Crypto News</span>
          </AppLink>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs text-[#cecece] hover:border-[#d3f372] hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#d3f372]" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>Share Article</span>
              </>
            )}
          </button>
        </div>

        <article className="t-card rounded-2xl p-7 sm:p-10 space-y-6">
          <header className="border-b border-white/10 pb-6">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[#9a9a9a]">
              <span className="rounded-full border border-[#d3f372]/40 px-2.5 py-0.5 text-[#d3f372]">
                {article.category}
              </span>
              <span>Published {article.publishedAt}</span>
              {article.updatedAt && article.updatedAt !== article.publishedAt && (
                <span>• Updated {article.updatedAt}</span>
              )}
              {article.confidence && <span>• Confidence: {article.confidence}</span>}
            </div>

            <h1 className="mt-4 font-display text-3xl font-medium leading-tight text-white sm:text-4xl">
              {article.headline}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#cecece]">{article.summary}</p>

            <p className="mt-4 font-mono text-xs text-[#9a9a9a]">
              Edited by{' '}
              <AppLink
                href="/about"
                onNavigate={onNavigate}
                className="text-white underline hover:text-[#d3f372]"
              >
                {article.author}
              </AppLink>
            </p>
          </header>

          <div className="space-y-4 text-sm leading-relaxed text-[#cecece] sm:text-base">
            {article.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Sources & References */}
          {article.sources.length > 0 && (
            <section className="border-t border-white/10 pt-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#d3f372]">
                Sources &amp; Primary References
              </h2>
              <ul className="mt-3 space-y-2">
                {article.sources.map((src) => (
                  <li key={src.url} className="text-xs">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#93c4ce] hover:text-[#d3f372] hover:underline"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 font-mono text-[10px] text-[#9a9a9a]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </article>

        <NewsletterBox compact onNavigate={onNavigate} />

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-xl font-medium text-white">Related Stories</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((rel) => (
                <article key={rel.id} className="t-card rounded-2xl p-5">
                  <span className="font-mono text-[10px] text-[#d3f372]">{rel.category}</span>
                  <h3 className="mt-1.5 font-display text-sm font-medium text-white">
                    <AppLink
                      href={`/news/${rel.slug}`}
                      onNavigate={onNavigate}
                      className="hover:text-[#d3f372]"
                    >
                      {rel.headline}
                    </AppLink>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}

        <AdSlot placementId="guide-inline" adSense={adSense} />
      </main>
    );
  }

  // News Index View
  const filtered = published.filter((a) => {
    if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
    if (query.trim()) {
      const hay = `${a.headline} ${a.summary} ${a.category} ${a.tags.join(' ')}`.toLowerCase();
      if (!hay.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  return (
    <main className="mx-auto max-w-[1280px] space-y-10 px-5 py-12 sm:px-8 lg:px-12 animate-fade-slide">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="t-eyebrow-lime inline-flex items-center gap-1.5">
            <Newspaper className="h-3.5 w-3.5" />
            CRYPTO NEWS &amp; INTELLIGENCE
          </span>
          <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
            Latest Crypto <span className="text-[#d3f372]">News.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#cecece]">
            Source-verified reporting across DeFi, Layer 2 ecosystems, token launches, security
            incidents, and funding.
          </p>
        </div>

        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news..."
            className="w-full rounded-full border border-white/15 bg-[#141414] py-2 pl-10 pr-4 text-xs text-white focus:border-[#d3f372] focus:outline-none"
          />
        </div>
      </header>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {['All', ...NEWS_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              selectedCategory === cat
                ? 'bg-[#d3f372] text-[#09090a]'
                : 'border border-white/15 bg-[#0f100f] text-[#cecece] hover:border-white/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article key={item.id} className="t-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] text-[#9a9a9a]">
                  <span className="text-[#d3f372]">{item.category}</span>
                  <span>{item.publishedAt}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-medium leading-snug text-white">
                  <AppLink
                    href={`/news/${item.slug}`}
                    onNavigate={onNavigate}
                    className="hover:text-[#d3f372]"
                  >
                    {item.headline}
                  </AppLink>
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#cecece]">{item.summary}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="font-mono text-[11px] text-[#9a9a9a]">{item.author}</span>
                <AppLink
                  href={`/news/${item.slug}`}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1 font-semibold text-[#d3f372] hover:underline"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="t-card rounded-2xl p-10 text-center text-sm text-[#9a9a9a]">
          No published articles match your filter.
        </div>
      )}

      <NewsletterBox onNavigate={onNavigate} />
    </main>
  );
}
