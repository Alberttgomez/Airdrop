import type { NewsletterEdition } from '../types';

export const INITIAL_NEWSLETTER_EDITIONS: NewsletterEdition[] = [
  {
    id: 'nl-briefing-2027-01-01',
    slug: 'dropty-briefing-2027-01-01',
    format: 'Dropty Daily',
    title: 'Bitcoin opens 2027 near $49K',
    summary:
      '1 January 2027 briefing: Bitcoin opens the year near $49K after a 45% drop in 2026, U.S. spot Bitcoin ETFs close their first outflow year, five U.S. agencies list crypto algorithms to replace, Bittensor’s $36M RISC Zero patch gap, and January’s policy calendar. Not financial advice.',
    publishedAt: '2027-01-01T14:54:00Z',
    status: 'published',
    author: 'Albert Gomez',
    sections: [
      {
        heading: 'Markets Snapshot (1 Jan 2027)',
        content:
          'Bitcoin (BTC): ~$49,000–$49,534 (after touching $51,636 intraday on 31 Dec; 2026 return ~-45% per Anadolu Agency) · Ether (ETH): ~$1,607–$1,615 ($1,612 spot) · Solana (SOL): ~$60.55 · Alternative.me Crypto Fear & Greed Index: 19 (Extreme Fear). U.S. equity and ETF desks are closed today for New Year’s Day; ETF trading and flow data resume 2 January. Informational only — Not financial advice.',
        links: [{ label: 'Open Live Markets Dashboard', url: '/markets' }],
      },
      {
        heading: '1. Bitcoin Opens 2027 Near $49K After a 45% Fall in 2026',
        content:
          'Bitcoin touched $51,636 (+5.8% intraday) on 31 December alongside ~$306M in 24h short liquidations, post-quantum developer progress, and late ETF inflows, before slipping below $50K on hawkish December Fed minutes and Iran geopolitical risk. Bitcoin closed 2026 down about 45% (versus ~17% down for gold) and opens 1 January near $49.5K–$49K with Fear & Greed at 19.',
        links: [
          {
            label: 'Read: Bitcoin Opens 2027 Near $49K',
            url: '/news/bitcoin-opens-2027-near-49k-after-45-percent-fall-2026',
          },
        ],
      },
      {
        heading: '2. Bitcoin ETFs Close Their First Year of Net Outflows',
        content:
          'U.S. spot Bitcoin ETFs recorded roughly $7.4 billion in net outflows across 2026—their first negative calendar year since launch—despite adding +$53.2M on 30 December (Fidelity FBTC +$56.7M, BlackRock IBIT -$8.7M, per Farside Investors). Spot Ether ETFs added +$21.9M on 30 December (ETHA +$56.4M, ETHB -$41.8M); U.S. markets reopen 2 January.',
        links: [
          {
            label: 'Read: Bitcoin ETFs Close First Year of Net Outflows',
            url: '/news/bitcoin-etfs-close-first-year-net-outflows-2026',
          },
        ],
      },
      {
        heading: '3. Five US Agencies Name the Crypto Algorithms to Replace Now',
        content:
          'NSA, NIST, CISA, ODNI, and ONCD flagged pairing-based cryptography, DSA, and deprecated Diffie-Hellman for immediate mitigation and elliptic curves under 384 bits (P-256, Ed25519, secp256k1) for accelerated transition. No break of Bitcoin or Ethereum has occurred; on 30 December Vitalik Buterin detailed EIP-8141 Frames to let wallets migrate to leanSPHINCS keys in one transaction without changing addresses.',
        links: [
          {
            label: 'Read: Five US Agencies Name Crypto Algorithms to Replace',
            url: '/news/five-us-agencies-name-crypto-algorithms-replace-now',
          },
        ],
      },
      {
        heading: '4. Bittensor Hack Drains $36M. The Patch Existed for 15 Days',
        content:
          'An attacker replaced signing keys on six Bittensor wallets without owner signatures on 30 December and drained five of ~229,157 TAO ($36M–$39M), halting the chain ~11 hours. Forged proofs exploited a RISC Zero verifier bug whose critical fix had been published 15 December; Opentensor Foundation pledged TAO restitution with nearly half repaid on 30 December.',
        links: [
          {
            label: 'Read: Bittensor Hack Drains $36M',
            url: '/news/bittensor-hack-drains-36m-patch-existed-15-days',
          },
        ],
      },
      {
        heading: "5. January Decides Crypto's Rules: CLARITY Lapses, GENIUS Begins",
        content:
          'The CLARITY Act lapses at noon on 3 January when Congress ends, forcing any successor market-structure bill to restart from scratch, while the GENIUS Act stablecoin law takes effect 18 January backed by OCC, FDIC (two-day redemption), Treasury, and NYDFS rules. Also on January’s calendar: EU MiCA stablecoin checkpoints around 8 January, Ethereum Glamsterdam on 26 January, and FOMC on 26–27 January. Not financial advice.',
        links: [
          {
            label: "Read: January Decides Crypto's Rules",
            url: '/news/january-decides-crypto-rules-clarity-lapses-genius-begins',
          },
        ],
      },
    ],
  },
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
    title: 'Dropty Briefing: Dec 31 Deadlines, Variational’s Arc Move & RISEx Withdrawal Cap',
    summary:
      'Year-end briefing covering Orbinum and Cancore’s December 31 cutoffs, Variational’s January 20 Arc TGE timeline, and RISEx’s post-incident withdrawal resumption.',
    publishedAt: '2026-12-30T14:00:00Z',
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
          'Circle committed $300M to Variational as Omni prepares to migrate to Circle’s Arc ahead of the January 20 VAR Genesis Distribution (32% of supply unlocked at TGE). Meanwhile, RISEx resumed withdrawals on December 29 with a temporary $600,000 daily platform-wide limit.',
        links: [
          {
            label: 'Read: Circle $300M Variational & Arc Deal',
            url: '/news/circle-commits-300-million-variational-omni-arc',
          },
          {
            label: 'View: RISEx Listing & Risk Notes',
            url: '/airdrop/risex',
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
    publishedAt: '2026-12-28T16:00:00Z',
    status: 'published',
    author: 'Albert Gomez',
    sections: [
      {
        heading: '1. Major Industry & Ecosystem Developments',
        content:
          'Ethereum Layer 2s and specialized perpetual DEXs dominated late-December announcements: Kraken-backed Ink outlined its Q1 2027 INK plan, Jumper moved its Round 1 JUMP claim to Q1 2027, and VPERP launched a free post-quantum L1 testnet.',
        links: [
          { label: 'Ink (INK) Research Profile', url: '/airdrop/ink-chain' },
          { label: 'VPERP Testnet Profile', url: '/airdrop/vperp' },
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
