import { ArrowRight, Calendar, Mail, ShieldCheck } from 'lucide-react';
import { useMemo } from 'react';
import type { NewsArticle } from '../types';
import { usePageMeta } from '../utils/seo';
import { formatUtcDateTime, isPublishedNow } from '../utils/date';
import { APP_CONFIG } from '../config/env';
import { OptimizedImage } from '../components/OptimizedImage';

interface AuthorPageProps {
  articles: NewsArticle[];
  onNavigate: (path: string) => void;
}

export function AuthorPage({ articles, onNavigate }: AuthorPageProps) {
  const authorArticles = useMemo(
    () =>
      articles
        .filter(
          (a) =>
            a.status === 'published' &&
            a.author === 'Albert Gomez' &&
            isPublishedNow(a.publishedAt)
        )
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()),
    [articles]
  );

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, NewsArticle[]>();
    for (const art of authorArticles) {
      const existing = map.get(art.category) || [];
      existing.push(art);
      map.set(art.category, existing);
    }
    return Array.from(map.entries());
  }, [authorArticles]);

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: 'Albert Gomez',
        jobTitle: 'Founder & Editor',
        email: APP_CONFIG.contactEmail,
        url: `${APP_CONFIG.siteUrl.replace(/\/$/, '')}/author/albert-gomez`,
        worksFor: {
          '@type': 'Organization',
          name: APP_CONFIG.appName,
          url: APP_CONFIG.siteUrl,
        },
      },
    }),
    []
  );

  usePageMeta({
    title: 'Albert Gomez — Founder & Editor',
    description:
      'Author profile and published crypto news, market briefings, and airdrop research archive by Albert Gomez, Founder & Editor at Dropty.',
    canonicalPath: '/author/albert-gomez',
    structuredData,
  });

  return (
    <main className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#9a9a9a]">
        <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#d3f372]">
          Home
        </button>
        <span>/</span>
        <button type="button" onClick={() => onNavigate('/news')} className="hover:text-[#d3f372]">
          News
        </button>
        <span>/</span>
        <span className="text-white">Albert Gomez</span>
      </div>

      {/* Author Profile Card */}
      <section className="rounded-3xl border border-white/10 bg-[#141414] p-7 sm:p-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div
            aria-hidden="true"
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#d3f372]/35 bg-[#d3f372]/15 font-display text-2xl font-semibold text-[#d3f372]"
          >
            AG
          </div>
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d3f372]/30 bg-[#d3f372]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#d3f372]">
              <ShieldCheck className="h-3.5 w-3.5" /> Founder &amp; Editor
            </div>
            <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-white">
              Albert Gomez
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#cecece]">
              Albert Gomez is the Founder and Editor of Dropty. He writes and edits Dropty’s
              cryptocurrency news coverage, market briefings, and airdrop research notes—focusing on
              primary-source verification, clear separation of confirmed facts from speculation, and
              practical wallet safety.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs text-[#9a9a9a]">
              <a
                href={`mailto:${APP_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-1.5 text-[#d3f372] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {APP_CONFIG.contactEmail}
              </a>
              <span>·</span>
              <button
                type="button"
                onClick={() => onNavigate('/editorial-policy')}
                className="hover:text-white"
              >
                Editorial Policy
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="hover:text-white"
              >
                About Dropty
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Published Articles Archive Grouped by Category */}
      <section className="mt-10 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-medium text-white">
            Published Articles ({authorArticles.length})
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/news')}
            className="text-xs font-medium text-[#d3f372] hover:underline"
          >
            Browse all news
          </button>
        </div>

        {groupedByCategory.map(([cat, list]) => (
          <div key={cat}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-[#d3f372]">
              {cat} ({list.length})
            </h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {list.map((article) => (
                <article
                  key={article.id}
                  onClick={() => onNavigate(`/news/${article.slug}`)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition hover:border-[#d3f372]/40"
                >
                  <div className="border-b border-white/10">
                    <OptimizedImage
                      src={article.featuredImageUrl}
                      alt={article.featuredImageAlt}
                      className="transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#d3f372]">
                      <span>{article.category}</span>
                      {article.subcategory && (
                        <>
                          <span className="text-[#52525b]">·</span>
                          <span className="text-[#9a9a9a]">{article.subcategory}</span>
                        </>
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-lg font-medium leading-snug text-white group-hover:text-[#d3f372]">
                      {article.headline}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9a9a9a]">
                      {article.summary}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-[#9a9a9a]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatUtcDateTime(article.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#d3f372]">
                        Read <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
