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
 * Renders nothing (zero placeholder clutter) unless enabled, configured with
 * real Publisher & Slot IDs, and explicitly consented to by the visitor.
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

  if (!placement || !placement.enabled || !isConfigured || !hasAdConsent) {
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
      </div>

      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={adSense.clientId}
        data-ad-slot={placement.slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
