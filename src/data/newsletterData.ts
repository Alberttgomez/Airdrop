import type { NewsletterEdition } from '../types';

export const INITIAL_NEWSLETTER_EDITIONS: NewsletterEdition[] = [
  {
    id: 'nl-daily-2026-12-30',
    slug: 'dropty-daily-2026-12-30',
    format: 'Dropty Daily',
    title: 'Dropty Daily: Dec 31 Deadlines, Variational’s Arc Move & RISEx Withdrawal Cap',
    summary:
      'Year-end briefing covering Orbinum and Cancore’s December 31 cutoffs, Variational’s January 20 Arc TGE timeline, and RISEx’s post-incident withdrawal resumption.',
    publishedAt: '2026-12-30',
    status: 'published',
    author: 'Albert Gomez',
    sections: [
      {
        heading: '1. Market Overview',
        content:
          'Check live Bitcoin, Ethereum, and Solana prices, 24-hour percentage changes, and volume directly on the Dropty Markets dashboard powered by CoinGecko.',
        links: [{ label: 'Open Live Markets Dashboard', url: '/markets' }],
      },
      {
        heading: '2. Top Crypto Stories',
        content:
          'Variational confirmed its Omni migration to Circle’s Arc ahead of the January 20 VAR Genesis Distribution (32% of supply unlocked at TGE). Meanwhile, RISEx resumed withdrawals on December 29 with a temporary $600,000 daily platform-wide limit.',
        links: [
          {
            label: 'Read: Variational Omni Migration to Arc',
            url: '/news/variational-omni-migrates-to-circle-arc-ahead-of-var-tge',
          },
          {
            label: 'Read: RISEx Resumes Withdrawals',
            url: '/news/risex-resumes-withdrawals-with-temporary-daily-limit-after-security-incident',
          },
        ],
      },
      {
        heading: '3. Airdrop Radar & Deadlines',
        content:
          'Two verified deadlines close December 31, 2026 at 23:59 UTC: Orbinum’s Season 1 Genesis pool (free testnet) and Cancore’s 2x Canton Week. GenLayer Season 1 claims remain open—remember that claiming early permanently forfeits unvested GEN.',
        links: [
          { label: 'Orbinum (ORB) Details', url: '/airdrop/orbinum' },
          { label: 'Cancore (CNRX) Details', url: '/airdrop/cancore' },
          { label: 'GenLayer (GEN) Claim Rules', url: '/airdrop/genlayer' },
        ],
      },
    ],
  },
  {
    id: 'nl-weekly-2026-w52',
    slug: 'dropty-weekly-year-end-2026',
    format: 'Dropty Weekly',
    title: 'Dropty Weekly #1: Q1 2027 Token Pipeline, Perp DEX Points & Wallet Safety',
    summary:
      'A complete look at Q1 2027 TGE candidates (Variational, Teneo, Ink, Jumper), why points programs require strict cost discipline, and five essential wallet checks.',
    publishedAt: '2026-12-28',
    status: 'published',
    author: 'Albert Gomez',
    sections: [
      {
        heading: '1. Major Industry & Ecosystem Developments',
        content:
          'Ethereum Layer 2s and specialized perpetual DEXs dominated late-December announcements: Kraken-backed Ink outlined its Q1 2027 INK plan, Jumper moved its Round 1 JUMP claim to Q1 2027, and VPERP launched a free post-quantum L1 testnet.',
        links: [
          { label: 'Ink (INK) Roadmap', url: '/news/kraken-backed-ink-layer-2-outlines-q1-2027-ink-token-plan' },
          { label: 'VPERP Testnet Coverage', url: '/news/vperp-announces-15m-funding-and-post-quantum-l1-perpetuals-testnet' },
        ],
      },
      {
        heading: '2. Emerging Opportunities & Safety First',
        content:
          'Before interacting with any new points program or testnet, review our new plain-English guides on spotting wallet drainers and separating confirmed airdrops from speculative points.',
        links: [
          { label: 'How to Spot a Fake Airdrop or Drainer', url: '/guides/spot-fake-airdrops-and-drainers' },
          { label: 'Points vs. Testnets vs. Retroactive Airdrops', url: '/guides/points-testnets-retroactive-airdrops' },
        ],
      },
    ],
  },
];
