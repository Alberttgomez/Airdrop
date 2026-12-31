import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, Send, Sparkles, Trash2, Users } from 'lucide-react';
import type {
  AirdropProject,
  MarketOverviewData,
  NewsArticle,
  NewsletterEdition,
  NewsletterFormat,
  NewsletterSubscriber,
} from '../types';

interface NewsletterAdminProps {
  editions: NewsletterEdition[];
  articles: NewsArticle[];
  projects: AirdropProject[];
  marketData: MarketOverviewData | null;
  onUpsertEdition: (edition: NewsletterEdition) => void;
  onDeleteEdition: (id: string) => void;
}

export function NewsletterAdmin({
  editions,
  articles,
  projects,
  marketData,
  onUpsertEdition,
  onDeleteEdition,
}: NewsletterAdminProps) {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [providerConfigured, setProviderConfigured] = useState(false);
  const [format, setFormat] = useState<NewsletterFormat>('Dropty Daily');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [sendingId, setSendingId] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/subscribers', { credentials: 'include' })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as {
          providerConfigured: boolean;
          subscribers: NewsletterSubscriber[];
        };
        if (!cancelled) {
          setProviderConfigured(data.providerConfigured);
          setSubscribers(data.subscribers);
        }
      })
      .catch(() => {
        // Offline API
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeSubscribers = subscribers.filter((s) => s.status === 'active');

  const handleGenerateFromApproved = () => {
    const today = new Date().toISOString().slice(0, 10);
    const btc = marketData?.assets.find((a) => a.id === 'bitcoin');
    const eth = marketData?.assets.find((a) => a.id === 'ethereum');
    const sol = marketData?.assets.find((a) => a.id === 'solana');
    const marketLine =
      btc && eth && sol
        ? `BTC $${btc.currentPrice.toLocaleString()} (${(btc.priceChangePercentage24h ?? 0).toFixed(2)}%), ETH $${eth.currentPrice.toLocaleString()} (${(eth.priceChangePercentage24h ?? 0).toFixed(2)}%), SOL $${sol.currentPrice.toLocaleString()} (${(sol.priceChangePercentage24h ?? 0).toFixed(2)}%) via CoinGecko.`
        : 'Live market prices can be reviewed on dropty.xyz/markets.';

    const topNews = articles
      .filter((a) => a.status === 'published')
      .slice(0, 3)
      .map((a) => `- ${a.headline}: ${a.summary}`)
      .join('\n');

    const topAirdrops = projects
      .filter((p) => !p.archived && p.status === 'ACTIVE')
      .slice(0, 3)
      .map((p) => `- ${p.name} (${p.blockchain} • ${p.rewardConfirmation})`)
      .join('\n');

    setTitle(`${format} — ${today}`);
    setSummary(
      `Market briefing, top verified crypto stories, and active airdrop radar for ${today}.`
    );
    setBodyText(
      `MARKET BRIEFING\n${marketLine}\n\nTOP CRYPTO STORIES\n${topNews}\n\nAIRDROP RADAR\n${topAirdrops}`
    );
    setNotice('Draft assembled from approved published content and live market data. Review before publishing or sending.');
  };

  const handleSaveEdition = (status: 'draft' | 'published') => {
    if (!title.trim() || !summary.trim()) {
      setErrorMsg('Title and summary are required.');
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const slug = `${format.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
    const blocks = bodyText
      .split(/\n\n+/)
      .map((b) => b.trim())
      .filter(Boolean);

    onUpsertEdition({
      id: `nl-${Date.now()}`,
      slug,
      format,
      title: title.trim(),
      summary: summary.trim(),
      publishedAt: today,
      status,
      author: 'Albert Gomez',
      sections: blocks.map((block, idx) => {
        const [firstLine, ...rest] = block.split('\n');
        return {
          heading: rest.length ? firstLine : `Section ${idx + 1}`,
          content: rest.length ? rest.join(' ') : firstLine,
        };
      }),
    });
    setTitle('');
    setSummary('');
    setBodyText('');
    setErrorMsg('');
    setNotice(
      status === 'published'
        ? 'Edition published to the public Newsletter Archive.'
        : 'Edition saved as draft.'
    );
  };

  const handleSendViaProvider = async (ed: NewsletterEdition) => {
    setSendingId(ed.id);
    setErrorMsg('');
    setNotice('');
    try {
      const html = `<h1>${ed.title}</h1><p>${ed.summary}</p>${ed.sections
        .map((s) => `<h2>${s.heading}</h2><p>${s.content}</p>`)
        .join('')}`;
      const res = await fetch('/api/admin/newsletter/send', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: ed.title,
          format: ed.format,
          html,
        }),
      });
      const data = (await res.json()) as {
        sentCount?: number;
        totalAttempted?: number;
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not send newsletter.');
      } else {
        setNotice(`Dispatched to ${data.sentCount}/${data.totalAttempted} active subscribers via Resend.`);
      }
    } catch {
      setErrorMsg('Failed to reach newsletter send endpoint.');
    } finally {
      setSendingId('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Subscriber Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="t-card rounded-2xl p-5">
          <span className="t-eyebrow">ACTIVE SUBSCRIBERS</span>
          <div className="mt-2 font-display text-3xl text-[#d3f372]">
            {activeSubscribers.length}
          </div>
        </div>
        <div className="t-card rounded-2xl p-5">
          <span className="t-eyebrow">UNSUBSCRIBED</span>
          <div className="mt-2 font-display text-3xl text-white">
            {subscribers.length - activeSubscribers.length}
          </div>
        </div>
        <div className="t-card rounded-2xl p-5">
          <span className="t-eyebrow">EMAIL PROVIDER (RESEND)</span>
          <div className="mt-2 font-mono text-xs text-[#cecece]">
            {providerConfigured
              ? 'Configured & Ready'
              : 'Not Configured (set RESEND_API_KEY & NEWSLETTER_FROM_EMAIL)'}
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-500/40 bg-[#141414] px-4 py-3 text-xs text-rose-400">
          {errorMsg}
        </div>
      )}
      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-[#d3f372]/40 bg-[#141414] px-4 py-3 text-xs text-[#d3f372]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Composer */}
      <div className="t-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-medium text-white">Newsletter Composer</h3>
          <button
            type="button"
            onClick={handleGenerateFromApproved}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d3f372]/40 bg-[#141414] px-4 py-2 text-xs font-medium text-[#d3f372] hover:bg-[#d3f372]/10"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Draft from Approved Content &amp; Live Markets</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="t-eyebrow mb-1 block">Format</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as NewsletterFormat)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
            >
              <option value="Dropty Daily">Dropty Daily</option>
              <option value="Dropty Weekly">Dropty Weekly</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="t-eyebrow mb-1 block">Subject / Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Dropty Daily: ..."
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="t-eyebrow mb-1 block">Short Summary</label>
          <input
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="t-eyebrow mb-1 block">Sections (separate sections with a blank line)</label>
          <textarea
            rows={6}
            value={bodyText}
            onChange={(e) => setBodyText(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 font-mono text-xs text-white"
          />
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => handleSaveEdition('draft')}
            className="rounded-full border border-white/20 px-5 py-2 text-xs text-white"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleSaveEdition('published')}
            className="rounded-full bg-[#d3f372] px-6 py-2 text-xs font-semibold text-[#09090a]"
          >
            Publish to Archive
          </button>
        </div>
      </div>

      {/* Editions & Subscribers */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="t-card rounded-2xl p-6 lg:col-span-7">
          <h3 className="font-display text-base font-medium text-white">
            Newsletter Editions ({editions.length})
          </h3>
          <div className="mt-4 divide-y divide-white/10">
            {editions.map((ed) => (
              <div key={ed.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                <div>
                  <span className="font-mono text-[10px] text-[#d3f372]">
                    {ed.format} • {ed.status.toUpperCase()} • {ed.publishedAt}
                  </span>
                  <div className="text-sm font-medium text-white">{ed.title}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={sendingId === ed.id}
                    onClick={() => void handleSendViaProvider(ed)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-xs text-white hover:border-[#d3f372]"
                  >
                    <Send className="h-3 w-3" />
                    <span>{sendingId === ed.id ? 'Sending...' : 'Send Email'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteEdition(ed.id)}
                    className="text-rose-400 hover:text-rose-300"
                    aria-label="Delete edition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="t-card rounded-2xl p-6 lg:col-span-5">
          <h3 className="flex items-center gap-2 font-display text-base font-medium text-white">
            <Users className="h-4 w-4 text-[#d3f372]" />
            <span>Subscribers ({subscribers.length})</span>
          </h3>
          <div className="mt-4 max-h-64 divide-y divide-white/10 overflow-y-auto">
            {subscribers.length === 0 ? (
              <p className="text-xs text-[#9a9a9a]">No subscribers recorded yet.</p>
            ) : (
              subscribers.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <div className="flex items-center gap-1.5 text-white">
                      <Mail className="h-3 w-3 text-[#9a9a9a]" />
                      <span>{sub.email}</span>
                    </div>
                    <div className="font-mono text-[10px] text-[#9a9a9a]">{sub.format}</div>
                  </div>
                  <span
                    className={`font-mono text-[10px] uppercase ${
                      sub.status === 'active' ? 'text-[#d3f372]' : 'text-rose-400'
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
