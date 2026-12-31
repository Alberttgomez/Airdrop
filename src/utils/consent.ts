export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

const CONSENT_KEY = 'novadrop_cookie_consent_v1';

export function getStoredConsent(): CookiePreferences | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookiePreferences;
    if (typeof parsed.advertising === 'boolean' && typeof parsed.analytics === 'boolean') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredConsent(prefs: CookiePreferences): void {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));
  } catch {
    // Storage restricted
  }
}
