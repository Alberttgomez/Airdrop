import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  AirdropProject,
  CampaignStatus,
  EditorialContentType,
  EditorialReviewStatus,
  NewsArticle,
  NewsCategory,
} from '../types';
import { NEWS_CATEGORIES } from '../data/newsData';
import { StatusBadge } from './StatusBadge';

interface EditorialRecord {
  id: string;
  kind: 'airdrop' | 'news';
  contentType: EditorialContentType;
  createdAt: string;
  updatedAt: string;
  sourceUrl: string;
  adminNotes: string;
  hasScreenshot: boolean;
  processingStatus: 'analyzed' | 'needs_review' | 'draft' | 'published';
  reviewStatus: EditorialReviewStatus;
  statusMessage: string;
  draft?: AirdropProject;
  newsDraft?: NewsArticle;
}

interface AiEditorialAssistantProps {
  onPublishProject: (project: AirdropProject) => void;
  onPublishArticle: (article: NewsArticle) => void;
}

const CONTENT_TYPES: EditorialContentType[] = [
  'Breaking News',
  'General Crypto News',
  'Market Update',
  'Project Announcement',
  'Ecosystem Update',
  'Funding Announcement',
  'Security Alert',
  'Research Article',
  'Airdrop Opportunity',
  'Testnet',
  'Points Campaign',
];

