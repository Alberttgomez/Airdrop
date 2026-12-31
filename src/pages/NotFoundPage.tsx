import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  usePageMeta({
    title: 'Page Not Found (404)',
    description: 'The requested page could not be found on Dropty.',
    canonicalPath: '/404',
    noIndex: true,
  });

  return (
    <main className="mx-auto max-w-[960px] px-5 py-24 text-center sm:px-8 animate-fade-slide">
      <div className="t-card-lime mx-auto max-w-lg rounded-2xl p-8 sm:p-10">
        <span className="t-eyebrow-lime">ERROR 404</span>
        <h1 className="mt-3 font-display text-4xl font-medium text-white">
          Page not found.
        </h1>
        <p className="mt-3 text-sm text-[#9a9a9a]">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 rounded-full bg-[#d3f372] px-6 py-3 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Homepage</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/safety-guide')}
            className="rounded-full border border-white/20 px-6 py-3 text-xs font-medium text-white hover:border-white/50"
          >
            Airdrop Safety Guide
          </button>
        </div>
      </div>
    </main>
  );
}
