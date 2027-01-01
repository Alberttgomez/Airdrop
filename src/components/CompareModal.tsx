import { GitCompare, X } from 'lucide-react';
import type { AirdropProject } from '../types';
import { StatusBadge } from './StatusBadge';

interface CompareModalProps {
  projects: AirdropProject[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenProject: (slug: string) => void;
}

export function CompareBar({
  projects,
  onRemove,
  onClear,
  onOpenProject,
}: CompareModalProps) {
  if (projects.length === 0) return null;

  return (
    <section
      aria-label="Project comparison"
      className="mx-auto max-w-[1280px] px-5 pb-12 sm:px-8 lg:px-12"
    >
      <div className="t-card-lime rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <GitCompare className="h-4 w-4 text-[#d3f372]" />
            <h2 className="font-display text-lg font-medium text-white">
              Compare Opportunities ({projects.length}/3)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-white/20 px-3.5 py-1 text-xs text-[#cecece] hover:border-white/50 hover:text-white"
          >
            Clear Compare
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[#9a9a9a]">
                <th className="py-2.5 pr-4 font-mono text-[11px] uppercase">Metric</th>
                {projects.map((p) => (
                  <th key={p.id} className="py-2.5 px-3">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProject(p.slug)}
                        className="font-display text-sm font-medium text-white hover:text-[#d3f372]"
                      >
                        {p.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        className="text-[#9a9a9a] hover:text-white"
                        aria-label={`Remove ${p.name}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-[#cecece]">
              <tr>
                <td className="py-3 pr-4 font-mono text-[11px] text-[#9a9a9a]">Blockchain</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-3">{p.blockchain}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono text-[11px] text-[#9a9a9a]">Status</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-3">
                    <StatusBadge status={p.status} />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono text-[11px] text-[#9a9a9a]">Rewards</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-3">{p.rewardConfirmation}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono text-[11px] text-[#9a9a9a]">Possible Costs</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-3">{p.possibleCosts}</td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono text-[11px] text-[#9a9a9a]">End Date</td>
                {projects.map((p) => (
                  <td key={p.id} className="py-3 px-3 font-mono">
                    {p.slug === 'orbinum' || p.slug === 'cancore'
                      ? `${p.endDate} (phase closed) · Ongoing in January 2027`
                      : p.endDate}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
