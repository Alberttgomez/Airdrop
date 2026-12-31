import { useState } from 'react';
import {
  AlertTriangle,
  Flag,
  Globe,
  KeyRound,
  ShieldAlert,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type { AdSenseSettings } from '../types';
import { usePageMeta } from '../utils/seo';
import { AdSlot } from '../components/AdSlot';
import { OptimizedImage } from '../components/OptimizedImage';
import { SecurityDemo } from '../components/SecurityDemo';

interface SafetyGuidePageProps {
  adSense: AdSenseSettings;
  onNavigate?: (path: string) => void;
}

const SAFETY_TOPICS = [
  {
    icon: AlertTriangle,
    title: 'How to Identify Fraudulent Airdrops',
    body: 'Watch for unrealistic guaranteed payout promises, countdown timers pressuring immediate action, or requirements to deposit tokens to "unlock" a reward.',
  },
  {
    icon: Globe,
    title: 'How to Recognize Phishing Websites',
    body: 'Check the exact domain spelling character-by-character. Attackers frequently buy lookalike domains and promote them via paid search ads or fake replies.',
  },
  {
    icon: KeyRound,
    title: 'Never Share Seed Phrases or Private Keys',
    body: 'No legitimate airdrop, verification form, or support agent will ever ask for your 12/24-word recovery phrase or private key.',
  },
  {
    icon: ShieldAlert,
    title: 'Risks of Signing Unknown Transactions',
    body: 'Blindly approving transactions can grant token spending approvals or transfer assets out of your wallet. Always read your wallet’s simulation preview.',
  },
  {
    icon: ShieldCheck,
    title: 'Verifying Official Websites & Socials',
    body: 'Cross-check links across official documentation, GitHub, and verified project announcements rather than clicking links from unsolicited DMs.',
  },
  {
    icon: Wallet,
    title: 'Protecting Your Cryptocurrency Wallets',
    body: 'Use a separate burner wallet for testing new dApps and testnets, keep main holdings in cold/hardware storage, and regularly revoke unused token approvals.',
  },
];

export function SafetyGuidePage({ adSense, onNavigate }: SafetyGuidePageProps) {
  usePageMeta({
    title: 'Airdrop Safety Guide & Phishing Defense',
    description:
      'Learn how to spot fraudulent airdrops, recognize phishing websites, protect your wallets, and verify official links.',
    canonicalPath: '/safety-guide',
  });

  const [activeScenario, setActiveScenario] = useState<'A' | 'B'>('B');

  return (
    <main className="mx-auto max-w-[1280px] space-y-10 px-5 py-12 sm:px-8 lg:px-12 animate-fade-slide">
      <div className="t-card-lime overflow-hidden rounded-2xl">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="p-6 sm:p-8 md:col-span-7">
            <div className="flex items-center gap-2 text-[#d3f372]">
              <ShieldCheck className="h-5 w-5" />
              <span className="t-eyebrow-lime">WEB3 SECURITY EDUCATION · INTERACTIVE LAB</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-medium text-white sm:text-4xl">
              Airdrop Safety Guide
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#cecece]">
              Participating in Web3 campaigns requires strict operational security. Review these
              essential wallet protection practices and explore the interactive phishing
              simulation below. Educational only — no real funds, wallet connections, or
              signatures are involved.
            </p>
          </div>
          <figure className="border-t border-white/10 bg-[#141713] md:col-span-5 md:border-l md:border-t-0">
            <OptimizedImage
              src="/research/airdrop-safety-simulator.webp"
              alt="Split interface illustrating a safe wallet connection contrasted with a suspicious simulated approval warning."
              priority
            />
            <figcaption className="px-4 py-2 font-mono text-[10px] text-[#9a9a9a]">
              Educational simulation preview — Credit: Dropty / Albert Gomez
            </figcaption>
          </figure>
        </div>
      </div>

      {/* 6 Core Educational Cards */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SAFETY_TOPICS.map((topic) => {
          const Icon = topic.icon;
          return (
            <div key={topic.title} className="t-card rounded-2xl p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d3f372]/40 text-[#d3f372]">
                <Icon className="h-4 w-4" />
              </span>
              <h2 className="mt-4 font-display text-lg font-medium text-white">
                {topic.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#cecece]">{topic.body}</p>
            </div>
          );
        })}
      </section>

      {/* Interactive Scenario A vs Scenario B Simulation */}
      <SecurityDemo
        activeScenario={activeScenario}
        onSelectScenario={setActiveScenario}
      />

      {/* Reporting Suspicious Campaigns */}
      <section className="t-card flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Flag className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <div>
            <h2 className="font-display text-lg font-medium text-white">
              Report a Suspicious Campaign or Lookalike Link
            </h2>
            <p className="mt-1 text-xs text-[#9a9a9a]">
              If you notice a compromised link or fraudulent campaign, report it immediately via
              our Contact page under &ldquo;Security Reports&rdquo;.
            </p>
          </div>
        </div>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="shrink-0 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#09090a] hover:bg-[#d3f372]"
          >
            Report Suspicious Link
          </button>
        )}
      </section>

      <AdSlot placementId="guide-inline" adSense={adSense} />
    </main>
  );
}
