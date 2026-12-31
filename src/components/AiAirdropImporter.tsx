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
import type { AirdropProject, CampaignStatus } from '../types';
import { StatusBadge } from './StatusBadge';

interface ImportRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  sourceUrl: string;
  adminNotes: string;
  hasScreenshot: boolean;
  processingStatus: 'analyzed' | 'needs_review' | 'draft' | 'published';
  statusMessage: string;
  draft: AirdropProject;
}

interface AiAirdropImporterProps {
  onPublishProject: (project: AirdropProject) => void;
}

export function AiAirdropImporter({
  onPublishProject,
}: AiAirdropImporterProps) {
  const [sourceUrl, setSourceUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState('');
  const [screenshotName, setScreenshotName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [imports, setImports] = useState<ImportRecord[]>([]);
  const [selectedImport, setSelectedImport] = useState<ImportRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/importer/imports', { credentials: 'include' })
      .then(async (res) => {
        if (!res.ok) {
          if (!cancelled) setErrorMsg('Unable to reach private importer API or session expired.');
          return;
        }
        const data = (await res.json()) as {
          aiConfigured: boolean;
          imports: ImportRecord[];
        };
        if (!cancelled) {
          setAiConfigured(data.aiConfigured);
          setImports(data.imports);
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

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScreenshotName(file.name);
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
    if (!sourceUrl.trim() && !screenshotDataUrl) {
      setErrorMsg('Provide a source URL or upload an announcement screenshot.');
      return;
    }
    setIsAnalyzing(true);
    setErrorMsg('');
    setNotice('');
    try {
      const res = await fetch('/api/admin/importer/analyze', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceUrl,
          screenshotDataUrl,
          notes,
        }),
      });
      const data = (await res.json()) as { record?: ImportRecord; error?: string };
      if (!res.ok || !data.record) {
        setErrorMsg(data.error || 'Analysis failed.');
      } else {
        setImports((prev) => [data.record!, ...prev]);
        setSelectedImport(data.record);
        setNotice(data.record.statusMessage);
        setSourceUrl('');
        setNotes('');
        setScreenshotDataUrl('');
        setScreenshotName('');
      }
    } catch {
      setErrorMsg('Failed to reach private AI importer API.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedImport) return;
    try {
      const res = await fetch(`/api/admin/importer/imports/${selectedImport.id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          processingStatus: 'draft',
          draft: selectedImport.draft,
        }),
      });
      const data = (await res.json()) as { record?: ImportRecord; error?: string };
      if (!res.ok || !data.record) {
        setErrorMsg(data.error || 'Could not save draft.');
        return;
      }
      setImports((prev) =>
        prev.map((item) => (item.id === data.record!.id ? data.record! : item))
      );
      setSelectedImport(data.record);
      setNotice('Draft saved privately on server.');
    } catch {
      setErrorMsg('Failed to save draft.');
    }
  };

  const handleApproveAndPublish = async () => {
    if (!selectedImport) return;
    try {
      // Save latest edits first
      await fetch(`/api/admin/importer/imports/${selectedImport.id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          processingStatus: 'draft',
          draft: selectedImport.draft,
        }),
      });

      const res = await fetch(
        `/api/admin/importer/imports/${selectedImport.id}/publish`,
        {
          method: 'POST',
          credentials: 'include',
        }
      );
      const data = (await res.json()) as {
        record?: ImportRecord;
        publishedProject?: AirdropProject;
        error?: string;
      };
      if (!res.ok || !data.record || !data.publishedProject) {
        setErrorMsg(data.error || 'Publish failed.');
        return;
      }
      setImports((prev) =>
        prev.map((item) => (item.id === data.record!.id ? data.record! : item))
      );
      setSelectedImport(data.record);
      onPublishProject(data.publishedProject);
      setNotice(`Approved and published "${data.publishedProject.name}" to the public site.`);
    } catch {
      setErrorMsg('Failed to publish listing.');
    }
  };

  const handleDeleteImport = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/importer/imports/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        setImports((prev) => prev.filter((item) => item.id !== id));
        if (selectedImport?.id === id) setSelectedImport(null);
      }
    } catch {
      setErrorMsg('Failed to delete import.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="t-card-lime rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="t-eyebrow-lime">PRIVATE ADMIN TOOL</span>
            <h2 className="mt-1 font-display text-2xl font-medium text-white">
              AI Airdrop Importer
            </h2>
            <p className="mt-1 text-xs text-[#cecece]">
              Submit announcement URLs or screenshots for server-side AI extraction. Drafts and
              screenshots remain strictly private until you explicitly approve and publish.
            </p>
          </div>
          <span className="rounded-full border border-white/15 bg-[#141414] px-3.5 py-1 font-mono text-[11px] text-[#cecece]">
            {aiConfigured === null
              ? 'Checking AI status...'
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

      {/* Submission Form */}
      <form onSubmit={handleAnalyze} className="t-card rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-medium text-white">
          New Import Request
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="t-eyebrow mb-1.5 block">Source URL</label>
            <input
              type="url"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://official-project.example/airdrop"
              className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-2.5 text-sm text-white focus:border-[#d3f372] focus:outline-none"
            />
          </div>

          <div>
            <label className="t-eyebrow mb-1.5 block">Announcement Screenshot</label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/25 bg-[#141414] px-4 py-2.5 text-xs text-[#cecece] hover:border-[#d3f372]">
              <span className="inline-flex items-center gap-2">
                <Upload className="h-4 w-4 text-[#d3f372]" />
                <span>{screenshotName || 'Upload PNG / JPG / WebP'}</span>
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleScreenshotUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div>
          <label className="t-eyebrow mb-1.5 block">Internal Research Notes (Private)</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional context for AI extraction..."
            className="w-full rounded-xl border border-white/15 bg-[#141414] px-4 py-2 text-sm text-white focus:border-[#d3f372] focus:outline-none"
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
              <span>Analyzing on Server...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Request AI Analysis &amp; Create Draft</span>
            </>
          )}
        </button>
      </form>

      {/* Review & Edit Selected Draft + Import History */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Previous Imports List */}
        <div className="t-card rounded-2xl p-5 lg:col-span-5">
          <h3 className="font-display text-base font-medium text-white">
            Previous Imports ({imports.length})
          </h3>
          <div className="mt-4 space-y-2.5">
            {imports.length === 0 ? (
              <p className="text-xs text-[#9a9a9a]">No imports recorded yet.</p>
            ) : (
              imports.map((imp) => (
                <div
                  key={imp.id}
                  onClick={() => setSelectedImport(imp)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedImport(imp)}
                  className={`cursor-pointer rounded-xl border p-3.5 transition ${
                    selectedImport?.id === imp.id
                      ? 'border-[#d3f372]/60 bg-[#141414]'
                      : 'border-white/10 bg-[#0b0c0b] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-medium text-white">{imp.draft.name}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#9a9a9a]">
                        {imp.processingStatus.toUpperCase()} • {imp.updatedAt.slice(0, 10)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void handleDeleteImport(imp.id);
                      }}
                      className="text-rose-400 hover:text-rose-300"
                      aria-label="Delete import"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Draft Review & Publish Panel */}
        <div className="t-card rounded-2xl p-6 lg:col-span-7">
          {!selectedImport ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
              <FileText className="h-8 w-8 text-[#9a9a9a]" />
              <p className="mt-3 text-sm text-[#9a9a9a]">
                Select an import from the left or run a new analysis to review and edit the draft.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSaveDraft} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#d3f372]">
                    Status: {selectedImport.processingStatus}
                  </span>
                  <h3 className="font-display text-lg font-medium text-white">
                    Review &amp; Edit Draft
                  </h3>
                </div>
                <StatusBadge status={selectedImport.draft.status} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="t-eyebrow mb-1 block">Project Name</label>
                  <input
                    value={selectedImport.draft.name}
                    onChange={(e) =>
                      setSelectedImport({
                        ...selectedImport,
                        draft: { ...selectedImport.draft, name: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Blockchain</label>
                  <input
                    value={selectedImport.draft.blockchain}
                    onChange={(e) =>
                      setSelectedImport({
                        ...selectedImport,
                        draft: { ...selectedImport.draft, blockchain: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Campaign Status</label>
                  <select
                    value={selectedImport.draft.status}
                    onChange={(e) =>
                      setSelectedImport({
                        ...selectedImport,
                        draft: {
                          ...selectedImport.draft,
                          status: e.target.value as CampaignStatus,
                        },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  >
                    {[
                      'ACTIVE',
                      'UPCOMING',
                      'ENDED',
                      'CONFIRMED',
                      'UNCONFIRMED',
                      'POTENTIAL',
                      'UNDER REVIEW',
                    ].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="t-eyebrow mb-1 block">Token Symbol</label>
                  <input
                    value={selectedImport.draft.tokenSymbol}
                    onChange={(e) =>
                      setSelectedImport({
                        ...selectedImport,
                        draft: { ...selectedImport.draft, tokenSymbol: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="t-eyebrow mb-1 block">Short Description</label>
                <textarea
                  rows={2}
                  value={selectedImport.draft.shortDescription}
                  onChange={(e) =>
                    setSelectedImport({
                      ...selectedImport,
                      draft: { ...selectedImport.draft, shortDescription: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#141414] px-3 py-2 text-sm text-white"
                />
              </div>

              <div>
                <label className="t-eyebrow mb-1 block">Full Description</label>
                <textarea
                  rows={3}
                  value={selectedImport.draft.fullDescription}
                  onChange={(e) =>
                    setSelectedImport({
                      ...selectedImport,
                      draft: { ...selectedImport.draft, fullDescription: e.target.value },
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
                  <span>Approve &amp; Publish</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
