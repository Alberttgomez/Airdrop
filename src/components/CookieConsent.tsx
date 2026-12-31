import { useState } from 'react';
import { Cookie, Settings2, ShieldCheck, X } from 'lucide-react';
import type { CookiePreferences } from '../utils/consent';

interface CookieConsentProps {
  consent: CookiePreferences | null;
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onSaveConsent: (prefs: CookiePreferences) => void;
  onNavigate: (path: string) => void;
}

export function CookieConsent({
  consent,
  isModalOpen,
  onOpenModal,
  onCloseModal,
  onSaveConsent,
  onNavigate,
}: CookieConsentProps) {
  const [showCustomize, setShowCustomize] = useState(false);
  const [analytics, setAnalytics] = useState<boolean>(consent?.analytics ?? false);
  const [advertising, setAdvertising] = useState<boolean>(consent?.advertising ?? false);

  const acceptAll = () => {
    onSaveConsent({
      essential: true,
      analytics: true,
      advertising: true,
      updatedAt: new Date().toISOString(),
    });
    setShowCustomize(false);
  };

  const rejectNonEssential = () => {
    onSaveConsent({
      essential: true,
      analytics: false,
      advertising: false,
      updatedAt: new Date().toISOString(),
    });
    setShowCustomize(false);
  };

  const saveCustom = () => {
    onSaveConsent({
      essential: true,
      analytics,
      advertising,
      updatedAt: new Date().toISOString(),
    });
    setShowCustomize(false);
  };

  const showBanner = consent === null || isModalOpen;

  return (
    <>
      {/* Persistent Bottom-Left Pill (matches Teneo aesthetic) */}
      {!showBanner && (
        <button
          type="button"
          onClick={() => {
            setAnalytics(consent?.analytics ?? false);
            setAdvertising(consent?.advertising ?? false);
            setShowCustomize(true);
            onOpenModal();
          }}
          className="fixed bottom-3 left-3 z-30 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#141414]/85 px-3 py-1 text-[11px] font-medium text-[#cecece] opacity-85 shadow-lg backdrop-blur-md transition hover:border-[#d3f372]/60 hover:text-white hover:opacity-100"
        >
          <Cookie className="h-3.5 w-3.5 text-[#d3f372]" />
          <span>Cookies</span>
        </button>
      )}

      {/* Consent Banner / Preferences Modal */}
      {showBanner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cookie and Privacy Preferences"
          className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6"
        >
          <div className="mx-auto max-w-[960px] rounded-2xl border border-white/15 bg-[#141414]/95 p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#d3f372]" />
                <h2 className="font-display text-lg font-medium text-white">
                  Privacy &amp; Cookie Preferences
                </h2>
              </div>
              {consent !== null && (
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="text-[#9a9a9a] hover:text-white"
                  aria-label="Close cookie preferences"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#cecece]">
              We use essential local storage to remember your saved opportunities and consent
              choices. Non-essential analytics and advertising technologies (such as Google AdSense)
              remain disabled until you provide explicit consent. Read our{' '}
              <button
                type="button"
                onClick={() => onNavigate('/cookies')}
                className="text-[#d3f372] underline"
              >
                Cookie Policy
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('/privacy')}
                className="text-[#d3f372] underline"
              >
                Privacy Policy
              </button>
              .
            </p>

            {showCustomize && (
              <div className="mt-4 space-y-3 rounded-xl border border-white/10 bg-[#0b0c0b] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-white">
                      Essential Storage (Always Active)
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#9a9a9a]">
                      Required for saved favorites, comparison state, and storing your consent
                      preferences.
                    </p>
                  </div>
                  <span className="rounded-full border border-[#d3f372]/40 px-2.5 py-0.5 font-mono text-[10px] text-[#d3f372]">
                    REQUIRED
                  </span>
                </div>

                <label className="flex cursor-pointer items-start justify-between gap-4 border-t border-white/10 pt-3">
                  <div>
                    <div className="text-xs font-semibold text-white">Analytics Cookies</div>
                    <p className="mt-0.5 text-[11px] text-[#9a9a9a]">
                      Helps measure aggregated traffic and page performance when an analytics tool
                      is configured.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#d3f372]"
                  />
                </label>

                <label className="flex cursor-pointer items-start justify-between gap-4 border-t border-white/10 pt-3">
                  <div>
                    <div className="text-xs font-semibold text-white">
                      Advertising Cookies (Google AdSense)
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#9a9a9a]">
                      Enables Google AdSense and third-party ad partners to serve and measure
                      advertisements.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={advertising}
                    onChange={(e) => setAdvertising(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#d3f372]"
                  />
                </label>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowCustomize((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#cecece] hover:border-white/50 hover:text-white"
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span>{showCustomize ? 'Hide Preferences' : 'Customize Preferences'}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:border-white/50"
                >
                  Reject Non-Essential
                </button>
                {showCustomize && (
                  <button
                    type="button"
                    onClick={saveCustom}
                    className="rounded-full border border-[#d3f372]/50 bg-[#0b0c0b] px-4 py-2 text-xs font-semibold text-[#d3f372]"
                  >
                    Save Preferences
                  </button>
                )}
                <button
                  type="button"
                  onClick={acceptAll}
                  className="rounded-full bg-[#d3f372] px-5 py-2 text-xs font-semibold text-[#09090a] hover:bg-[#e1f99a]"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
