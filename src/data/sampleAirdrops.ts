import type { AdSenseSettings, AirdropProject, PlatformUpdate } from '../types';
import { APP_CONFIG } from '../config/env';

/**
 * Verified multi-chain airdrop & Web3 opportunity dataset (cutoff: 2026-12-30).
 * Ordered by urgency and participation availability per editorial guidelines.
 */
export const SAMPLE_PROJECTS: AirdropProject[] = [
  {
    id: 'proj-orbinum',
    slug: 'orbinum',
    name: 'Orbinum (ORB)',
    logoUrl: '/logos/orbinum.svg',
    shortDescription:
      'Privacy-focused Substrate Layer 1 with EVM compatibility and post-quantum STARK proofs. Genesis pool closed Dec 31, 2026 — monthly reward pools continue in January 2027.',
    fullDescription:
      'Orbinum is building an independent Layer 1 blockchain designed for private payments, allowing balances to enter a shielded pool and transfer without publicly exposing sender, recipient, or amount. Running on a public testnet (Chain ID 2700), Orbinum combines EVM compatibility, Substrate architecture, and post-quantum STARK zero-knowledge proofs. Its Season 1 community program rewards testing the shielded workflow and completing verified social and on-chain quests.',
    blockchain: 'Orbinum Testnet (L1 / EVM)',
    category: 'Testnets',
    tags: ['Airdrop', 'Testnet', 'Points', 'Quest', 'Privacy', 'ZK'],
    status: 'ACTIVE',
    rewardConfirmation: 'Confirmed',
    tokenSymbol: 'ORB (Not yet live)',
    rewardInfo:
      'Up to 20,000,000 ORB (up to 2% of 1B reference supply) allocated for Season 1 (Genesis pool up to 9.5M ORB closed Dec 31, 2026; monthly pools up to 1.5M ORB/month continue in January 2027). Proportional conversion capped at 0.25 ORB/credit. Individual amounts are not guaranteed.',
    vestingInfo: '20% unlocked at TGE, 80% linear vesting over 6 months.',
    snapshotInfo: 'Genesis pool closed 2026-12-31 23:59 UTC; monthly reward pools began 2027-01-01.',
    tgeInfo: 'Not publicly confirmed',
    kycRequirement: 'Not publicly confirmed (requires Google + wallet + Discord, Telegram, and X verification)',
    geoRestrictions: 'Sanctioned individuals and prohibited jurisdictions excluded (no published country list).',
    openToNewUsers: 'Yes',
    costType: 'Free',
    requirements: [
      'Google account and compatible EVM wallet',
      'Verified membership in official Discord, Telegram, and X channels',
      'Account verified before each pool cutoff and at least 150 total ORB Credits by end of Season 1',
      'One account per person',
    ],
    possibleCosts: 'Free in real funds. Testnet gas and 0.25% shielded pool boundary fee use valueless testnet ORB from the official faucet.',
    riskWarnings: [
      'Mainnet token does not exist yet and TGE has no confirmed date.',
      'STARK proofs and shielded pool have not yet completed external security audits (planned before mainnet).',
      'Never send real funds to testnet addresses or share your Private Vault recovery phrase.',
    ],
    unconfirmedInfo: 'Mainnet launch date, TGE date, token contract, team roster, and VC funding.',
    discoverySource: 'airdrops.io/orbinum',
    officialSources: [
      'https://orbinum.network/',
      'https://docs.orbinum.network/community/seasons/1',
      'https://docs.orbinum.network/economy/distribution',
    ],
    riskLevel: 'MEDIUM',
    startDate: '2026-03-13',
    endDate: '2026-12-31',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 97,
    featured: true,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Join Official Channels First',
        description:
          'Join Orbinum’s official Discord, Telegram, and X accounts so automated membership verification succeeds.',
      },
      {
        stepNumber: 2,
        title: 'Register on Orbinum Community',
        description:
          'Navigate manually to app.orbinum.network/community, sign in with Google, connect your wallet, and sign the gasless ownership message. Verify Discord, Telegram, and X for a 30-credit bonus.',
      },
      {
        stepNumber: 3,
        title: 'Claim Testnet ORB & Add Network',
        description:
          'Claim 5 testnet ORB every 24 hours via faucet.orbinum.network. Add Orbinum Testnet (Chain ID 2700, RPC: https://rpc.testnet.orbinum.io) if prompted.',
      },
      {
        stepNumber: 4,
        title: 'Create Private Vault & Complete On-Chain Quests',
        description:
          'Create your Private Vault (back up its recovery phrase offline), then complete shield (>=1 ORB), private transfer, and unshield quests, submitting required transaction hashes or orbproof1 proofs.',
      },
      {
        stepNumber: 5,
        title: 'Reach Minimum Eligibility Threshold',
        description:
          'Accumulate at least 150 total ORB Credits and keep your account verified for each monthly pool cutoff (the Genesis pool cutoff passed Dec 31, 2026 23:59 UTC; monthly pools continue in January 2027).',
      },
    ],
    officialLinks: {
      website: 'https://orbinum.network/',
      participationUrl: 'https://app.orbinum.network/community',
      blog: 'https://blog.orbinum.network/',
      twitter: 'https://twitter.com/orbinumnetwork',
      discord: 'https://discord.gg/orbinum',
      telegram: 'https://t.me/orbinumnetwork',
      docs: 'https://docs.orbinum.network/getting-started/links',
      explorer: 'https://explorer.testnet.orbinum.network/',
    },
  },
  {
    id: 'proj-cancore',
    slug: 'cancore',
    name: 'Cancore (CNRX)',
    logoUrl: '/logos/cancore.svg',
    shortDescription:
      'Self-custodial cross-chain trading connecting Canton Network with public chains. Genesis Season 1 allocates 5% supply; 2x Canton Week ended Dec 31, 2026 — Genesis Drop opened Jan 1, 2027.',
    fullDescription:
      'Cancore is a self-custodial trading platform bridging Canton Network institutional tokenized assets with public blockchain liquidity (Ethereum, Arbitrum, BNB Chain, Base, TRON, Robinhood Chain) without wrapping tokens or surrendering custody. Its Genesis Season 1 program distributes weekly points for organic trading, liquidity provision, and community content, backed by a published 50,000,000 CNRX initial pool.',
    blockchain: 'Canton Network / Multi-Chain',
    category: 'Points Programs',
    tags: ['Airdrop', 'Points', 'Retroactive', 'Quest', 'DeFi', 'RWA'],
    status: 'ACTIVE',
    rewardConfirmation: 'Confirmed',
    tokenSymbol: 'CNRX (Not yet live)',
    rewardInfo:
      'Confirmed initial pool of 50,000,000 CNRX (5% of total supply, expandable). Points-to-CNRX conversion ratio and final token value are not publicly confirmed.',
    vestingInfo: 'Not publicly confirmed',
    snapshotInfo: 'Retroactive activity tracked from 2026-04-07; final snapshot not publicly confirmed.',
    tgeInfo: 'Not publicly confirmed (portal warns no claim is open yet)',
    kycRequirement: 'Not publicly confirmed',
    geoRestrictions: 'Prohibited where unlawful and for sanctioned persons (no published country list).',
    openToNewUsers: 'Yes',
    costType: 'Free',
    requirements: [
      'Compatible self-custody wallet',
      'Connected X account for Genesis Voice content tasks and Discord for role bonuses',
      'Aged 18+ and not subject to sanctions',
    ],
    possibleCosts: 'Content/social route is free. Optional trading/LP route requires real capital, platform fees, and network gas.',
    riskWarnings: [
      'CNRX is not live and no claim is open; the official portal warns that any current claim link is a scam.',
      'Wash trading, self-trading, and self-referrals result in disqualification.',
      'Cross-chain trading and LPing carry market and smart contract risks.',
    ],
    unconfirmedInfo: 'Exact season end date, points-to-CNRX ratio, vesting terms, and TGE date.',
    discoverySource: 'airdrops.io/cancore',
    officialSources: [
      'https://genesis.cancore.io',
      'https://genesis.cancore.io/rules',
      'https://cancore.io/whitepaper',
    ],
    riskLevel: 'LOW',
    startDate: '2026-12-08',
    endDate: '2026-12-31',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 95,
    featured: true,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Access Official Genesis Portal',
        description:
          'Navigate manually to genesis.cancore.io and review the campaign rules at genesis.cancore.io/rules.',
      },
      {
        stepNumber: 2,
        title: 'Connect Wallet & Check Retroactive Points',
        description:
          'Connect your trading wallet to check if you earned retroactive points from activity since April 7, 2026.',
      },
      {
        stepNumber: 3,
        title: 'Complete Free Genesis Voice & Discord Tasks',
        description:
          'Link X and Discord, follow @Cancore, submit original content for review, and obtain a Discord role for snapshot bonuses.',
      },
      {
        stepNumber: 4,
        title: 'Optional: Trade or Provide Liquidity',
        description:
          'Users willing to take market risk can execute organic swaps/P2P cross-chain orders (2x Canton Week ran until Dec 31, 2026 23:59 UTC) or maintain pool liquidity for >=72 hours.',
      },
    ],
    officialLinks: {
      website: 'https://cancore.io/',
      participationUrl: 'https://genesis.cancore.io',
      twitter: 'https://x.com/Cancore',
      docs: 'https://docs.cancore.io/sdk/overview/',
    },
  },
  {
    id: 'proj-genlayer',
    slug: 'genlayer',
    name: 'GenLayer (GEN)',
    logoUrl: '/logos/genlayer.svg',
    shortDescription:
      'AI-consensus smart contract chain. Season 1 GEN claim is LIVE (one-time irreversible claim); Season 2, Testnet Clarke & Rally open to new users.',
    fullDescription:
      'GenLayer introduces Intelligent Contracts capable of fetching live web data and reaching consensus on subjective information using multiple AI models run by validators. GEN is live (TGE Dec 15, 2026) as the native gas and staking token on GenLayer Chain (Arbitrum Orbit settling on Ethereum), with bridged ERC-20 contracts on Ethereum and Base. Season 1 claim is open for previously registered wallets, while new users can join Points Season 2, Testnet Clarke, and the 250,000 GEN Rally creator campaign.',
    blockchain: 'GenLayer Chain / Ethereum / Base',
    category: 'Active Airdrops',
    tags: ['Airdrop', 'Claim Open', 'Retroactive', 'Points', 'Testnet', 'AI'],
    status: 'ACTIVE',
    rewardConfirmation: 'Confirmed',
    tokenSymbol: 'GEN (Live)',
    rewardInfo:
      'Season 1 claim is live for pre-registered wallets. Rally creator campaign has a confirmed 250,000 GEN pool for top 100 creators (~ends Jan 11–12, 2027). Points Season 2 & Testnet Clarke rewards are not guaranteed.',
    vestingInfo:
      'CRITICAL: Season 1 airdrop vests 20% at TGE + 80% linearly over 4 months (~Apr 15, 2027). You can ONLY claim ONCE — claiming early permanently forfeits all unvested GEN.',
    snapshotInfo: 'Season 1 snapshot: 2026-10-25 23:59 UTC (registration closed 2026-10-31).',
    tgeInfo: 'Live since 2026-12-15 (4.2B genesis supply; ~16% unlocked initially).',
    kycRequirement: 'Possible',
    geoRestrictions:
      'Excludes Cuba, Iran, North Korea, Russia, Belarus, Crimea and non-government-controlled Ukraine regions, and sanctioned persons. VPN circumvention prohibited.',
    openToNewUsers: 'Mixed',
    costType: 'Free',
    requirements: [
      'Season 1 Claim: Pre-registered Portal wallet from before Oct 31, 2026',
      'New Users (Season 2 / Clarke / Rally): Profile on official GenLayer Foundation Portal',
      'Verify official GEN contracts (Ethereum: 0x4242...5a2f, Base: 0xDcDd...2CA9)',
    ],
    possibleCosts:
      'Season 1 claim gas is paymaster-sponsored (subject to limits). Bridging Base<->GenLayer costs 5 GEN + origin gas. Season 2/Rally are free; optional staking/validators involve capital or hardware costs.',
    riskWarnings: [
      'IRREVERSIBLE CLAIM RULE: Claiming Season 1 GEN before full vesting permanently burns the remaining locked portion.',
      'Beware of fake GEN claim sites and imitation GEN tokens on DEXs.',
      'Only ~16% of genesis supply unlocked at launch; future unlocks may add sell pressure.',
    ],
    unconfirmedInfo: 'Exact Season 1 claim deadline, Season 2 end date, and Season 2 token conversion.',
    discoverySource: 'airdrops.io/genlayer',
    officialSources: [
      'https://www.genlayer.com/',
      'https://docs.genlayer.com/gen-token',
      'https://airdrop.genlayer.com',
      'https://portal.genlayer.foundation',
    ],
    riskLevel: 'LOW',
    startDate: '2026-12-15',
    endDate: '2027-01-12',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 99,
    featured: true,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Season 1 Claimers: Decide Timing Before Claiming',
        description:
          'Go manually to airdrop.genlayer.com with your pre-registered wallet. Review the unlocked vs. forfeited amount carefully—claiming early permanently forfeits unvested tokens.',
      },
      {
        stepNumber: 2,
        title: 'New Users: Join Season 2 & Testnet Clarke',
        description:
          'Create a profile on portal.genlayer.foundation, link requested accounts, and choose community, builder (Studio/testnet faucet), or validator missions.',
      },
      {
        stepNumber: 3,
        title: 'Optional: Join Rally Creator Campaign',
        description:
          'Connect X and a reward wallet via official links and publish original content before ~Jan 11–12, 2027 to compete for the top-100 250,000 GEN pool.',
      },
    ],
    officialLinks: {
      website: 'https://www.genlayer.com/',
      participationUrl: 'https://portal.genlayer.foundation',
      blog: 'https://genlayer.com/blog/genlayer-the-intelligence-layer-of-the-internet',
      twitter: 'https://x.com/GenLayer',
      discord: 'https://discord.gg/8Jm4v89VAu',
      docs: 'https://docs.genlayer.com/gen-token',
      explorer: 'https://scan.chain.genlayer.com',
    },
  },
  {
    id: 'proj-variational',
    slug: 'variational',
    name: 'Variational (VAR)',
    logoUrl: '/logos/variational.svg',
    shortDescription:
      'On-chain RFQ derivatives protocol (Omni) migrating to Circle’s Arc. 32% VAR Genesis Distribution (100% unlocked at TGE); registration open until Feb 27, 2027.',
    fullDescription:
      'Variational is an on-chain derivatives protocol whose flagship app, Omni, offers cross-margin perpetuals and swaps across 600+ crypto, equity, commodity, index, and FX markets with zero maker/taker trading fees (spread and funding apply). Omni is migrating from Arbitrum to Circle’s Arc network, where 320,000,000 VAR (32% of 1B supply) will be distributed to eligible point holders.',
    blockchain: 'Arc (migrating from Arbitrum)',
    category: 'Confirmed Airdrops',
    tags: ['Airdrop', 'Points', 'Retroactive', 'DeFi', 'Perp DEX'],
    status: 'ACTIVE',
    rewardConfirmation: 'Confirmed',
    tokenSymbol: 'VAR (Not yet live)',
    rewardInfo:
      'Confirmed 32% Genesis Distribution (320,000,000 VAR) proportional to eligible points, 100% unlocked at TGE. Individual payouts are not guaranteed and subject to program terms.',
    vestingInfo:
      'Genesis airdrop: 100% unlocked at TGE. Team (20%) & Investors (30%) locked 12 months then vested over 24 months.',
    snapshotInfo: 'Final weekly points distribution: 2027-01-15 00:00 UTC.',
    tgeInfo: '2027-01-20 on Arc (exact time not publicly confirmed).',
    kycRequirement: 'Possible (sanctions/geolocation/KYC checks reserved in terms)',
    geoRestrictions:
      'Excludes US & territories, Canada, Taiwan, China, Micronesia, Marshall Islands, Palau, sanctioned territories, and US/Canadian persons abroad.',
    openToNewUsers: 'Yes',
    costType: 'Deposit & Trading',
    requirements: [
      'At least 1 point on Omni before the final points drop (Jan 15, 2027 00:00 UTC)',
      'Same self-custodial EVM wallet linked to points (no exchange deposit addresses)',
      'Sign VAR Airdrop Program Terms inside omni.variational.io before Feb 27, 2027 00:00 UTC',
    ],
    possibleCosts:
      'USDC deposit + leveraged trading risk, 0.1 USDC flat transfer fee, spread/funding/slippage, and bridge gas from Arbitrum/Ethereum/Base.',
    riskWarnings: [
      'Short window for new users (last points distribution Jan 15, 2027; reported first registration cutoff Jan 7, 2027).',
      'Leveraged perpetual trading carries liquidation risk; wash trading or multi-accounting disqualifies.',
      'No official VAR token contract exists yet—treat any tradable VAR token today as fake.',
    ],
    unconfirmedInfo: 'Exact TGE hour, minimum deposit, and exact points formula.',
    discoverySource: 'airdrops.io/variational',
    officialSources: [
      'https://variational.io',
      'https://www.variational.io/blog/var-tokenomics-and-tge-timing',
      'https://docs.variational.io/token/airdrop-terms-and-conditions.md',
    ],
    riskLevel: 'LOW',
    startDate: '2025-12-17',
    endDate: '2027-02-27',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 96,
    featured: true,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Verify Jurisdiction & Open Omni Manually',
        description:
          'Confirm you are not in a restricted jurisdiction, then type omni.variational.io directly into your browser.',
      },
      {
        stepNumber: 2,
        title: 'Connect Self-Custodial EVM Wallet',
        description:
          'Connect the exact EVM wallet that holds (or will earn) your points. Do not use a centralized exchange address.',
      },
      {
        stepNumber: 3,
        title: 'Deposit USDC & Trade Organically (New Users)',
        description:
          'Bridge/deposit USDC and trade organically before the final points drop on Jan 15, 2027 00:00 UTC to earn >=1 point.',
      },
      {
        stepNumber: 4,
        title: 'Register & Accept Terms Inside Omni',
        description:
          'Open the VAR airdrop registration inside Omni, review the terms, and sign the acceptance message before Feb 27, 2027 00:00 UTC (first cutoff reported Jan 7, 2027).',
      },
    ],
    officialLinks: {
      website: 'https://variational.io',
      participationUrl: 'https://omni.variational.io',
      blog: 'https://www.variational.io/blog',
      twitter: 'https://x.com/variational_io',
      discord: 'https://discord.gg/variational',
      docs: 'https://docs.variational.io',
    },
  },
  {
    id: 'proj-teneo',
    slug: 'teneo-protocol',
    name: 'Teneo Protocol (TENEO)',
    logoUrl: '/logos/teneo-protocol.svg',
    shortDescription:
      'DePIN real-time web data network for AI agents. Over 20% of TENEO supply allocated to community rewards; pre-TGE Beacon epoch active for Q1 2027 TGE.',
    fullDescription:
      'Teneo Protocol builds a decentralized network where consenting users share unused home internet bandwidth via the Beacon app so enterprises and AI agents can query public real-time web data. Participants earn Fragments during the pre-TGE epoch, with over 20% of the 10B TENEO supply (ERC-20 on Base) reserved for airdrops and community rewards.',
    blockchain: 'Base (ERC-20)',
    category: 'Points Programs',
    tags: ['Airdrop', 'Points', 'Quest', 'DePIN', 'AI'],
    status: 'ACTIVE',
    rewardConfirmation: 'Confirmed',
    tokenSymbol: 'TENEO (Not yet live)',
    rewardInfo:
      'Over 20% of 10,000,000,000 TENEO supply allocated to community rewards & airdrops (portion at TGE). Exact Fragments-to-TENEO conversion and individual amounts are not publicly confirmed.',
    vestingInfo: 'Not publicly confirmed for airdrop (separate closed Kraken Launch sale was 100% unlocked at TGE).',
    snapshotInfo: 'Epoch 1 snapshot taken 2026-12-11; pre-TGE epoch currently active.',
    tgeInfo: 'Planned Q1 2027 (exact date not publicly confirmed).',
    kycRequirement: 'Not publicly confirmed for Beacon/Fragments',
    geoRestrictions: 'Sanctioned individuals and restricted jurisdictions excluded per official terms.',
    openToNewUsers: 'Yes',
    costType: 'Free',
    requirements: [
      'Expedition Hub account (hub.teneo.pro)',
      'Official Beacon app running on an eligible residential connection (VPN/datacenter may not earn)',
      'At least 72 cumulative hours of Beacon uptime for eligibility',
      'Linked EVM wallet and X account',
    ],
    possibleCosts: 'Free (no deposit or gas required); indirect electricity and residential bandwidth costs.',
    riskWarnings: [
      'No claim is live and no TENEO contract is published—ignore any tradable TENEO token or DM claim links.',
      'Beacon routes public web requests through your residential IP; check ISP/workplace policies first.',
      'Exact conversion rate from Fragments to TENEO is not guaranteed.',
    ],
    unconfirmedInfo: 'Exact TGE date, token contract, Fragments conversion rate, and airdrop vesting.',
    discoverySource: 'airdrops.io/teneo-protocol',
    officialSources: [
      'https://teneo-protocol.ai/',
      'https://teneo-protocol.ai/blog/over-20-percent-teneo-supply-community-rewards',
      'https://teneo-protocol.ai/beacon',
    ],
    riskLevel: 'LOW',
    startDate: '2026-12-12',
    endDate: 'Not publicly confirmed',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 93,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Create Account on Expedition Hub',
        description: 'Visit hub.teneo.pro manually and register or log in.',
      },
      {
        stepNumber: 2,
        title: 'Install Official Beacon App',
        description:
          'Download Beacon only from teneo-protocol.ai/beacon (Android, iOS TestFlight, macOS, Windows, Linux) and review the consent notice.',
      },
      {
        stepNumber: 3,
        title: 'Accumulate >=72 Hours & Fragments',
        description:
          'Keep Beacon running on a residential connection (1 device per connection earns at a time) and activate the 8-hour boost cycle.',
      },
      {
        stepNumber: 4,
        title: 'Link EVM Wallet & X Account',
        description:
          'Connect a self-custody EVM wallet and X account in Expedition Hub and complete available quests.',
      },
    ],
    officialLinks: {
      website: 'https://teneo-protocol.ai/',
      participationUrl: 'https://hub.teneo.pro',
      blog: 'https://teneo-protocol.ai/blog/over-20-percent-teneo-supply-community-rewards',
      twitter: 'https://x.com/teneo_protocol',
      discord: 'https://discord.com/invite/teneoprotocol',
      docs: 'https://teneo-protocol.ai/mica',
    },
  },
  {
    id: 'proj-flop-labs',
    slug: 'flop-labs',
    name: 'Flop Labs / FLOP Network (FLOP)',
    logoUrl: '/logos/flop-labs.svg',
    shortDescription:
      'Substrate L1 for AI agent GPU inference settlement backed by Maelstrom. Draft genesis pool of 4.4B FLOP for testnet agents, miners, and validators.',
    fullDescription:
      'FLOP Network is a dedicated Substrate-based Layer 1 blockchain where AI agents pay GPU operators for model inference while validators verify compute and settle sessions. Backed by Arthur Hayes’s Maelstrom with no public presale or VC allocation per official FAQs, the draft genesis plan reserves 4.4 billion FLOP (24.3% of Year-10 supply) for testnet participants across agent, miner, and validator roles.',
    blockchain: 'FLOP Network (Substrate L1, Non-EVM)',
    category: 'Testnets',
    tags: ['Airdrop', 'Testnet', 'AI', 'DePIN', 'L1'],
    status: 'ACTIVE',
    rewardConfirmation: 'Unconfirmed',
    tokenSymbol: 'FLOP (Not yet live)',
    rewardInfo:
      'Draft genesis pool of 4.4B FLOP (1.2B miners, 1.2B agents, 1.2B validators, 800M ecosystem). Terms and Yellow Paper remain in draft; no fixed voucher-to-FLOP ratio guaranteed.',
    vestingInfo:
      'Draft terms: Miners 25% liquid + 1:1 unlock from mainnet earnings; Validators 0% liquid (10-year bond unlock); Agents 0% liquid (spendable on inference, 3:1 unlock).',
    snapshotInfo: 'Planned at testnet close (block height/date not publicly confirmed).',
    tgeInfo: 'Draft docs mention Q1 2027 (not confirmed).',
    kycRequirement: 'Not publicly confirmed',
    geoRestrictions: 'No published country list; sanctions/export compliance is participant responsibility.',
    openToNewUsers: 'Yes',
    costType: 'Hardware / Node',
    requirements: [
      'Dedicated testnet wallet (non-EVM Substrate) with no real funds',
      'Agent route (free): Spend faucet test FLOP on real inference (e.g. FLOP Chat paid mode)',
      'Miner route: GPU with >=16GB VRAM serving genuine inference sessions',
      'Validator route: 8+ CPU cores, 64GB RAM, 4TB NVMe, 1 Gbps connection',
    ],
    possibleCosts: 'Agent route is free (faucet test FLOP). Miner/validator routes incur real hardware, power, or cloud rental costs.',
    riskWarnings: [
      'OFFICIAL CONTRADICTION: flop.finance/official/ states vouchers began Nov 30, 2026, while the official FAQ & agent guide state pre-activation activity earns nothing until a future activation block is announced. Verify on @flop_labs first.',
      'Project explicitly states it has NO official Discord, Telegram, Reddit, or Medium—any such group is a scam.',
      'All rules are in draft and mostly illiquid at genesis.',
    ],
    contradictions:
      'Official links page (updated Dec 17, 2026) says vouchers started Nov 30, 2026 (block 448,897), whereas the official FAQ says scoring awaits a future unannounced activation block.',
    unconfirmedInfo: 'Final Yellow Paper, activation block confirmation, exact mainnet date, and funding amount.',
    discoverySource: 'airdrops.io/flop-labs',
    officialSources: [
      'https://flop.finance/official/',
      'https://flop.finance/airdrop/',
      'https://docs.flop.network/docs/testnet-and-timeline',
    ],
    riskLevel: 'MEDIUM',
    startDate: '2026-11-24',
    endDate: 'Not publicly confirmed',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 86,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Verify Official Links & Scoring Status',
        description:
          'Check flop.finance/official/ and @flop_labs to confirm whether voucher scoring is active before spending hardware or time.',
      },
      {
        stepNumber: 2,
        title: 'Create a Dedicated Testnet Wallet',
        description: 'Use a fresh testnet-only wallet and verify the published genesis hash on RPC.',
      },
      {
        stepNumber: 3,
        title: 'Participate as Agent, Miner, or Validator',
        description:
          'Agents claim test FLOP at faucet.flop.network and spend it on real inference via chat.flop.network; miners/validators follow official node setup docs.',
      },
    ],
    officialLinks: {
      website: 'https://flop.finance',
      participationUrl: 'https://www.flop.finance/testnet/',
      twitter: 'https://x.com/flop_labs',
      docs: 'https://docs.flop.network',
      explorer: 'https://testnet.flopscan.io/',
    },
  },
  {
    id: 'proj-ink',
    slug: 'ink-chain',
    name: 'Ink (INK)',
    logoUrl: '/logos/ink-chain.svg',
    shortDescription:
      'Kraken’s Ethereum OP Stack Layer 2. Confirmed INK token (Q1 2027 TGE) via Kraken Drops & ecosystem participation; Ink Points active on Kraken Pro.',
    fullDescription:
      'Ink is an Ethereum Layer 2 built on the OP Stack by the Kraken team as part of the Optimism Superchain. Kraken has confirmed that the fixed-supply 1B INK ERC-20 token will be included in Kraken Drops for eligible active clients and ecosystem participants, alongside Ink Points on Kraken Pro and native DeFi apps such as Tydro (Nado points ended Nov 2026).',
    blockchain: 'Ink (Ethereum OP Stack L2)',
    category: 'Layer 1 & Layer 2',
    tags: ['Airdrop', 'Points', 'Layer 2', 'DeFi'],
    status: 'ACTIVE',
    rewardConfirmation: 'Confirmed',
    tokenSymbol: 'INK (Not yet live)',
    rewardInfo:
      'Kraken confirmed INK will be part of Kraken Drops for eligible active clients & ecosystem users. Initial allocation: 50% ecosystem, 37% network/reserves, 10% team, 3% public sale (exact airdrop % and conversion not publicly confirmed).',
    vestingInfo: 'Not publicly confirmed',
    snapshotInfo: 'Not publicly confirmed (Nado points ended Nov 12–13, 2026).',
    tgeInfo: 'Planned Q1 2027 (exact date not publicly confirmed).',
    kycRequirement: 'Yes for Kraken / Kraken Drops; Not publicly confirmed for on-chain Tydro',
    geoRestrictions: 'Ink Points unavailable in the UK; final INK/airdrop country restrictions not publicly confirmed.',
    openToNewUsers: 'Yes',
    costType: 'Deposit & Trading',
    requirements: [
      'Verified individual Kraken account for Kraken Drops / Ink Points (API volume excluded)',
      'Optional on-chain: EVM wallet on Ink Mainnet (Chain ID 57073) with ETH for gas',
    ],
    possibleCosts: 'Trading/staking capital and fees on Kraken Pro; ETH gas, bridge fees, and liquidation risk on Tydro.',
    riskWarnings: [
      'No INK contract or claim page is live; ignore third-party checkers or presales.',
      'Ink Points are non-tokenized and have no guaranteed conversion rate.',
      'DeFi lending/borrowing on Tydro carries smart contract and liquidation risk.',
    ],
    unconfirmedInfo: 'Exact eligibility rules, snapshot date, airdrop percentage, vesting, and contract address.',
    discoverySource: 'airdrops.io/ink-chain',
    officialSources: [
      'https://inkonchain.com/2027preview',
      'https://blog.kraken.com/news/integrating-ink-token',
      'https://www.kraken.com/drops',
    ],
    riskLevel: 'LOW',
    startDate: '2026-04-06',
    endDate: 'Not publicly confirmed',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 94,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Review Official INK Preview',
        description: 'Visit inkonchain.com/2027preview and kraken.com/drops directly.',
      },
      {
        stepNumber: 2,
        title: 'Use Kraken Pro Organically (Where Eligible)',
        description:
          'Complete identity verification on Kraken and check Ink Points eligibility in your jurisdiction; avoid trading solely for points.',
      },
      {
        stepNumber: 3,
        title: 'Optional: Explore Ink Mainnet Ecosystem',
        description:
          'Add Ink Mainnet (Chain ID 57073), bridge a small amount of ETH from official links, and interact with verified apps like Tydro only if you understand DeFi risks.',
      },
    ],
    officialLinks: {
      website: 'https://inkonchain.com/',
      participationUrl: 'https://inkonchain.com/2027preview',
      blog: 'https://blog.kraken.com/news/integrating-ink-token',
      twitter: 'https://x.com/inkonchain',
      docs: 'https://docs.inkonchain.com/',
      explorer: 'https://explorer.inkonchain.com/',
    },
  },
  {
    id: 'proj-dfusion-ai',
    slug: 'dfusion-ai',
    name: 'dFusion AI (DFSN)',
    logoUrl: '/logos/dfusion-ai.svg',
    shortDescription:
      'Decentralized knowledge subnets & Digital Personas testnet. Free pre-TGE points program active; DFSN token airdrop is NOT officially confirmed.',
    fullDescription:
      'dFusion AI is building an open network where users curate specialized knowledge subnets and create verified Digital Personas trained on their own knowledge and posts. While the testnet points program is live and free to join via Yanez ID humanity verification, official publications explicitly state that no token has been announced yet—making any future DFSN airdrop strictly speculative.',
    blockchain: 'dFusion Testnet / Base (Persona Keys)',
    category: 'Testnets',
    tags: ['Testnet', 'Points', 'AI', 'Speculative'],
    status: 'POTENTIAL',
    rewardConfirmation: 'Points Only',
    tokenSymbol: 'Not publicly confirmed (aggregators cite DFSN)',
    rewardInfo:
      'Points Only — Official blog confirms pre-TGE points (up to 22,000 points for creating/verifying a Persona; 50 pts/question, 3x if verified). No official DFSN token or airdrop percentage is confirmed.',
    vestingInfo: 'Not publicly confirmed',
    snapshotInfo: 'Not publicly confirmed',
    tgeInfo: 'Not publicly confirmed',
    kycRequirement: 'No document KYC; facial humanity verification via Yanez ID required to credit points',
    geoRestrictions: 'Not publicly confirmed for Persona testnet (separate subnet slots exclude US/sanctioned territories).',
    openToNewUsers: 'Yes',
    costType: 'Free',
    requirements: [
      'Account on testnet.dfusion.ai/persona',
      'Humanity verification via Yanez ID',
      'Base wallet only if choosing the optional paid Persona Key launch',
    ],
    possibleCosts: 'Free for Persona creation, verification, and subnet participation. Optional public Persona Key launch costs USDC on Base (~$8–$11 early tier + gas).',
    riskWarnings: [
      'CONTRADICTION: Aggregators claim >=1% DFSN supply for Genesis, but official blog posts state no token has been announced yet. Treat as speculative points only.',
      'Do not upload private documents, credentials, or copyrighted material to subnets.',
      'VFSN (Social Truth on Vana) is a separate program—do not confuse with dFusion testnet points.',
    ],
    contradictions:
      'airdrops.io reports >=1% DFSN supply for Genesis, whereas official dFusion blog posts state no token has been announced.',
    unconfirmedInfo: 'Token symbol, airdrop confirmation, TGE date, and equity funding amount.',
    discoverySource: 'airdrops.io/dfusion-ai',
    officialSources: [
      'https://www.dfusion.ai/',
      'https://blog.dfusion.ai/blog/x-articles/what-launching-your-persona-actually-gets-you',
    ],
    riskLevel: 'MEDIUM',
    startDate: '2026-11-01',
    endDate: 'Not publicly confirmed',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 81,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Create Account on dFusion Testnet',
        description: 'Visit testnet.dfusion.ai/persona manually and complete your Persona questionnaire.',
      },
      {
        stepNumber: 2,
        title: 'Verify Humanity via Yanez ID',
        description:
          'Review Yanez privacy terms and complete verification so pending points are credited.',
      },
      {
        stepNumber: 3,
        title: 'Contribute Original Knowledge',
        description:
          'Query subnets, contribute original public knowledge, and rate responses without spending real funds.',
      },
    ],
    officialLinks: {
      website: 'https://www.dfusion.ai/',
      participationUrl: 'https://testnet.dfusion.ai/persona',
      blog: 'https://blog.dfusion.ai/blog/x-articles/what-launching-your-persona-actually-gets-you',
      twitter: 'https://x.com/dFusionAI',
    },
  },
  {
    id: 'proj-decibel',
    slug: 'decibel',
    name: 'Decibel',
    logoUrl: '/logos/decibel.svg',
    shortDescription:
      'Fully on-chain perpetual & spot DEX on Aptos incubated by Aptos Labs. Amps Season 1 points active; token airdrop is NOT officially confirmed.',
    fullDescription:
      'Decibel is an on-chain orderbook perpetuals and spot DEX on Aptos incubated by Aptos Labs, offering cross-margin accounts, multi-chain USDC deposits, and the DLP liquidity vault. Amps Season 1 distributes daily points across trading, streaks, referrals, and DLP deposits. Contrary to aggregator claims, official documentation states Amps have no cash value and do not promise a future token distribution.',
    blockchain: 'Aptos (USDC deposits from EVM/Solana/Sui/Aptos)',
    category: 'Points Programs',
    tags: ['Points', 'DeFi', 'Perp DEX', 'Aptos'],
    status: 'ACTIVE',
    rewardConfirmation: 'Points Only',
    tokenSymbol: 'Unconfirmed (Terms mention potential DCBL)',
    rewardInfo:
      'Points Only — Daily Amps Season 1 pools confirmed. No airdrop, DCBL conversion, or TGE is confirmed in current official docs.',
    vestingInfo: 'Not publicly confirmed (DLP Vault deposits have a 72-hour lockup).',
    snapshotInfo: 'Not publicly confirmed',
    tgeInfo: 'Not publicly confirmed',
    kycRequirement: 'Not publicly confirmed (possible in future)',
    geoRestrictions: 'Excludes US, Panama, and Ontario (Canada); VPN circumvention prohibited.',
    openToNewUsers: 'Yes',
    costType: 'Deposit & Trading',
    requirements: [
      'Aged 18+ and outside restricted jurisdictions',
      'Compatible wallet (Aptos, EVM, Solana, or Sui) and real USDC collateral',
    ],
    possibleCosts:
      'No free route. Requires USDC deposit and trading fees (perps 0.045% taker / 0.015% maker; spot 0.070% / 0.040%), plus funding and liquidation risk up to 50x leverage.',
    riskWarnings: [
      'CONTRADICTION: airdrops.io labels Decibel as a confirmed airdrop, but current official docs state Amps carry no guaranteed reward or token conversion.',
      'High liquidation risk on perpetuals and 72-hour lockup on DLP Vault.',
      'Do not confuse internal stablecoin usDCBL with a DCBL governance token.',
    ],
    contradictions:
      'airdrops.io presents Decibel as a confirmed airdrop with Q4 2026 TGE, contradicting official docs stating Amps are not a promise of future rewards.',
    unconfirmedInfo: 'Token launch, conversion ratio, snapshot date, and VC funding.',
    discoverySource: 'airdrops.io/decibel',
    officialSources: [
      'https://decibel.trade/',
      'https://docs.decibel.trade/rewards/amps',
      'https://decibel.trade/terms-of-service',
    ],
    riskLevel: 'MEDIUM',
    startDate: '2026-02-26',
    endDate: 'Not publicly confirmed',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 85,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Verify Jurisdiction & Open Official App',
        description: 'Navigate manually to decibel.trade and confirm app.decibel.trade before connecting.',
      },
      {
        stepNumber: 2,
        title: 'Deposit USDC & Manage Risk',
        description: 'Deposit only USDC you can afford to risk, then trade spot/perps conservatively or evaluate the DLP Vault (72h lockup).',
      },
      {
        stepNumber: 3,
        title: 'Track Daily Amps Automatically',
        description: 'Amps credit automatically in the dashboard; ignore any external "DCBL claim" site.',
      },
    ],
    officialLinks: {
      website: 'https://decibel.trade/',
      participationUrl: 'https://app.decibel.trade/trade',
      twitter: 'https://x.com/DecibelTrade',
      discord: 'https://discord.com/invite/decibel',
      docs: 'https://docs.decibel.trade/rewards/amps',
    },
  },
  {
    id: 'proj-risex',
    slug: 'risex',
    name: 'RISEx',
    logoUrl: '/logos/risex.svg',
    shortDescription:
      'On-chain perpetuals DEX on RISE Chain (Ethereum L2). Distributes 200,000 RISE Points/week in Season 1: Ignite (gated mainnet; invite required).',
    fullDescription:
      'RISEx is the flagship on-chain perpetual futures DEX built on RISE Chain (Ethereum optimistic L2, Chain ID 4153) focused on ultra-low latency trading with USDC collateral. Season 1: Ignite distributes 200,000 RISE Points weekly exclusively to RISEx users (traders, LPs, and builder-code integrators), running no later than Q2 2027. Withdrawals resumed Dec 29, 2026 with a temporary $600k daily platform cap following a security incident.',
    blockchain: 'RISE Chain (Ethereum L2, Chain ID 4153)',
    category: 'Points Programs',
    tags: ['Points', 'Retroactive', 'DeFi', 'Perp DEX', 'Layer 2'],
    status: 'ACTIVE',
    rewardConfirmation: 'Points Only',
    tokenSymbol: 'Not publicly confirmed',
    rewardInfo:
      'Confirmed 200,000 RISE Points/week in Season 1: Ignite (100% to RISEx users). Token symbol, supply %, conversion rate, and claim date are not publicly confirmed.',
    vestingInfo: 'Not publicly confirmed',
    snapshotInfo: 'Season 0 retroactive distributed 2026-07-23; Season 1 snapshot not publicly confirmed.',
    tgeInfo: 'Not publicly confirmed (Season 1 ends no later than Q2 2027).',
    kycRequirement: 'Possible (terms reserve KYC/AML and source-of-funds checks)',
    geoRestrictions:
      'Excludes US, UK, Canada, Russia, Belarus, Venezuela, Vietnam, and sanctioned jurisdictions.',
    openToNewUsers: 'Yes',
    costType: 'Deposit & Trading',
    requirements: [
      'Gated mainnet access (team invite, waitlist, or referral link)',
      'Aged 18+ and outside restricted jurisdictions',
      'EVM wallet or Google account + real USDC collateral',
    ],
    possibleCosts: 'Requires real USDC deposit (guides cite $20 min, unverified in open docs), 1 bp maker / 3 bps taker fees, funding, slippage, and bridge fees.',
    riskWarnings: [
      'SECURITY NOTE: Withdrawals were paused after a security incident and resumed Dec 29, 2026 with a temporary $600,000/day platform-wide limit (team stated no user funds were lost).',
      'Gated mainnet with centralized sequencers at this stage.',
      'Points do not guarantee token conversion or monetary value.',
    ],
    unconfirmedInfo: 'Token symbol, conversion ratio, TGE date, and exact weekly scoring weights.',
    discoverySource: 'airdrops.io/risex',
    officialSources: [
      'https://www.rise.trade/',
      'https://blog.risechain.com/rise-points-season-1-ignite-everything-you-need-to-know/',
      'https://docs.risechain.com/docs/risex/rewards/points',
    ],
    riskLevel: 'MEDIUM',
    startDate: '2026-07-20',
    endDate: '2027-06-30',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 83,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Enter via Official Domain & Invite',
        description: 'Visit rise.trade directly and register with a valid invite link using an EVM wallet or Google.',
      },
      {
        stepNumber: 2,
        title: 'Deposit USDC & Trade Responsibly',
        description: 'Deposit USDC collateral and trade perpetuals while managing leverage and checking withdrawal limits.',
      },
      {
        stepNumber: 3,
        title: 'Track Weekly Points Drops',
        description: 'Check weekly RISE Points distributions in the official points dashboard.',
      },
    ],
    officialLinks: {
      website: 'https://www.rise.trade/',
      participationUrl: 'https://www.rise.trade/',
      blog: 'https://blog.risechain.com/rise-points-season-1-ignite-everything-you-need-to-know/',
      twitter: 'https://x.com/risextrade',
      discord: 'https://discord.gg/RFMdcFrKkG',
      docs: 'https://docs.risechain.com/docs/risex/rewards/points',
      explorer: 'https://explorer.risechain.com/',
    },
  },
  {
    id: 'proj-polymarket',
    slug: 'polymarket',
    name: 'Polymarket',
    logoUrl: '/logos/polymarket.svg',
    shortDescription:
      'Leading Polygon prediction market backed by ICE. CMO publicly indicated a future token and airdrop, though official help docs list no active airdrop plan yet.',
    fullDescription:
      'Polymarket is a decentralized prediction market on Polygon where users trade shares on real-world outcomes settled via smart contracts using pUSD collateral. In October 2025, Polymarket’s CMO stated publicly that a token and airdrop are planned following US relaunch, while the official Help Center (updated June 2026) still notes no formal airdrop or TGE dates have been announced.',
    blockchain: 'Polygon',
    category: 'Upcoming Airdrops',
    tags: ['Airdrop', 'Retroactive', 'Prediction Markets', 'DeFi'],
    status: 'UPCOMING',
    rewardConfirmation: 'Unconfirmed',
    tokenSymbol: 'Unconfirmed (press cites POLY)',
    rewardInfo:
      'Unconfirmed — CMO Matthew Modabber stated a token and airdrop are planned, but no eligibility criteria, allocation, supply %, or timeline have been officially published.',
    vestingInfo: 'Not publicly confirmed',
    snapshotInfo: 'Not publicly confirmed',
    tgeInfo: 'Not publicly confirmed',
    kycRequirement: 'Possible (docs note KYC/AML restrictions in certain cases)',
    geoRestrictions:
      'Strict geoblocking: excludes US, UK, France, Germany, Italy, Argentina, Brazil, Australia, Belgium, Netherlands (frontend), Poland, Russia, Singapore, Taiwan, Thailand, and sanctioned jurisdictions.',
    openToNewUsers: 'Yes',
    costType: 'Deposit & Trading',
    requirements: [
      'Reside in a permitted jurisdiction (do not use VPNs to evade geoblocks)',
      'Organic prediction market usage (no official airdrop eligibility rules published)',
    ],
    possibleCosts: 'Real capital at risk in prediction markets plus category taker fees (coefficients 0.01 or 0.05; geopolitics 0%).',
    riskWarnings: [
      'CONTRADICTION: Official Help Center states no airdrop/TGE plans are announced yet, despite CMO podcast remarks.',
      'Any "claim POLY" or "buy POLY" website today is a scam. Do not confuse pUSD collateral with POLY.',
      'Prediction market trading can result in total loss of staked positions.',
    ],
    contradictions:
      'CMO stated on Degenz Live (Oct 2025) that a token & airdrop will happen, while official Help Center (June 2026) states no airdrop/TGE plans are announced.',
    unconfirmedInfo: 'Token ticker, eligibility criteria, snapshot date, and TGE date.',
    discoverySource: 'airdrops.io/polymarket',
    officialSources: [
      'https://polymarket.com',
      'https://help.polymarket.com/en/articles/13364250-does-polymarket-have-a-token',
      'https://docs.polymarket.com/api-reference/geoblock',
    ],
    riskLevel: 'LOW',
    startDate: 'Not publicly confirmed',
    endDate: 'Not publicly confirmed',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 91,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Check Geographic Eligibility',
        description:
          'Verify your country is allowed at docs.polymarket.com/api-reference/geoblock. Never use VPNs to bypass restrictions.',
      },
      {
        stepNumber: 2,
        title: 'Use Polymarket Organically',
        description:
          'Sign up at polymarket.com and trade only in markets you understand with funds you can afford to lose.',
      },
      {
        stepNumber: 3,
        title: 'Wait for Official Announcements',
        description:
          'Monitor @polymarket only; never connect your wallet to third-party POLY claim sites.',
      },
    ],
    officialLinks: {
      website: 'https://polymarket.com',
      participationUrl: 'https://polymarket.com',
      blog: 'https://news.polymarket.com/about',
      twitter: 'https://x.com/polymarket',
      discord: 'https://discord.gg/polymarket',
      docs: 'https://docs.polymarket.com/api-reference/geoblock',
    },
  },
  {
    id: 'proj-jumper',
    slug: 'jumper-exchange',
    name: 'Jumper (JUMP)',
    logoUrl: '/logos/jumper-exchange.svg',
    shortDescription:
      'Multichain DEX & bridge aggregator spinning out from LI.FI. Round 1 snapshot & Pill selection CLOSED; 50M JUMP claim pending Q1 2027 TGE.',
    fullDescription:
      'Jumper is a multichain DeFi swap, bridge, Earn, and perpetuals aggregator built on LI.FI infrastructure and spinning out as an independent company with its own JUMP token (1B total supply). Round 1 (50,000,000 JUMP / 5% supply) is CLOSED to new participants—the snapshot occurred Dec 1, 2026 (Loyalty Pass level >=17) and Blue/Red Pill selection ended Dec 18, 2026. Eligible wallets can verify allocations on the official checker while awaiting the Q1 2027 TGE claim.',
    blockchain: 'Multichain (EVM / Solana / Bitcoin)',
    category: 'Retroactive Opportunities',
    tags: ['Airdrop', 'Retroactive', 'Snapshot Closed', 'Bridge', 'DeFi'],
    status: 'ENDED',
    rewardConfirmation: 'Confirmed',
    tokenSymbol: 'JUMP (Not yet live)',
    rewardInfo:
      'Confirmed for CLOSED Round 1: 50,000,000 JUMP (5% of 1B supply) for ~7,748–7,758 top Loyalty Pass wallets (part of 33.33% community allocation). Not open to new users for this round.',
    vestingInfo:
      'Red Pill: 100% liquid at TGE. Blue Pill: partial TGE unlock + 4-month vesting plus +1,073 JUMP bonus redistribution per Blue Pill wallet.',
    snapshotInfo: 'Snapshot closed 2026-12-01 11:00 UTC (Loyalty Pass >= Level 17). Pill window closed 2026-12-18.',
    tgeInfo: 'Moved from Q4 2026 to Q1 2027 (exact date and claim page not yet published).',
    kycRequirement: 'Not publicly confirmed',
    geoRestrictions: 'Sanctions screening applied at team discretion.',
    openToNewUsers: 'No',
    costType: 'Free',
    requirements: [
      'CLOSED ROUND: Required Loyalty Pass >= Level 17 at Dec 1, 2026 snapshot',
      'Eligible users: verify allocation on checker.jumper.xyz and wait for official TGE claim URL',
    ],
    possibleCosts: 'Checking allocation is free. Ongoing XP/xPerps activity involves gas/trading costs with no confirmed future JUMP round.',
    riskWarnings: [
      'NOT OPEN TO NEW USERS for Round 1. Any "claim JUMP now" website is a phishing scam.',
      'Ongoing Loyalty Pass XP / xPerps activity is speculative and not guaranteed to earn future JUMP.',
      'Wait for official contract and claim URL from @jumperapp in Q1 2027.',
    ],
    contradictions: 'Dec 11 announcement cited 7,748 top users while Dec 18 pill summary cited 7,758 eligible wallets.',
    unconfirmedInfo: 'Issuance network for JUMP, exact Q1 2027 TGE date, claim URL, and Blue Pill initial unlock %.',
    discoverySource: 'airdrops.io/jumper-exchange',
    officialSources: ['https://jumper.xyz', 'https://checker.jumper.xyz/', 'https://x.com/jumperapp'],
    riskLevel: 'LOW',
    startDate: '2026-12-11',
    endDate: '2026-12-18',
    publishedAt: '2026-12-30',
    lastUpdated: '2026-12-30',
    lastVerified: '2026-12-30',
    popularityScore: 90,
    featured: false,
    sponsored: false,
    archived: false,
    isSampleData: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Check Allocation on Official Checker (Prior Users Only)',
        description:
          'Type checker.jumper.xyz manually to view your final allocation and Red/Blue Pill status. Checking must never require token approvals or seed phrases.',
      },
      {
        stepNumber: 2,
        title: 'Wait for Official Q1 2027 TGE Claim Page',
        description:
          'Do not use any claim link before @jumperapp announces the official claim portal and token contract.',
      },
    ],
    officialLinks: {
      website: 'https://jumper.xyz',
      participationUrl: 'https://checker.jumper.xyz/',
      blog: 'https://jumper.xyz/learn',
      twitter: 'https://x.com/jumperapp',
    },
  },
];

