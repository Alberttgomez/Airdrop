import type { NewsletterEdition } from '../types';

export const INITIAL_NEWSLETTER_EDITIONS: NewsletterEdition[] = [
  {
    id: 'nl-briefing-2026-12-31',
    slug: 'dropty-briefing-2026-12-31',
    format: 'Dropty Daily',
    title: 'Dropty Briefing: Ethereum Glamsterdam Jan 26, MetaMask Staking Cutoff & Year-End Security',
    summary:
      'Year-end briefing covering Ethereum’s scheduled 26 January Glamsterdam upgrade, MetaMask’s 31 January in-house staking shutdown, Bitcoin’s post-quantum draft convergence, and holiday wallet safety.',
    publishedAt: '2026-12-31T16:00:00Z',
    status: 'published',
    author: 'Albert Gomez',
    sections: [
      {
        heading: '1. Ethereum Upgrades & Staking Deadlines',
        content:
          'Ethereum’s Glamsterdam upgrade is scheduled in client releases for 26 January 2027 (ePBS, block-level access lists, and state gas repricing), while developers split the Hegotá post-quantum plan on 29 December so validators can register keys before wallets. Separately, MetaMask closes its in-house Validator and Pooled Staking on 31 January 2027.',
        links: [
          {
            label: 'Glamsterdam: What Changes Jan 26',
            url: '/news/ethereum-glamsterdam-upgrade-january-26-2027-what-changes',
          },
          {
            label: 'MetaMask Jan 31 Staking Shutdown Steps',
            url: '/news/metamask-closing-staking-products-january-31-what-to-do',
          },
          {
            label: 'Ethereum Staking Exit Queue Analysis',
            url: '/news/ethereum-staking-exit-queue-million-eth-december-2026',
          },
        ],
      },
      {
        heading: '2. Bitcoin, ETFs & January Regulation Calendar',
        content:
          'Bitcoin developers converged on optional legacy signatures in the Waystone post-quantum drafts on 30 December. Both BTC ($7.34B net outflows) and ETH (~$1.74B net outflows through 18 Dec) spot ETFs end 2026 with net withdrawals ahead of the 3 January CLARITY Act lapse and 18 January GENIUS Act effective date.',
        links: [
          {
            label: 'Bitcoin Quantum-Signature Drafts',
            url: '/news/bitcoin-developers-compromise-quantum-resistant-signatures-waystone',
          },
          {
            label: 'Ether ETFs & Staking Pivot',
            url: '/news/ether-etfs-2026-outflows-staking-pivot',
          },
          {
            label: 'Ether Digital Commodity Status in 2027',
            url: '/news/ether-digital-commodity-regulation-2027-clarity-genius',
          },
        ],
      },
      {
        heading: '3. Security & Funding Watch',
        content:
          'Chainalysis put 2026 crypto theft past $10 billion, and old token approvals drained Butter Network users over Christmas without any private key theft. On the deal desk, Circle committed $300M to Variational as Omni prepares to migrate to Arc.',
        links: [
          {
            label: 'Chainalysis: $10B Stolen in 2026',
            url: '/news/crypto-theft-record-10-billion-2026-chainalysis',
          },
          {
            label: 'Revoke Old Butter Network Approvals',
            url: '/news/butter-network-old-token-approvals-drained-wallets',
          },
          {
            label: 'Circle $300M Variational Commitment',
            url: '/news/circle-commits-300-million-variational-omni-arc',
          },
        ],
      },
    ],
  },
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
