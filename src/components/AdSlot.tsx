import { useEffect } from 'react';
import type { AdPlacementConfig, AdSenseSettings } from '../types';
import { getStoredConsent } from '../utils/consent';

interface AdSlotProps {
  placementId: AdPlacementConfig['id'];
  adSense: AdSenseSettings;
  className?: string;
}

/**
 * Non-intrusive, manually positioned Google AdSense container.
 * Strictly gated on user advertising consent and configurable Publisher/Slot IDs.
 */
export function AdSlot({ placementId, adSense, className = '' }: AdSlotProps) {
  const placement = adSense.placements.find((p) => p.id === placementId);
  const consent = getStoredConsent();
  const hasAdConsent = Boolean(consent?.advertising);
  const isConfigured = Boolean(adSense.clientId.trim() && placement?.slotId.trim());

  useEffect(() => {
    if (!placement?.enabled || !isConfigured || !hasAdConsent) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {
      // AdSense script not yet loaded
    }
  }, [placement?.enabled, isConfigured, hasAdConsent]);

  if (!placement || !placement.enabled) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`rounded-2xl border border-white/10 bg-[#0f100f] px-5 py-4 ${className}`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#9a9a9a]">
          Advertisement
        </span>
        {!isConfigured && (
          <span className="font-mono text-[10px] text-[#9a9a9a]">
            Reserved AdSense Slot ({placement.id})
          </span>
        )}
      </div>

      {isConfigured && hasAdConsent ? (
        <ins
          className="adsbygoogle block"
          style={{ display: 'block' }}
          data-ad-client={adSense.clientId}
          data-ad-slot={placement.slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="flex min-h-[72px] items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#0b0c0b] px-4 text-center text-xs text-[#9a9a9a]">
          {!isConfigured
            ? 'Configurable Google AdSense placement — configure your Publisher ID & Slot ID in /admin.'
            : 'Advertising slot paused until advertising cookie consent is granted.'}
        </div>
      )}
    </aside>
  );
}
