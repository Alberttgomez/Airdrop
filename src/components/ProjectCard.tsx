import { ArrowRight, Bookmark, GitCompare, ShieldAlert } from 'lucide-react';
import type { AirdropProject } from '../types';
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
  return (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl p-6 ${
        project.featured ? 't-card-lime' : 't-card'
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
                {project.name}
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
          {project.isSampleData && (
            <span className="rounded-full border border-white/10 bg-[#141414] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9a9a9a]">
              SAMPLE LISTING
            </span>
          )}
        </div>

        {/* Short Description */}
        <p className="mt-4 text-sm leading-relaxed text-[#cecece]">
          {project.shortDescription}
        </p>

        {project.rewardConfirmation !== 'Confirmed' && (
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-300/90">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span>Rewards {project.rewardConfirmation.toLowerCase()} — not guaranteed</span>
          </div>
        )}
      </div>

      {/* Footer Meta + View Details CTA */}
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="font-mono text-[11px] text-[#9a9a9a]">
          Updated {project.lastUpdated}
        </span>

        <button
          type="button"
          onClick={() => onOpenProject(project.slug)}
          className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09090a] transition hover:bg-[#d3f372]"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
