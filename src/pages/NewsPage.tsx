import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Newspaper,
  Search,
  Share2,
  ShieldAlert,
} from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import { NEWS_CATEGORIES } from '../data/newsData';
import type { AdSenseSettings, NewsArticle } from '../types';
import { usePageMeta } from '../utils/seo';
import { formatUtcDateTime, isPublishedNow } from '../utils/date';
import { getArticleSources } from '../data/sourceMap';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { NewsletterBox } from '../components/NewsletterBox';
import { OptimizedImage } from '../components/OptimizedImage';

interface NewsPageProps {
  slug?: string;
  searchQueryParam?: string;
  articles: NewsArticle[];
  adSense: AdSenseSettings;
  onNavigate: (path: string) => void;
}

function estimateReadingTime(article: NewsArticle): string {
  if (article.readingTime) return article.readingTime;
  const text = [article.headline, article.dek || '', article.summary, ...article.body, article.whyItMatters || '', article.closing || ''].join(' ');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.round(words / 210));
  return `${mins} min read`;
}

export function NewsPage({ slug, searchQueryParam = '', articles, adSense, onNavigate }: NewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const param = new URLSearchParams(searchQueryParam || window.location.search).get('category');
    return param && NEWS_CATEGORIES.includes(param as (typeof NEWS_CATEGORIES)[number])
      ? param
      : 'All';
  });
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const published = useMemo(
    () =>
      articles
        .filter((a) => a.status === 'published' && isPublishedNow(a.publishedAt))
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()),
    [articles]
  );

  // Only show categories that have at least 1 published article, with live counts
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of published) {
      counts.set(a.category, (counts.get(a.category) || 0) + 1);
    }
    return counts;
  }, [published]);

  const activeCategories = useMemo(
    () => NEWS_CATEGORIES.filter((cat) => (categoryCounts.get(cat) || 0) > 0),
    [categoryCounts]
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
      : 'Original, source-verified cryptocurrency news covering Bitcoin, DeFi, Ethereum, funding, and Web3 security.',
    canonicalPath: slug ? `/news/${slug}` : '/news',
    ogType: article ? 'article' : 'website',
    ogImage: article?.featuredImageUrl,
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
            image: `${baseUrl}${article.featuredImageUrl}`,
            author: {
              '@type': 'Person',
              name: article.author,
              url: `${baseUrl}/author/albert-gomez`,
            },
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

    const explicitRelated = (article.relatedSlugs || [])
      .map((s) => published.find((a) => a.slug === s && a.id !== article.id))
      .filter((a): a is NewsArticle => Boolean(a));
    const seenRelatedIds = new Set<string>([article.id, ...explicitRelated.map((a) => a.id)]);
    const fallbackRelated = published
      .filter((a) => !seenRelatedIds.has(a.id) && a.category === article.category)
      .concat(published.filter((a) => !seenRelatedIds.has(a.id) && a.category !== article.category));
    const related = [...explicitRelated, ...fallbackRelated].slice(0, 3);

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(`${baseUrl}/news/${article.slug}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Ignore clipboard errors
      }
    };

    const readingTime = estimateReadingTime(article);

    return (
      <main className="mx-auto max-w-[780px] space-y-8 px-4 py-8 sm:px-6 sm:py-10 animate-fade-slide">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AppLink
            href="/news"
            onNavigate={onNavigate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#d8dad6] hover:border-white/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Crypto News</span>
          </AppLink>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs text-[#d8dad6] hover:border-[#d3f372] hover:text-white"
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

        <article className="t-card overflow-hidden rounded-2xl break-words">
          <div className="space-y-6 p-5 sm:p-9">
            {/* Headline-First Header: Category -> H1 -> Dek -> Byline/Date -> Hero Image */}
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#b0b5ae]">
                <span className="rounded-full border border-[#d3f372]/40 bg-[#d3f372]/10 px-3 py-1 text-[#d3f372]">
                  {article.category}
                  {article.subcategory ? ` · ${article.subcategory}` : ''}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {readingTime}
                </span>
              </div>

              <h1 className="font-display text-[28px] font-medium leading-[1.15] text-white sm:text-4xl">
                {article.headline}
              </h1>

              <p className="text-base leading-relaxed text-[#d8dad6] sm:text-lg">
                {article.dek || article.summary}
              </p>

              {/* Author Byline + Date/Time */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <AppLink
                  href="/author/albert-gomez"
                  onNavigate={onNavigate}
                  className="group inline-flex min-h-[44px] items-center gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d3f372]/40 bg-[#d3f372]/15 font-display text-xs font-semibold text-[#d3f372]"
                  >
                    AG
                  </span>
                  <span className="text-[13px]">
                    <span className="block font-medium text-white group-hover:text-[#d3f372]">
                      By {article.author}
                    </span>
                    <span className="block text-xs text-[#b0b5ae]">
                      {formatUtcDateTime(article.publishedAt)}
                      {article.updatedAt && article.updatedAt !== article.publishedAt
                        ? ` · Updated ${formatUtcDateTime(article.updatedAt)}`
                        : ''}
                    </span>
                  </span>
                </AppLink>

                {article.confidence && (
                  <span className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 font-mono text-xs text-[#d8dad6]">
                    Confidence: <strong className="text-[#d3f372]">{article.confidence}</strong>
                  </span>
                )}
              </div>
            </header>

            {/* Hero Image Below Headline */}
            <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#10130f]">
              <OptimizedImage
                src={article.featuredImageUrl}
                alt={article.featuredImageAlt}
                priority
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-[#b0b5ae]">
                <span>{article.featuredImageAlt}</span>
                <span>Credit: {article.imageCredit || 'Dropty / Albert Gomez'}</span>
              </figcaption>
            </figure>

            {/* Key Points Box */}
            {article.keyPoints && article.keyPoints.length > 0 && (
              <section
                aria-label="Key points"
                className="rounded-xl border border-[#d3f372]/25 bg-[#0f130d] p-5"
              >
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#d3f372]">
                  Key Points
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#e4e4e7]">
                  {article.keyPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Article Body — ~18px comfortable reading measure */}
            <div className="article-prose space-y-5 text-[#e2e4e0] [overflow-wrap:anywhere]">
              {article.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Why It Matters */}
            {article.whyItMatters && (
              <section className="rounded-xl border border-white/15 bg-[#141414] p-5 [overflow-wrap:anywhere]">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#d3f372]">
                  Why It Matters
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#e4e4e7]">
                  {article.whyItMatters}
                </p>
              </section>
            )}

            {article.closing && (
              <p className="text-sm leading-relaxed text-[#cecece] sm:text-base">
                {article.closing}
              </p>
            )}

            {/* Related Coverage Cross-Link for Complementary Angles */}
            {article.slug === 'ethereum-glamsterdam-upgrade-january-26-2027-what-changes' && (
              <div className="rounded-xl border border-[#93c4ce]/30 bg-[#101416] p-4 text-xs leading-relaxed text-[#cecece]">
                <strong className="font-mono text-[10px] uppercase tracking-wider text-[#93c4ce]">
                  Related Coverage · Technical Scaling Angle
                </strong>
                <p className="mt-1">
                  This piece focuses on Glamsterdam’s mainnet schedule, gas repricing, and
                  validator/holder actions. For a deeper look at the underlying base-layer scaling
                  architecture (ePBS, BALs, and PeerDAS context), read{' '}
                  <AppLink
                    href="/news/ethereum-glamsterdam-l1-scaling-january-2027"
                    onNavigate={onNavigate}
                    className="font-medium text-[#d3f372] underline hover:text-white"
                  >
                    Ethereum’s Next Upgrade Tries to Scale the Base Layer Without Pricing Out Its
                    Validators
                  </AppLink>
                  .
                </p>
              </div>
            )}
            {article.slug === 'ethereum-glamsterdam-l1-scaling-january-2027' && (
              <div className="rounded-xl border border-[#93c4ce]/30 bg-[#101416] p-4 text-xs leading-relaxed text-[#cecece]">
                <strong className="font-mono text-[10px] uppercase tracking-wider text-[#93c4ce]">
                  Related Coverage · Network &amp; Upgrade Checklist
                </strong>
                <p className="mt-1">
                  This piece examines Glamsterdam’s base-layer scaling design and validator
                  decentralization trade-offs. For the mainnet activation checklist covering node
                  operators, stakers, and developers, read{' '}
                  <AppLink
                    href="/news/ethereum-glamsterdam-upgrade-january-26-2027-what-changes"
                    onNavigate={onNavigate}
                    className="font-medium text-[#d3f372] underline hover:text-white"
                  >
                    Ethereum’s Glamsterdam Upgrade Is Scheduled for 26 January. Here Is What
                    Changes
                  </AppLink>
                  .
                </p>
              </div>
            )}

            {/* Verification & Not Financial Advice Note */}
            <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0f100f] p-4 text-xs text-[#9a9a9a]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#d3f372]" />
              <div>
                {article.editorialNote && <p className="text-[#cecece]">{article.editorialNote}</p>}
                <p className="mt-1">
                  Informational reporting only — not financial, investment, or legal advice. Never
                  send cryptocurrency to unverified addresses or share wallet recovery phrases.
                </p>
              </div>
            </div>

            {/* Sources & Further Reading (exact classification from primary-sources-map.csv) */}
            {(() => {
              const sourceInfo = getArticleSources(article.slug, article.sources);
              if (sourceInfo.sources.length === 0) return null;
              return (
                <section className="border-t border-white/10 pt-6">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-[#d3f372]">
                    {sourceInfo.sectionLabel}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {sourceInfo.sources.map((src) => (
                      <li key={`${src.url}-${src.label}`} className="rounded-xl border border-white/10 bg-[#0f100f] p-4 text-[13px]">
                        <div className="flex flex-wrap items-center gap-2">
                          {src.isPrimary && (
                            <span className="rounded border border-[#d3f372]/40 bg-[#d3f372]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#d3f372]">
                              PRIMARY
                            </span>
                          )}
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#93c4ce] hover:text-[#d3f372] hover:underline"
                          >
                            <span>{src.label}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                          </a>
                        </div>
                        {src.summary && (
                          <p className="mt-1.5 text-xs leading-relaxed text-[#b0b5ae]">
                            {src.summary}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })()}

            {/* Related Research Guides */}
            {article.relatedGuides && article.relatedGuides.length > 0 && (
              <section className="border-t border-white/10 pt-5">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#d3f372]">
                  Related Dropty Safety &amp; Research Guides
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {article.relatedGuides.map((g) => (
                    <AppLink
                      key={g.href}
                      href={g.href}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d3f372]/35 bg-[#d3f372]/10 px-3.5 py-1.5 text-xs font-medium text-[#d3f372] hover:bg-[#d3f372]/20"
                    >
                      <span>{g.label}</span>
                      <ArrowRight className="h-3 w-3" />
                    </AppLink>
                  ))}
                </div>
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
          </div>
        </article>

        <NewsletterBox compact onNavigate={onNavigate} />

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-xl font-medium text-white">Related Stories</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((rel) => (
                <article key={rel.id} className="t-card overflow-hidden rounded-2xl">
                  <AppLink href={`/news/${rel.slug}`} onNavigate={onNavigate} className="block border-b border-white/10">
                    <OptimizedImage
                      src={rel.featuredImageUrl}
                      alt={rel.featuredImageAlt}
                    />
                  </AppLink>
                  <div className="p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#9a9a9a]">
                      <span className="text-[#d3f372]">{rel.category}</span>
                      <span>{formatUtcDateTime(rel.publishedAt)}</span>
                    </div>
                    <h3 className="mt-2 font-display text-sm font-medium leading-snug text-white">
                      <AppLink
                        href={`/news/${rel.slug}`}
                        onNavigate={onNavigate}
                        className="hover:text-[#d3f372]"
                      >
                        {rel.headline}
                      </AppLink>
                    </h3>
                  </div>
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
      const hay = `${a.headline} ${a.summary} ${a.category} ${a.subcategory || ''} ${a.tags.join(' ')}`.toLowerCase();
      if (!hay.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  const paginated = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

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
            Source-attributed reporting across Bitcoin, Ethereum, DeFi, Security, Blockchain
            Technology, and Funding and Investments. Showing{' '}
            <strong className="text-white">{paginated.length}</strong> of{' '}
            <strong className="text-white">{filtered.length}</strong> published articles.
          </p>
        </div>

        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a9a9a]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(12);
            }}
            placeholder="Search news..."
            className="w-full rounded-full border border-white/15 bg-[#141414] py-2 pl-10 pr-4 text-xs text-white focus:border-[#d3f372] focus:outline-none"
          />
        </div>
      </header>

      {/* Sticky Compact Category Filter Pills with Per-Category Counts */}
      <div className="sticky top-[58px] z-20 -mx-5 border-b border-white/10 bg-[#0b0c0b]/92 px-5 py-3 backdrop-blur-md sm:top-[92px] sm:mx-0 sm:px-0">
        <div className="flex gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
          {['All', ...activeCategories].map((cat) => {
            const count = cat === 'All' ? published.length : categoryCounts.get(cat) || 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(12);
                  const nextUrl = cat === 'All' ? '/news' : `/news?category=${encodeURIComponent(cat)}`;
                  window.history.replaceState({}, '', nextUrl);
                }}
                className={`inline-flex min-h-[40px] shrink-0 items-center rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-[#d3f372] text-[#09090a]'
                    : 'border border-white/15 bg-[#0f100f] text-[#d8dad6] hover:border-[#d3f372]/50 hover:text-white'
                }`}
              >
                {cat} <span className="ml-1.5 font-mono text-[11px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length > 0 ? (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((item, idx) => (
              <article key={item.id} className="t-card group flex flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  <AppLink
                    href={`/news/${item.slug}`}
                    onNavigate={onNavigate}
                    className="block overflow-hidden border-b border-white/10"
                  >
                    <OptimizedImage
                      src={item.featuredImageUrl}
                      alt={item.featuredImageAlt}
                      priority={idx < 3}
                      className="transition duration-300 group-hover:scale-[1.03]"
                    />
                  </AppLink>
                  <div className="p-6 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#b0b5ae]">
                      <span className="text-[#d3f372]">
                        {item.category}
                      </span>
                      <span>{formatUtcDateTime(item.publishedAt)}</span>
                    </div>
                    <h2 className="mt-3 line-clamp-3 font-display text-lg font-medium leading-snug text-white sm:text-xl">
                      <AppLink
                        href={`/news/${item.slug}`}
                        onNavigate={onNavigate}
                        className="hover:text-[#d3f372]"
                      >
                        {item.headline}
                      </AppLink>
                    </h2>
                    <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[#d8dad6]">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-xs">
                  <AppLink
                    href="/author/albert-gomez"
                    onNavigate={onNavigate}
                    className="font-mono text-[11px] text-[#9a9a9a] hover:text-[#d3f372]"
                  >
                    By {item.author}
                  </AppLink>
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

          {hasMore && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 12)}
                className="rounded-full border border-[#d3f372]/50 bg-[#d3f372]/10 px-6 py-2.5 text-xs font-semibold text-[#d3f372] transition hover:bg-[#d3f372] hover:text-[#09090a]"
              >
                Load More Articles ({filtered.length - paginated.length} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="t-card rounded-2xl p-10 text-center text-sm text-[#9a9a9a]">
          No published articles match your filter.
        </div>
      )}

      <NewsletterBox onNavigate={onNavigate} />
    </main>
  );
}
