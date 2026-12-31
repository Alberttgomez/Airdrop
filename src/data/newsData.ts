import type { NewsArticle, NewsCategory } from '../types';

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Bitcoin',
  'Ethereum',
  'Solana',
  'Altcoins',
  'DeFi',
  'NFTs',
  'Web3',
  'Regulation',
  'Exchanges',
  'Market Analysis',
  'Blockchain Technology',
  'Security',
  'Funding and Investments',
  'Industry News',
];

/**
 * Original editorial news articles grounded strictly in verified primary sources
 * (zero invented quotes, prices, or statistics).
 */
export const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-variational-arc-migration',
    slug: 'variational-omni-migrates-to-circle-arc-ahead-of-var-tge',
    headline: 'Variational Confirms Omni Migration to Circle’s Arc Ahead of January VAR Distribution',
    alternativeHeadline: 'Variational Sets January 20 VAR Genesis Distribution on Arc Network',
    seoTitle: 'Variational Migrates Omni to Circle’s Arc Ahead of VAR TGE',
    metaDescription:
      'Variational confirmed its Omni derivatives platform is moving from Arbitrum to Circle’s Arc ahead of the January 20, 2027 VAR Genesis Distribution.',
    summary:
      'Following its $110M Series B and strategic partnership with Circle, Variational confirmed a 32% VAR Genesis Distribution on Arc with registration open through February 27, 2027.',
    body: [
      'On-chain derivatives protocol Variational has confirmed that its flagship perpetuals and RFQ application, Omni, is migrating from Arbitrum to Circle’s Arc blockchain ahead of the VAR token generation event scheduled for January 20, 2027.',
      'According to Variational’s official tokenomics documentation, 320,000,000 VAR—representing 32% of the 1 billion total supply—is allocated to eligible point holders under its Genesis Distribution, 100% unlocked at TGE. Team (20%) and investor (30%) allocations remain subject to a 12-month cliff followed by multi-year linear vesting.',
      'The migration follows Variational’s November 2026 Series B announcement ($110 million led by Bain Capital Crypto) and a December 22, 2026 strategic partnership announcement from Circle committing $300 million to bring derivatives trading to Arc, including $100 million tied to the Series B subject to closing conditions.',
      'Users holding at least 1 point must register and accept the VAR Airdrop Program Terms directly inside omni.variational.io using the same self-custodial EVM wallet before February 27, 2027 (00:00 UTC). Variational warns that no separate checker site exists and no VAR token contract is live prior to TGE.',
    ],
    category: 'DeFi',
    tags: ['Variational', 'Arc', 'Circle', 'Perp DEX', 'DeFi'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official Variational blog, docs, and Circle pressroom.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'Dropty coverage of Variational Omni migration to Circle Arc',
    sources: [
      { label: 'Variational Blog — VAR Tokenomics & TGE', url: 'https://www.variational.io/blog/var-tokenomics-and-tge-timing' },
      { label: 'Variational Official Docs', url: 'https://docs.variational.io/token/usdvar' },
      { label: 'Circle Pressroom Announcement', url: 'https://www.circle.com/pressroom/variational-and-circle-announce-strategic-partnership-to-bring-derivatives-trading-to-arc' },
    ],
  },
  {
    id: 'news-genlayer-tge-claim',
    slug: 'genlayer-launches-gen-token-and-season-2-testnet-clarke',
    headline: 'GenLayer Launches GEN Token With One-Time Vesting Claim Rule as Season 2 Opens',
    seoTitle: 'GenLayer Launches GEN Token and Opens Season 2 & Testnet Clarke',
    metaDescription:
      'GenLayer’s GEN token is live across GenLayer Chain, Ethereum, and Base. Learn the irreversible Season 1 claim rule and what is open in Season 2.',
    summary:
      'GEN went live on December 15, 2026 across GenLayer Chain, Ethereum, and Base. Season 1 claimers face a critical one-time claim mechanic while Season 2 opens to new builders and validators.',
    body: [
      'AI-consensus blockchain network GenLayer launched its native GEN token on December 15, 2026, introducing a 4.2 billion genesis supply with approximately 16% (673.24 million GEN) unlocked at launch. GEN operates as the native gas asset on GenLayer Chain and as bridged ERC-20 contracts on Ethereum and Base.',
      'A critical detail for pre-registered Season 1 participants is GenLayer’s vesting structure: allocations unlock 20% at TGE and 80% linearly over four months, but wallets can execute only a single claim. Claiming before full vesting permanently forfeits any remaining locked tokens.',
      'For users who missed the October 2026 registration window, GenLayer has opened Points Season 2, Testnet Clarke (Epoch 2), and a four-week Rally creator campaign backed by a 250,000 GEN prize pool. As with all points programs, Season 2 and testnet participation carry no guaranteed token conversion.',
    ],
    category: 'Blockchain Technology',
    tags: ['GenLayer', 'AI', 'Ethereum', 'Base', 'Layer 2'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official GenLayer documentation and portal.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'GenLayer GEN token launch and Season 2 overview',
    sources: [
      { label: 'GenLayer Token Documentation', url: 'https://docs.genlayer.com/gen-token' },
      { label: 'GenLayer Foundation Portal', url: 'https://portal.genlayer.foundation' },
    ],
  },
  {
    id: 'news-risex-security-withdrawals',
    slug: 'risex-resumes-withdrawals-with-temporary-daily-limit-after-security-incident',
    headline: 'RISEx Resumes Withdrawals With $600K Daily Cap Following December Security Incident',
    seoTitle: 'RISEx Resumes Withdrawals With Temporary $600K Daily Platform Cap',
    metaDescription:
      'RISE Chain’s flagship perpetuals DEX resumed withdrawals on December 29, 2026 with a temporary $600,000 daily platform-wide limit while Season 1 continues.',
    summary:
      'After pausing withdrawals during a December security incident, RISEx reopened withdrawals on December 29 with a temporary $600K/day cap and stated no user funds were lost.',
    body: [
      'RISEx, the perpetual futures exchange built on Ethereum Layer 2 RISE Chain, resumed user withdrawals on December 29, 2026 under a temporary platform-wide withdrawal cap of $600,000 per day following a recent security incident.',
      'According to team communications, no user funds were lost during the incident, though the temporary cap remains in place as a precautionary measure while operations normalize. RISEx remains on a gated mainnet with centralized sequencers during its current stage.',
      'The episode highlights why traders participating in early Layer 2 points campaigns—such as RISEx’s Season 1: Ignite distributing 200,000 RISE Points weekly—should treat deposited margin capital as high risk and avoid overexposing funds to unverified future token conversions.',
    ],
    category: 'Security',
    tags: ['RISEx', 'Security', 'Ethereum', 'Layer 2', 'Perp DEX'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-30',
    featured: true,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official RISEx status and RISE Chain documentation.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'RISEx withdrawal resumption and Layer 2 security analysis',
    sources: [
      { label: 'RISEx Official Platform', url: 'https://www.rise.trade/' },
      { label: 'RISE Points Season 1 Overview', url: 'https://blog.risechain.com/rise-points-season-1-ignite-everything-you-need-to-know/' },
    ],
  },
  {
    id: 'news-kraken-ink-q1-2027-roadmap',
    slug: 'kraken-backed-ink-layer-2-outlines-q1-2027-ink-token-plan',
    headline: 'Kraken-Backed Ink Layer 2 Outlines Q1 2027 INK Token Plan and Ecosystem Distribution',
    seoTitle: 'Ink Layer 2 Outlines Q1 2027 INK Token Plan via Kraken Drops',
    metaDescription:
      'Ink confirmed a 1 billion fixed-supply INK ERC-20 token planned for Q1 2027, including Kraken Drops eligibility for active clients and ecosystem users.',
    summary:
      'Ink Foundation and Kraken confirmed a 1B fixed-supply INK token targeted for Q1 2027, reserving 50% for the ecosystem while keeping exact airdrop ratios unannounced.',
    body: [
      'Ink, the Ethereum OP Stack Layer 2 incubated by the team behind Kraken, has outlined a Q1 2027 target window for launching its fixed-supply 1,000,000,000 INK ERC-20 token.',
      'Kraken confirmed that INK will be distributed in part through Kraken Drops for eligible active clients and on-chain Ink ecosystem participants, alongside Ink Points on Kraken Pro. Initial high-level allocations list 50% for ecosystem initiatives, 37% for network/reserves, 10% for team/contributors, and 3% for a public sale.',
      'Users should note that the 50% ecosystem bucket does not represent a single airdrop, and neither snapshot dates nor Ink Points conversion ratios have been published. No INK contract address or claim portal is live as of late December 2026.',
    ],
    category: 'Ethereum',
    tags: ['Ink', 'Kraken', 'Ethereum', 'OP Stack', 'Layer 2'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-30',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official Ink 2027 preview and Kraken blog.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'Kraken-backed Ink Layer 2 token roadmap',
    sources: [
      { label: 'Ink 2027 Preview', url: 'https://inkonchain.com/2027preview' },
      { label: 'Kraken Blog — Integrating INK Token', url: 'https://blog.kraken.com/news/integrating-ink-token' },
    ],
  },
  {
    id: 'news-vperp-funding-post-quantum-l1',
    slug: 'vperp-announces-15m-funding-and-post-quantum-l1-perpetuals-testnet',
    headline: 'VPERP Announces $15M Funding and Launches Public Testnet for Post-Quantum L1 Perpetuals',
    seoTitle: 'VPERP Raises $15M and Launches Post-Quantum L1 Perpetuals Testnet',
    metaDescription:
      'VPERP launched a free public testnet for its EVM-compatible post-quantum Layer 1 perpetuals engine alongside a $15M private funding announcement.',
    summary:
      'The new perpetuals Layer 1 opened a free public testnet granting mainnet whitelist priority, though investors remain unnamed and no token has been confirmed.',
    body: [
      'Perpetuals protocol VPERP announced $15 million in private and strategic funding on December 22, 2026, following the December 18 launch of its public testnet powered by the VCore Layer 1 matching engine.',
      'VPERP differentiates itself by integrating post-quantum cryptographic primitives from genesis while maintaining EVM wallet compatibility. Active testnet participants using faucet tUSDC receive priority consideration for the closed mainnet alpha targeted for Q1–Q2 2027.',
      'Readers should distinguish access whitelists from token distributions: VPERP has not confirmed any token or airdrop, security audits remain in prototype stage, and investors in the funding announcement have not been publicly named.',
    ],
    category: 'Funding and Investments',
    tags: ['VPERP', 'Funding', 'Testnet', 'Perp DEX', 'Post-Quantum'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-30',
    featured: false,
    status: 'published',
    confidence: 'Medium',
    editorialNote: 'Funding amount is from company press release via GlobeNewswire; investors unnamed.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'VPERP $15M funding and post-quantum testnet launch',
    sources: [
      { label: 'VPERP Official Blog', url: 'https://vperp.io/blog/quantum-resistant-from-genesis' },
      { label: 'GlobeNewswire Release', url: 'https://www.globenewswire.com/news-release/2026/12/22/3426307/0/en/vperp-raises-15m-and-launches-public-testnet-for-native-post-quantum-l1-perpetuals-trading.html' },
    ],
  },
];