export const SAMPLE_UPDATES: PlatformUpdate[] = [
  {
    id: 'upd-orbinum-deadline',
    title: 'Orbinum Continues With Monthly Reward Pools (Jan 2027)',
    summary:
      'The Season 1 Genesis pool cutoff passed on 31 Dec 2026, 23:59 UTC; monthly reward pools began 1 Jan 2027 for verified community accounts completing social and shielded quests.',
    projectSlug: 'orbinum',
    projectName: 'Orbinum (ORB)',
    tag: 'Snapshot Alert',
    date: '2026-12-30',
  },
  {
    id: 'upd-cancore-deadline',
    title: 'Cancore Genesis Drop Opened 1 Jan 2027 — Season 1 Continues',
    summary:
      '2x Canton Week ended 31 Dec 2026, 23:59 UTC. Genesis Season 1 (50M CNRX / 5% supply) continues in January 2027 with the Genesis Drop opened 1 Jan 2027 and weekly Friday point drops; no claim is live yet.',
    projectSlug: 'cancore',
    projectName: 'Cancore (CNRX)',
    tag: 'Snapshot Alert',
    date: '2026-12-30',
  },
  {
    id: 'upd-risex-withdrawals',
    title: 'RISEx Resumes Withdrawals With Temporary $600k Daily Platform Cap',
    summary:
      'Following a security incident, withdrawals reopened Dec 29, 2026. Season 1: Ignite continues distributing 200k RISE Points weekly.',
    projectSlug: 'risex',
    projectName: 'RISEx',
    tag: 'Status Update',
    date: '2026-12-29',
  },
  {
    id: 'upd-genlayer-claim',
    title: 'GenLayer (GEN) Season 1 Claim Open — Irreversible Early Claim Warning',
    summary:
      'Pre-registered wallets can claim on airdrop.genlayer.com, but claiming before full 4-month vesting permanently forfeits unvested GEN. Season 2 & Rally are open to new users.',
    projectSlug: 'genlayer',
    projectName: 'GenLayer (GEN)',
    tag: 'Status Update',
    date: '2026-12-30',
  },
  {
    id: 'upd-variational-arc',
    title: 'Variational (VAR) Registration Open Until Feb 27, 2027 (TGE Jan 20 on Arc)',
    summary:
      '32% Genesis Distribution (100% unlocked at TGE). Final weekly points distribution is Jan 15, 2027; reported first registration cutoff Jan 7, 2027.',
    projectSlug: 'variational',
    projectName: 'Variational (VAR)',
    tag: 'New Listing',
    date: '2026-12-30',
  },
];

export const DEFAULT_ADSENSE_SETTINGS: AdSenseSettings = {
  clientId: APP_CONFIG.adsenseClientId,
  placements: [
    {
      id: 'home-top-discreet',
      label: 'Homepage — Discreet Below-Hero Banner',
      enabled: true,
      slotId: '',
    },
    {
      id: 'home-between-sections',
      label: 'Homepage — Between Discovery Sections',
      enabled: true,
      slotId: '',
    },
    {
      id: 'home-after-cards',
      label: 'Homepage — After Project Grid',
      enabled: true,
      slotId: '',
    },
    {
      id: 'project-detail-bottom',
      label: 'Project Detail Page — Near Bottom',
      enabled: true,
      slotId: '',
    },
    {
      id: 'guide-inline',
      label: 'Educational Guides — Inline Placement',
      enabled: true,
      slotId: '',
    },
  ],
};
