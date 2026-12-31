import { ArrowRight, Bookmark, GitCompare, ShieldAlert } from 'lucide-react';
import type { AirdropProject } from '../types';
import { formatUtcDate, getActiveUrgentDeadline } from '../utils/date';
import { AppLink } from './AppLink';
import { StatusBadge } from './StatusBadge';

interface ProjectCardProps {
  project: AirdropProject;
  isFavorite: boolean;
  isCompared: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenProject: (slug: string) => void;
}

export function ProjectCard({
  project,
  isFavorite,
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onOpenProject,
}: ProjectCardProps) {
  const isEnded = project.status === 'ENDED';
  const projectPath = `/airdrop/${project.slug}`;
  const urgentInfo = getActiveUrgentDeadline(project);

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl p-6 ${
        project.featured && !isEnded ? 't-card-lime' : 't-card'
      }`}
    >
      <div>
        {/* Top Row: Logo + Badges */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={project.logoUrl}
              alt={`${project.name} logo`}
              loading="lazy"
              className="h-11 w-11 rounded-full border border-white/15 bg-[#141414] object-cover"
            />
            <div>
              <h3 className="font-display text-lg font-medium text-white">
                <AppLink
                  href={projectPath}
                  onNavigate={() => onOpenProject(project.slug)}
                  className="hover:text-[#d3f372]"
                >
                  {project.name}
                </AppLink>
              </h3>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9a9a9a]">
                <span>{project.blockchain}</span>
                <span>•</span>
                <span>{project.category}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleCompare(project.id)}
              title={isCompared ? 'Remove from comparison' : 'Compare project'}
              aria-label={isCompared ? `Remove ${project.name} from comparison` : `Compare ${project.name}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isCompared
                  ? 'border-[#93c4ce] bg-[#93c4ce]/15 text-[#93c4ce]'
                  : 'border-white/15 text-[#9a9a9a] hover:border-white/35 hover:text-white'
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(project.id)}
              title={isFavorite ? 'Remove from saved' : 'Save opportunity'}
              aria-label={isFavorite ? `Remove ${project.name} from saved` : `Save ${project.name}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isFavorite
                  ? 'border-[#d3f372] bg-[#d3f372]/15 text-[#d3f372]'
                  : 'border-white/15 text-[#9a9a9a] hover:border-white/35 hover:text-white'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Status + Transparency Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          {urgentInfo?.isUrgent && (
            <span className="rounded-full border border-rose-400/45 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-rose-300">
              URGENT · {urgentInfo.deadlineLabel}
            </span>
          )}
          {project.costType && (
            <span className="rounded-full border border-white/15 bg-[#141414] px-2.5 py-0.5 font-mono text-[10px] text-[#cecece]">
              {project.costType}
            </span>
          )}
          {project.openToNewUsers && (
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                project.openToNewUsers === 'Yes'
                  ? 'border-[#d3f372]/35 text-[#d3f372]'
                  : project.openToNewUsers === 'Mixed'
                    ? 'border-[#93c4ce]/35 text-[#93c4ce]'
                    : 'border-rose-400/35 text-rose-300'
              }`}
            >
              {project.openToNewUsers === 'Yes'
                ? 'Open to New'
                : project.openToNewUsers === 'Mixed'
                  ? 'Claim + New'
                  : 'Closed to New'}
            </span>
          )}
          {project.sponsored && (
            <span className="rounded-full border border-white/25 bg-[#141414] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
              SPONSORED
            </span>
          )}
        </div>

        {/* Short Description */}
        <p className="mt-4 text-sm leading-relaxed text-[#cecece]">
          {project.shortDescription}
        </p>

        {isEnded ? (
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#9a9a9a]">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span>Campaign ended — not open for new participation</span>
          </div>
        ) : urgentInfo?.hasPassed && urgentInfo.postDeadlineNote ? (
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#93c4ce]">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span>{urgentInfo.postDeadlineNote}</span>
          </div>
        ) : (
          project.rewardConfirmation !== 'Confirmed' && (
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-300/90">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span>Rewards {project.rewardConfirmation.toLowerCase()} — not guaranteed</span>
            </div>
          )
        )}
      </div>

      {/* Footer Meta + View Details CTA */}
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="font-mono text-[11px] text-[#9a9a9a]">
          Last verified {formatUtcDate(project.lastVerified)}
        </span>

        <AppLink
          href={projectPath}
          onNavigate={() => onOpenProject(project.slug)}
          className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
            isEnded
              ? 'border border-white/20 bg-[#141414] text-[#cecece] hover:border-white/45 hover:text-white'
              : 'bg-white text-[#09090a] hover:bg-[#d3f372]'
          }`}
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </AppLink>
      </div>
    </article>
  );
}