export function AiEditorialAssistant({
  onPublishProject,
  onPublishArticle,
}: AiEditorialAssistantProps) {
  const [contentType, setContentType] = useState<EditorialContentType>('General Crypto News');
  const [sourceUrl, setSourceUrl] = useState('');
  const [rawText, setRawText] = useState('');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState('');
  const [screenshotName, setScreenshotName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [records, setRecords] = useState<EditorialRecord[]>([]);
  const [selected, setSelected] = useState<EditorialRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/editorial/drafts', { credentials: 'include' })
      .then(async (res) => {
        if (!res.ok) {
          if (!cancelled) setErrorMsg('Unable to reach private editorial API or session expired.');
          return;
        }
        const data = (await res.json()) as {
          aiConfigured: boolean;
          imports: EditorialRecord[];
        };
        if (!cancelled) {
          setAiConfigured(data.aiConfigured);
          setRecords(data.imports);
          setErrorMsg('');
        }
      })
      .catch(() => {
        if (!cancelled) setErrorMsg('Private admin API is not running. Start it with: npm run api');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScreenshotName(file.name);
    if (file.type.startsWith('text/') || file.name.endsWith('.md')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setRawText((prev) => (prev ? `${prev}\n\n${reader.result}` : String(reader.result)));
        }
      };
      reader.readAsText(file);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceUrl.trim() && !rawText.trim() && !screenshotDataUrl) {
      setErrorMsg('Provide a source URL, pasted text/sheet, or upload a screenshot/document.');
      return;
    }
    setIsAnalyzing(true);
    setErrorMsg('');
    setNotice('');
    try {
      const res = await fetch('/api/admin/editorial/analyze', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentType,
          sourceUrl,
          rawText,
          screenshotDataUrl,
        }),
      });
      const data = (await res.json()) as { record?: EditorialRecord; error?: string };
      if (!res.ok || !data.record) {
        setErrorMsg(data.error || 'Analysis failed.');
      } else {
        setRecords((prev) => [data.record!, ...prev]);
        setSelected(data.record);
        setNotice(data.record.statusMessage);
        setSourceUrl('');
        setRawText('');
        setScreenshotDataUrl('');
        setScreenshotName('');
      }
    } catch {
      setErrorMsg('Failed to reach private AI editorial API.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    try {
      const res = await fetch(`/api/admin/editorial/drafts/${selected.id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          processingStatus: 'draft',
          reviewStatus: selected.reviewStatus,
          draft: selected.draft,
          newsDraft: selected.newsDraft,
        }),
      });
      const data = (await res.json()) as { record?: EditorialRecord; error?: string };
      if (!res.ok || !data.record) {
        setErrorMsg(data.error || 'Could not save draft.');
        return;
      }
      setRecords((prev) => prev.map((r) => (r.id === data.record!.id ? data.record! : r)));
      setSelected(data.record);
      setNotice('Draft saved privately on server.');
    } catch {
      setErrorMsg('Failed to save draft.');
    }
  };

  const handleApproveAndPublish = async () => {
    if (!selected) return;
    try {
      await fetch(`/api/admin/editorial/drafts/${selected.id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          processingStatus: 'draft',
          reviewStatus: selected.reviewStatus,
          draft: selected.draft,
          newsDraft: selected.newsDraft,
        }),
      });

      const res = await fetch(`/api/admin/editorial/drafts/${selected.id}/publish`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = (await res.json()) as {
        record?: EditorialRecord;
        publishedProject?: AirdropProject | null;
        publishedArticle?: NewsArticle | null;
        error?: string;
      };
      if (!res.ok || !data.record) {
        setErrorMsg(data.error || 'Publish failed.');
        return;
      }
      setRecords((prev) => prev.map((r) => (r.id === data.record!.id ? data.record! : r)));
      setSelected(data.record);
      if (data.publishedProject) {
        onPublishProject(data.publishedProject);
        setNotice(`Approved and published airdrop "${data.publishedProject.name}".`);
      } else if (data.publishedArticle) {
        onPublishArticle(data.publishedArticle);
        setNotice(`Approved and published article "${data.publishedArticle.headline}".`);
      }
    } catch {
      setErrorMsg('Failed to publish.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/editorial/drafts/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
        if (selected?.id === id) setSelected(null);
      }
    } catch {
      setErrorMsg('Failed to delete draft.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="t-card-lime rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="t-eyebrow-lime">UNIFIED AI EDITORIAL SYSTEM</span>
            <h2 className="mt-1 font-display text-2xl font-medium text-white">
              AI Editorial Assistant (News &amp; Airdrops)
            </h2>
            <p className="mt-1 text-xs text-[#cecece]">
              Workflow: INPUT → RESEARCH → VERIFICATION → AI DRAFT → ADMIN REVIEW → APPROVAL →
              PUBLICATION. Drafts are never published automatically.
            </p>
          </div>
          <span className="rounded-full border border-white/15 bg-[#141414] px-3.5 py-1 font-mono text-[11px] text-[#cecece]">
            {aiConfigured === null
              ? 'Checking AI key...'
              : aiConfigured
                ? 'Server AI Key: Configured'
                : 'Server AI Key: Not Set (Manual Draft Mode)'}
          </span>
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

      {/* Unified Submission Form */}
      <form onSubmit={handleAnalyze} className="t-card rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-medium text-white">Submit Source Material</h3>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="t-eyebrow mb-1.5 block">Content Type</label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value as EditorialContentType)}
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2.5 text-sm text-white"
            >
              {CONTENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="t-eyebrow mb-1.5 block">Source URL / Announcement</label>
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://official-project.example/announcement"
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="t-eyebrow mb-1.5 block">Screenshot or Text/MD File</label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/25 bg-[#141414] px-4 py-2.5 text-xs text-[#cecece] hover:border-[#d3f372]">
              <span className="inline-flex items-center gap-2 truncate">
                <Upload className="h-4 w-4 shrink-0 text-[#d3f372]" />
                <span className="truncate">{screenshotName || 'Upload image or .md/.txt'}</span>
              </span>
              <input
                type="file"
                accept="image/*,.txt,.md"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div>
          <label className="t-eyebrow mb-1.5 block">
            Pasted Text, Data Sheet, or Research Notes (Private)
          </label>
          <textarea
            rows={4}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Paste announcement text, multiple source URLs, or a structured airdrop sheet..."
            className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-2.5 text-sm text-white"
          />
        </div>

        <button
          type="submit"
          disabled={isAnalyzing}
          className="inline-flex items-center gap-2 rounded-full bg-[#d3f372] px-6 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a] disabled:opacity-60"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Researching &amp; Drafting...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Generate Editorial Draft</span>
            </>
          )}
        </button>
      </form>

      {/* Draft Queue + Review Editor */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="t-card rounded-2xl p-5 lg:col-span-4">
          <h3 className="font-display text-base font-medium text-white">
            Editorial Queue ({records.length})
          </h3>
          <div className="mt-4 space-y-2.5">
            {records.length === 0 ? (
              <p className="text-xs text-[#9a9a9a]">No drafts yet.</p>
            ) : (
              records.map((rec) => (
                <div
                  key={rec.id}
                  onClick={() => setSelected(rec)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelected(rec)}
                  className={`cursor-pointer rounded-xl border p-3.5 transition ${
                    selected?.id === rec.id
                      ? 'border-[#d3f372]/60 bg-[#141414]'
                      : 'border-white/10 bg-[#0b0c0b] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono text-[9px] uppercase text-[#d3f372]">
                        {rec.kind === 'news' ? 'NEWS' : 'AIRDROP'} • {rec.reviewStatus || rec.processingStatus}
                      </span>
                      <div className="truncate text-sm font-medium text-white">
                        {rec.kind === 'news' ? rec.newsDraft?.headline : rec.draft?.name}
                      </div>
                      <div className="font-mono text-[10px] text-[#9a9a9a]">
                        {rec.updatedAt.slice(0, 10)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void handleDelete(rec.id);
                      }}
                      className="text-rose-400 hover:text-rose-300"
                      aria-label="Delete draft"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="t-card rounded-2xl p-6 lg:col-span-8">
          {!selected ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
              <FileText className="h-8 w-8 text-[#9a9a9a]" />
              <p className="mt-3 text-sm text-[#9a9a9a]">
                Select a draft from the queue to inspect sources, edit content, and approve for
                publication.
              </p>
            </div>
          ) : selected.kind === 'news' && selected.newsDraft ? (
            <form onSubmit={handleSaveDraft} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#d3f372]">
                    NEWS DRAFT • {selected.reviewStatus}
                  </span>
                  <h3 className="font-display text-lg font-medium text-white">
                    Review &amp; Edit News Draft
                  </h3>
                </div>
                <select
                  value={selected.reviewStatus}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      reviewStatus: e.target.value as EditorialReviewStatus,
                    })
                  }
                  className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 font-mono text-[11px] text-white"
                >
                  <option value="READY FOR REVIEW">READY FOR REVIEW</option>
                  <option value="NEEDS RESEARCH">NEEDS RESEARCH</option>
                  <option value="NEEDS INFORMATION">NEEDS INFORMATION</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="t-eyebrow mb-1 block">Headline</label>
                  <input
                    value={selected.newsDraft.headline}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        newsDraft: { ...selected.newsDraft!, headline: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Category</label>
                  <select
                    value={selected.newsDraft.category}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        newsDraft: {
                          ...selected.newsDraft!,
                          category: e.target.value as NewsCategory,
                        },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  >
                    {NEWS_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="t-eyebrow mb-1 block">Summary</label>
                <textarea
                  rows={2}
                  value={selected.newsDraft.summary}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      newsDraft: { ...selected.newsDraft!, summary: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                />
              </div>

              <div>
                <label className="t-eyebrow mb-1 block">Article Body (one paragraph per blank line)</label>
                <textarea
                  rows={6}
                  value={selected.newsDraft.body.join('\n\n')}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      newsDraft: {
                        ...selected.newsDraft!,
                        body: e.target.value.split(/\n\n+/).filter(Boolean),
                      },
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-white hover:border-[#d3f372]"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={handleApproveAndPublish}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#d3f372] px-6 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Approve &amp; Publish Article</span>
                </button>
              </div>
            </form>
          ) : selected.draft ? (
            <form onSubmit={handleSaveDraft} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#d3f372]">
                    AIRDROP DRAFT • {selected.reviewStatus}
                  </span>
                  <h3 className="font-display text-lg font-medium text-white">
                    Review &amp; Edit Airdrop Draft
                  </h3>
                </div>
                <StatusBadge status={selected.draft.status} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="t-eyebrow mb-1 block">Project Name</label>
                  <input
                    value={selected.draft.name}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        draft: { ...selected.draft!, name: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Campaign Status</label>
                  <select
                    value={selected.draft.status}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        draft: { ...selected.draft!, status: e.target.value as CampaignStatus },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  >
                    {['ACTIVE', 'UPCOMING', 'ENDED', 'CONFIRMED', 'UNCONFIRMED', 'POTENTIAL', 'UNDER REVIEW'].map(
                      (s) => (
                        <option key={s} value={s}>{s}</option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="t-eyebrow mb-1 block">Short Description</label>
                <textarea
                  rows={2}
                  value={selected.draft.shortDescription}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      draft: { ...selected.draft!, shortDescription: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-white hover:border-[#d3f372]"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={handleApproveAndPublish}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#d3f372] px-6 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Approve &amp; Publish Listing</span>
                </button>
              </div>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
}
