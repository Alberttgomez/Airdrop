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

