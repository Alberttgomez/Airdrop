const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats an ISO date or datetime string into a human-readable UTC string.
 * - Full ISO datetime -> "31 Dec 2026, 14:00 UTC"
 * - Date-only YYYY-MM-DD -> "30 Dec 2026"
 */
export function formatUtcDateTime(input?: string): string {
  if (!input) return 'Not specified';
  const trimmed = input.trim();

  // Date-only YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-').map(Number);
    const monthName = MONTHS[(m || 1) - 1] || 'Jan';
    return `${d} ${monthName} ${y}`;
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return trimmed;

  const day = parsed.getUTCDate();
  const month = MONTHS[parsed.getUTCMonth()];
  const year = parsed.getUTCFullYear();
  const hh = String(parsed.getUTCHours()).padStart(2, '0');
  const mm = String(parsed.getUTCMinutes()).padStart(2, '0');
  return `${day} ${month} ${year}, ${hh}:${mm} UTC`;
}

/**
 * Formats an ISO date or datetime string into a human-readable UTC date only ("30 Dec 2026").
 */
export function formatUtcDate(input?: string): string {
  if (!input) return 'Not specified';
  const trimmed = input.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-').map(Number);
    const monthName = MONTHS[(m || 1) - 1] || 'Jan';
    return `${d} ${monthName} ${y}`;
  }
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return trimmed;
  return `${parsed.getUTCDate()} ${MONTHS[parsed.getUTCMonth()]} ${parsed.getUTCFullYear()}`;
}

/**
 * Formats an ISO datetime string into "HH:MM:SS UTC".
 */
export function formatUtcTime(input?: string): string {
  if (!input) return '—';
  const parsed = new Date(input);
  if (Number.isNaN(parsed.getTime())) return '—';
  const hh = String(parsed.getUTCHours()).padStart(2, '0');
  const mm = String(parsed.getUTCMinutes()).padStart(2, '0');
  const ss = String(parsed.getUTCSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss} UTC`;
}

/**
 * Returns true only if the article's publication timestamp is at or before
 * the current moment, preventing future-dated/scheduled articles from leaking publicly.
 */
export function isPublishedNow(dateStr?: string): boolean {
  if (!dateStr) return false;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getTime() <= Date.now();
}

export interface UrgentDeadlineInfo {
  deadlineIso: string;
  deadlineLabel: string;
  isUrgent: boolean;
  hasPassed: boolean;
  postDeadlineNote?: string;
}

const KNOWN_URGENT_DEADLINES: Record<
  string,
  { deadlineIso: string; postDeadlineNote: string }
> = {
  orbinum: {
    deadlineIso: '2026-12-31T23:59:00Z',
    postDeadlineNote:
      'Orbinum Genesis pool closed 31 Dec 2026, 23:59 UTC. The campaign continues with monthly reward pools in January 2027.',
  },
  cancore: {
    deadlineIso: '2026-12-31T23:59:00Z',
    postDeadlineNote:
      'Cancore 2x Canton Week closed 31 Dec 2026, 23:59 UTC. Season 1 continues with the Genesis Drop opening 1 Jan 2027.',
  },
};

/**
 * Automatically computes URGENT badge eligibility strictly from a listing's
 * verified deadline: true only when the deadline is in the future and < 48h away.
 */
export function getActiveUrgentDeadline(
  project: { slug: string; endDate?: string; status?: string },
  nowTs: number = Date.now()
): UrgentDeadlineInfo | null {
  if (project.status === 'ENDED') return null;

  const known = KNOWN_URGENT_DEADLINES[project.slug];
  const rawDeadline = known?.deadlineIso || project.endDate;
  if (!rawDeadline) return null;

  // Only treat ISO datetime or YYYY-MM-DD strings as real deadlines
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(rawDeadline.trim())
    ? `${rawDeadline.trim()}T23:59:00Z`
    : rawDeadline.trim();

  const deadlineMs = Date.parse(normalized);
  if (Number.isNaN(deadlineMs)) return null;

  const diffMs = deadlineMs - nowTs;
  const fortyEightHoursMs = 48 * 60 * 60 * 1000;

  return {
    deadlineIso: normalized,
    deadlineLabel: formatUtcDateTime(normalized),
    isUrgent: diffMs > 0 && diffMs <= fortyEightHoursMs,
    hasPassed: diffMs <= 0,
    postDeadlineNote: known?.postDeadlineNote,
  };
}

