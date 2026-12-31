import type { CampaignStatus } from '../types';

const STATUS_STYLES: Record<CampaignStatus, string> = {
  ACTIVE: 'border-[#d3f372]/50 bg-[#d3f372]/10 text-[#d3f372]',
  CONFIRMED: 'border-[#93c4ce]/50 bg-[#93c4ce]/10 text-[#93c4ce]',
  UPCOMING: 'border-white/25 bg-white/5 text-white',
  POTENTIAL: 'border-amber-400/40 bg-amber-400/10 text-amber-300',
  UNCONFIRMED: 'border-amber-400/30 bg-amber-400/5 text-amber-200',
  'UNDER REVIEW': 'border-purple-400/40 bg-purple-400/10 text-purple-200',
  ENDED: 'border-white/15 bg-white/[0.03] text-[#9a9a9a]',
};

export function StatusBadge({ status }: { status: CampaignStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${STATUS_STYLES[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
