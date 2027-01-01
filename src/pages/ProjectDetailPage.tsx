import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  ExternalLink,
  Globe,
  Share2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { APP_CONFIG } from '../config/env';
import type { AdSenseSettings, AirdropProject } from '../types';
import { usePageMeta } from '../utils/seo';
import { formatUtcDate, getActiveUrgentDeadline } from '../utils/date';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../components/AppLink';
import { StatusBadge } from '../components/StatusBadge';

interface ProjectDetailPageProps {
  project: AirdropProject | undefined;
  isFavorite: boolean;
  adSense: AdSenseSettings;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
  onNavigate: (path: string) => void;
}

export function ProjectDetailPage({
  project,
  isFavorite,
  adSense,
  onToggleFavorite,
  onBack,
  onNavigate,
}: ProjectDetailPageProps) {
  const [copied, setCopied] = useState(false);
  const baseUrl = APP_CONFIG.siteUrl.replace(/\/$/, '');

  usePageMeta({
    title: project ? `${project.name} Airdrop Guide & Status` : 'Project Not Found',
    description: project
      ? `${project.shortDescription} Status: ${project.status}. Participation steps, requirements, official sources, and risk warnings.`
      : 'Requested airdrop project could not be found.',
    canonicalPath: project ? `/airdrop/${project.slug}` : '/404',
    ogType: 'article',
    noIndex: !project,
    structuredData: project
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: `${project.name} — ${project.category}`,
            dateModified: project.lastVerified,
            datePublished: project.publishedAt,
            description: project.shortDescription,
            author: { '@type': 'Person', name: APP_CONFIG.editorName, url: `${baseUrl}/about` },
            publisher: { '@type': 'Organization', name: APP_CONFIG.appName, url: baseUrl },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: project.name,
                item: `${baseUrl}/airdrop/${project.slug}`,
              },
            ],
          },
        ]
      : undefined,
  });

  if (!project) {
    return (
      <main className="mx-auto max-w-[1280px] px-5 py-20 text-center sm:px-8 lg:px-12">
        <h1 className="font-display text-3xl font-medium text-white">
          Airdrop Listing Not Found
        </h1>
        <p className="mt-2 text-sm text-[#9a9a9a]">
          This project may have been archived or removed.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 rounded-full bg-[#d3f372] px-6 py-3 text-sm font-semibold text-[#09090a]"
        >
          Back to Discovery Hub
        </button>
      </main>
    );
  }

  const isEnded = project.status === 'ENDED';
  const urgentInfo = getActiveUrgentDeadline(project);
  const externalRel = project.sponsored
    ? 'nofollow sponsored noopener noreferrer'
    : 'noopener noreferrer';

  // Build structured deduplicated Sources list from existing official data
  const sourceEntries: { label: string; url: string }[] = [];
  const seenUrls = new Set<string>();
  const addSource = (label: string, url?: string) => {
    if (!url || seenUrls.has(url)) return;
    seenUrls.add(url);
    sourceEntries.push({ label, url });
  };

  addSource('Official Website', project.officialLinks.website);
  addSource('Official Campaign / Portal', project.officialLinks.participationUrl);
  addSource('Official Documentation', project.officialLinks.docs);
  addSource('Official Blog / Announcement', project.officialLinks.blog);
  addSource('Official X Account', project.officialLinks.twitter);
  addSource('Official Discord', project.officialLinks.discord);
  addSource('Official Telegram', project.officialLinks.telegram);
  addSource('Official Explorer', project.officialLinks.explorer);
  project.officialSources?.forEach((url, idx) => {
    addSource(`Official Reference ${idx + 1}`, url);
  });

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${baseUrl}/airdrop/${project.slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <main className="mx-auto max-w-[1280px] space-y-10 px-5 py-10 sm:px-8 lg:px-12 animate-fade-slide">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <AppLink
          href="/"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#cecece] transition hover:border-white/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Airdrops</span>
        </AppLink>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#cecece] transition hover:border-[#d3f372] hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#d3f372]" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(project.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${
              isFavorite
                ? 'border-[#d3f372] bg-[#d3f372]/15 text-[#d3f372]'
                : 'border-white/20 text-[#cecece] hover:border-white/50'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>{isFavorite ? 'Saved' : 'Save Opportunity'}</span>
          </button>
        </div>
      </div>

      {/* Closed Campaign Safety Banner for ENDED Status */}
      {isEnded && (
        <div className="t-card-danger flex items-start gap-3 rounded-2xl p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <div className="text-xs leading-relaxed text-[#cecece]">
            <strong className="text-rose-300">Campaign Ended — Participation Closed:</strong> This
            round is no longer open to new participants. Do not connect your wallet to any site
            expecting to farm or qualify for this ended reward, and ignore unsolicited claim links.
          </div>
        </div>
      )}

      {/* Auto-Expiring URGENT / Post-Deadline Continuation Notice */}
      {!isEnded && urgentInfo?.isUrgent && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-5">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
          <div className="text-xs leading-relaxed text-[#e5e5e5]">
            <strong className="text-rose-300">
              URGENT · Deadline {urgentInfo.deadlineLabel}:
            </strong>{' '}
            This verified window closes in under 48 hours. After the cutoff, the urgency badge
            removes automatically.
          </div>
        </div>
      )}
      {!isEnded && urgentInfo?.hasPassed && urgentInfo.postDeadlineNote && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#93c4ce]/35 bg-[#93c4ce]/10 p-5">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#93c4ce]" />
          <div className="text-xs leading-relaxed text-[#e5e5e5]">
            <strong className="text-[#93c4ce]">Campaign Continuation Update:</strong>{' '}
            {urgentInfo.postDeadlineNote}
          </div>
        </div>
      )}

      {/* Project Header Card */}
      <section className={`${isEnded ? 't-card' : 't-card-lime'} rounded-2xl p-6 sm:p-8`}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="flex items-start gap-4">
            <img
              src={project.logoUrl}
              alt={`${project.name} logo`}
              className="h-16 w-16 rounded-2xl border border-white/15 bg-[#141414] object-cover"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={project.status} />
                {urgentInfo?.isUrgent && (
                  <span className="rounded-full border border-rose-400/45 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-rose-300">
                    URGENT · {urgentInfo.deadlineLabel}
                  </span>
                )}
                {project.sponsored && (
                  <span className="rounded-full border border-white/25 bg-[#141414] px-2.5 py-0.5 font-mono text-[10px] uppercase text-white">
                    SPONSORED CAMPAIGN
                  </span>
                )}
              </div>

              <h1 className="mt-3 font-display text-3xl font-medium text-white sm:text-4xl">
                {project.name}
              </h1>

              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#cecece] sm:text-base">
                {project.fullDescription}
              </p>
            </div>
          </div>

          {isEnded ? (
            <a
              href={project.officialLinks.website}
              target="_blank"
              rel={externalRel}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-[#141414] px-5 py-3 text-xs font-medium text-[#cecece] transition hover:border-white/45 hover:text-white"
            >
              <Globe className="h-4 w-4 text-[#9a9a9a]" />
              <span>Official source (campaign ended)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href={project.officialLinks.participationUrl || project.officialLinks.website}
              target="_blank"
              rel={externalRel}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d3f372] px-6 py-3 text-sm font-semibold text-[#09090a] transition hover:bg-[#e1f99a]"
            >
              <Globe className="h-4 w-4" />
              <span>
                {project.officialLinks.participationUrl
                  ? 'Official Participation Link'
                  : 'Official Website'}
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Key Metadata Grid */}
        <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <div className="t-eyebrow">BLOCKCHAIN</div>
            <div className="mt-1 text-sm font-medium text-white">{project.blockchain}</div>
          </div>
          <div>
            <div className="t-eyebrow">CATEGORY</div>
            <div className="mt-1 text-sm font-medium text-white">{project.category}</div>
          </div>
          <div>
            <div className="t-eyebrow">TOKEN</div>
            <div className="mt-1 font-mono text-sm text-[#d3f372]">{project.tokenSymbol}</div>
          </div>
          <div>
            <div className="t-eyebrow">CAMPAIGN DATES</div>
            <div className="mt-1 flex items-start gap-1.5 font-mono text-xs text-[#cecece]">
              <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a9a9a]" />
              <span>
                {project.slug === 'orbinum' || project.slug === 'cancore'
                  ? `${project.startDate} → ${project.endDate} (phase closed) · Ongoing in January 2027`
                  : `${project.startDate} → ${project.endDate}`}
              </span>
            </div>
          </div>
          <div>
            <div className="t-eyebrow">LISTING VERIFIED</div>
            <div className="mt-1 font-mono text-xs text-[#93c4ce]">
              {formatUtcDate(project.lastVerified)}
            </div>
            <div className="mt-0.5 text-[11px] text-[#9a9a9a]">
              Reviewed by{' '}
              <AppLink
                href="/author/albert-gomez"
                onNavigate={onNavigate}
                className="text-[#cecece] underline hover:text-[#d3f372]"
              >
                {APP_CONFIG.editorName}
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* Reward Transparency Alert */}
      <div className="t-card flex items-start gap-3 rounded-2xl p-5">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <div className="space-y-1.5 text-xs leading-relaxed text-[#cecece]">
          <p>
            <strong className="text-white">
              Reward Confirmation ({project.rewardConfirmation}):
            </strong>{' '}
            {project.rewardInfo}
            {project.rewardConfirmation !== 'Confirmed' && (
              <span className="ml-1 text-amber-300">
                — Listing verification does not guarantee a future token or reward.
              </span>
            )}
          </p>
          {project.vestingInfo && project.vestingInfo !== 'Not publicly confirmed' && (
            <p>
              <strong className="text-white">Vesting &amp; Unlocks:</strong> {project.vestingInfo}
            </p>
          )}
          {project.snapshotInfo && project.snapshotInfo !== 'Not publicly confirmed' && (
            <p>
              <strong className="text-white">Snapshot:</strong> {project.snapshotInfo}
            </p>
          )}
          {project.tgeInfo && project.tgeInfo !== 'Not publicly confirmed' && (
            <p>
              <strong className="text-white">TGE:</strong> {project.tgeInfo}
            </p>
          )}
        </div>
      </div>

      {/* Contradiction / Verification Discrepancy Notice */}
      {project.contradictions && (
        <div className="t-card-danger flex items-start gap-3 rounded-2xl p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <div className="text-xs leading-relaxed text-[#cecece]">
            <strong className="text-rose-300">Source Discrepancy Noted:</strong>{' '}
            {project.contradictions}
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* How to Participate */}
        <section className="t-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <span className="t-eyebrow-lime">
            {isEnded ? 'ARCHIVED / POST-SNAPSHOT STEPS' : 'STEP-BY-STEP GUIDE'}
          </span>
          <h2 className="mt-2 font-display text-2xl font-medium text-white">
            {isEnded ? 'Status & Verification Steps' : 'How to Participate'}
          </h2>

          <div className="mt-6 space-y-5">
            {project.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#141414] p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d3f372]/40 font-mono text-xs font-semibold text-[#d3f372]">
                  0{step.stepNumber}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#cecece]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Information + Structured Sources */}
        <aside className="space-y-6 lg:col-span-5">
          <section className="t-card rounded-2xl p-6">
            <span className="t-eyebrow">CONDITIONS &amp; RISKS</span>
            <h2 className="mt-2 font-display text-xl font-medium text-white">
              Important Information
            </h2>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#d3f372]">
                Participation Requirements
              </h3>
              <ul className="mt-2 space-y-2">
                {project.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2 text-xs text-[#cecece]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d3f372]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Possible Costs
              </h3>
              <p className="mt-1 text-xs text-[#9a9a9a]">{project.possibleCosts}</p>
            </div>

            {project.geoRestrictions && (
              <div className="mt-5 border-t border-white/10 pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Geographic Restrictions &amp; KYC
                </h3>
                <p className="mt-1 text-xs text-[#9a9a9a]">{project.geoRestrictions}</p>
                {project.kycRequirement && (
                  <p className="mt-1 text-xs text-[#cecece]">
                    <strong>KYC:</strong> {project.kycRequirement}
                  </p>
                )}
              </div>
            )}

            <div className="mt-5 border-t border-white/10 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                Risk Warnings
              </h3>
              <ul className="mt-2 space-y-2">
                {project.riskWarnings.map((warn) => (
                  <li key={warn} className="flex items-start gap-2 text-xs text-[#cecece]">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                    <span>{warn}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Structured Sources Section */}
          <section className="t-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <span className="t-eyebrow-lime">SOURCES</span>
              <ShieldCheck className="h-4 w-4 text-[#d3f372]" />
            </div>
            <h2 className="mt-2 font-display text-lg font-medium text-white">
              Official Sources &amp; Verification
            </h2>
            <p className="mt-1 font-mono text-[11px] text-[#9a9a9a]">
              Listing verified: {formatUtcDate(project.lastVerified)} · Reviewed by{' '}
              <AppLink
                href="/author/albert-gomez"
                onNavigate={onNavigate}
                className="text-[#cecece] underline hover:text-[#d3f372]"
              >
                {APP_CONFIG.editorName}
              </AppLink>
            </p>

            <ul className="mt-4 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#141414]">
              {sourceEntries.map((src) => (
                <li
                  key={src.url}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                >
                  <span className="shrink-0 font-medium text-white">{src.label}</span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel={externalRel}
                    className="inline-flex min-w-0 items-center gap-1 truncate font-mono text-[11px] text-[#93c4ce] hover:text-[#d3f372] hover:underline"
                  >
                    <span className="truncate">{src.url.replace(/^https?:\/\//, '')}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-4 rounded-xl border border-white/10 bg-[#141414] p-3 text-[11px] leading-relaxed text-[#9a9a9a]">
              Dropty is an independent informational platform and is not officially affiliated with
              or endorsed by {project.name}. Always verify links independently before connecting a
              wallet.
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <AppLink
                href="/safety-guide"
                onNavigate={onNavigate}
                className="font-medium text-[#d3f372] hover:underline"
              >
                Airdrop Safety Guide →
              </AppLink>
              <AppLink
                href="/contact"
                onNavigate={onNavigate}
                className="text-[#9a9a9a] hover:text-white hover:underline"
              >
                Report a correction
              </AppLink>
            </div>
          </section>
        </aside>
      </div>

      {/* AdSense Slot (renders nothing unless configured & consented) */}
      <AdSlot placementId="project-detail-bottom" adSense={adSense} />
    </main>
  );
}
