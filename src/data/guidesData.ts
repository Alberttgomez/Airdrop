import { MAINSTREAM_GUIDES } from './mainstreamGuides';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideRelatedLink {
  label: string;
  href: string;
}

export type GuideGroup = 'Start Here' | 'Bitcoin & Markets' | 'Airdrops & Safety' | 'Glossary';

export interface EditorialGuide {
  slug: string;
  path: string;
  group?: GuideGroup;
  title: string;
  shortTitle: string;
  dek?: string;
  description: string;
  seoDescription?: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  editor: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCredit?: string;
  tags?: string[];
  isSafety?: boolean;
  keyPoints?: string[];
  relatedLinks?: GuideRelatedLink[];
  relatedProjectSlugs: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
}

const EDITOR_NAME = 'Albert Gomez';

const AIRDROP_AND_SAFETY_GUIDES: EditorialGuide[] = [
  {
    slug: 'how-airdrops-work',
    path: '/how-airdrops-work',
    group: 'Airdrops & Safety',
    title: 'How Crypto Airdrops Work: A Complete Beginner Guide',
    shortTitle: 'How Airdrops Work',
    dek: 'Airdrops distribute tokens to wallets that used, tested, or held something early. Here is how snapshots, eligibility rules, and confirmed versus speculative labels actually work.',
    description:
      'Airdrops distribute tokens to wallets that used, tested, or held something early. This guide explains the main types, how eligibility and snapshots work, and why most rumored airdrops should be treated as speculative until officially confirmed.',
    seoDescription:
      'Learn how crypto airdrops work: retroactive rewards, points programs, testnets, snapshots, Sybil filtering, and why unconfirmed airdrops should be treated as speculative.',
    readTime: '8 min read',
    publishedAt: '2026-12-30T14:00:00Z',
    updatedAt: '2026-12-31T22:25:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/how-airdrops-work.webp',
    imageAlt:
      'Digital token blocks descending toward a dark grid of blockchain wallet nodes illuminated with lime-green accents.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['airdrops', 'snapshots', 'points', 'testnets', 'Sybil filtering', 'beginners'],
    keyPoints: [
      'An airdrop is a token distribution, not free money falling from the sky; eligibility rules decide who receives anything.',
      'Common types: retroactive rewards for past use, task-based campaigns, testnet participation, and points programs that may or may not convert.',
      'Snapshots freeze eligibility at a moment in time; activity after the snapshot usually does not count.',
      'Until a project confirms a token and criteria through official channels, any airdrop is speculative, however confident social media sounds.',
      'Claiming should only ever happen through official links, and never requires sending funds or sharing a recovery phrase.',
    ],
    relatedLinks: [
      { label: 'Points vs Testnets vs Retroactive', href: '/guides/points-testnets-retroactive-airdrops' },
      { label: 'Spot Fake Airdrops & Drainers', href: '/guides/spot-fake-airdrops-and-drainers' },
      { label: 'Crypto Glossary', href: '/guides/crypto-glossary-essential-terms' },
      { label: 'Airdrops Directory', href: '/airdrops' },
    ],
    relatedProjectSlugs: ['variational', 'genlayer', 'orbinum', 'teneo-protocol'],
    sections: [
      {
        heading: '1. What Is a Cryptocurrency Airdrop?',
        paragraphs: [
          'A cryptocurrency airdrop is a distribution of tokens by a blockchain project or protocol to selected wallet addresses. Protocols typically use airdrops to decentralize governance, reward early testers who stress-tested software before launch, or attract liquidity and users to a new network.',
          'Crucially, an airdrop is never guaranteed income. Many projects run points programs or public testnets without ever confirming a token, while others change eligibility criteria right before launch.',
        ],
      },
      {
        heading: '2. The Main Campaign Types: Retroactive, Points, and Testnets',
        paragraphs: [
          'Understanding which type of campaign you are looking at prevents wasted time and unrealistic expectations:',
        ],
        bullets: [
          'Retroactive Airdrops: The project takes a historical snapshot of past on-chain users and rewards genuine activity after the fact. Rules are usually announced only after the snapshot closes.',
          'Points Programs: Users earn off-chain or on-chain points for trading, providing liquidity, or completing quests. Points are a tracking metric—they do not automatically equal tokens or cash unless the project officially confirms a conversion.',
          'Testnets: Pre-mainnet networks using valueless faucet tokens. Testnets are usually free to try, though rewards are often unconfirmed or subject to strict verification.',
        ],
      },
      {
        heading: '3. Snapshots, Eligibility, and Sybil Filtering',
        paragraphs: [
          'A snapshot is a specific block height or timestamp used to record which wallets met eligibility criteria. Once a snapshot passes, new activity does not count for that round (for example, Jumper Exchange closed its Round 1 snapshot on December 1, 2026).',
          'Most modern campaigns apply Sybil filtering to detect and disqualify automated farms, multi-wallet clusters, wash trading, and self-referrals. Consistent, organic usage on a single wallet generally fares better than artificial volume spikes.',
        ],
      },
      {
        heading: '4. Real Costs, Risks, and Record-Keeping Basics',
        paragraphs: [
          'Even when a token distribution is called "free," participating often carries real costs: network gas fees, bridge fees, DEX spreads, funding rates on perpetuals, smart contract risk, and opportunity cost. Never spend more in fees or risk more trading capital than you can comfortably afford to lose.',
          'From a tax and record-keeping perspective, receiving tokens in many jurisdictions is treated as taxable income at fair market value on the claim date, and selling them later may trigger capital gains or losses. Keep a simple spreadsheet of wallets used, claim dates, transaction hashes, and fees paid, and consult a local tax professional.',
        ],
      },
      {
        heading: '5. Common Beginner Mistakes & How to Evaluate a Campaign',
        paragraphs: [
          'Before joining any campaign, ask five practical questions: Is a token actually confirmed or only speculated? What are the direct costs and liquidation risks? Are there geographic or KYC restrictions? Are the links verified from official documentation? And can you test safely with a dedicated wallet?',
        ],
        bullets: [
          'Avoid clicking claim links from direct messages, paid search ads, or random X replies.',
          'Watch for irreversible claim rules (such as GenLayer’s one-time claim that forfeits unvested tokens if claimed early).',
          'Treat aggregator cost estimates as rough hints—always read official project terms before depositing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do points programs guarantee a token airdrop?',
        answer:
          'No. Unless a project officially announces a token allocation and conversion mechanism, points remain a non-token metric with no guaranteed monetary value.',
      },
      {
        question: 'Can I participate in crypto airdrops for free?',
        answer:
          'Yes—public testnets and some community or DePIN campaigns (like Orbinum testnet or Teneo Beacon) do not require depositing real funds, though they still require time and security discipline.',
      },
    ],
  },
  {
    slug: 'spot-fake-airdrops-and-drainers',
    path: '/guides/spot-fake-airdrops-and-drainers',
    group: 'Airdrops & Safety',
    title: 'How to Spot a Fake Airdrop or Wallet Drainer',
    shortTitle: 'Spot Fake Airdrops & Drainers',
    dek: 'Fake airdrop claims are one of the most effective ways to empty a wallet. Learn the warning signs, dangerous approvals, and the verification routine to run before signing.',
    description:
      'Fake airdrop claims are one of the most effective ways to empty a wallet. Learn the signs of a drainer site, the approvals that put funds at risk, and the verification routine to run before connecting or signing anything.',
    seoDescription:
      'How to spot fake crypto airdrops and wallet drainers: phishing domains, unlimited approvals, pre-signing checks, and what to do after a bad signature.',
    readTime: '6 min read',
    publishedAt: '2026-12-30T14:15:00Z',
    updatedAt: '2026-12-31T22:25:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/spot-fake-airdrops-and-drainers.webp',
    imageAlt:
      'A dark phishing warning shield intercepting a glowing suspicious wallet signature line on a dark charcoal background.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['security', 'phishing', 'wallet drainers', 'approvals', 'airdrops'],
    isSafety: true,
    keyPoints: [
      'A drainer steals through signatures and approvals you authorize yourself; the transaction looks routine and the loss is immediate.',
      'Urgency, surprise eligibility, and links from replies, DMs, or ads are classic bait. Official announcements come from official accounts and sites.',
      'No legitimate claim requires your recovery phrase, a payment to "unlock" tokens, or connecting to a site you cannot verify.',
      'Old token approvals can be abused later; review and revoke approvals you no longer need.',
      'When in doubt, verify on a separate device, check the domain character by character, and walk away. Missing an airdrop costs nothing; signing a drainer costs everything in the wallet.',
    ],
    relatedLinks: [
      { label: 'Wallet Safety Checklist', href: '/guides/wallet-safety-checklist' },
      { label: 'Interactive Airdrop Safety Simulator', href: '/safety-guide' },
      { label: 'Security News', href: '/news?category=Security' },
      { label: 'Crypto Glossary', href: '/guides/crypto-glossary-essential-terms' },
    ],
    relatedProjectSlugs: ['variational', 'cancore', 'polymarket'],
    sections: [
      {
        heading: '1. Why Airdrop Claims Are a Prime Target for Phishing',
        paragraphs: [
          'Attackers know that users expecting a token claim are primed to connect a wallet and approve transactions quickly. Fake claim sites frequently copy a real project’s branding pixel-for-pixel and promote lookalike domains through hijacked social accounts, spam replies, or search ads.',
        ],
      },
      {
        heading: '2. Six Reliable Red Flags of a Wallet Drainer',
        paragraphs: [
          'Stop immediately and close the tab if you encounter any of the following:',
        ],
        bullets: [
          'Requests for your 12-word or 24-word seed phrase, private key, or keystore file.',
          'Artificial countdown timers ("Claim within 15 minutes or forfeit your allocation").',
          'A claim portal for a project whose official channels confirm no token or claim is live yet (for example, fake POLY or VAR claim pages).',
          'A wallet transaction preview showing outgoing token transfers, unlimited Permit/Approve spending permissions, or SetAuthority changes when you expect to receive tokens.',
          'Requirements to deposit ETH, SOL, or USDC to "verify your wallet" or "unlock" a reward.',
          'Slightly misspelled domains (extra hyphens, swapped letters, or unfamiliar TLDs like .vip or .claim).',
        ],
      },
      {
        heading: '3. Verify Before You Connect',
        paragraphs: [
          'Always type the official domain manually or open it from verified project documentation. Cross-check token contract addresses against official docs—never rely solely on token tickers, because anyone can deploy an imitation token with the same symbol.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a website steal my funds just because I connected my wallet?',
        answer:
          'No. Connecting a wallet only shares your public address. Asset theft requires signing a malicious transaction, token approval, or off-chain permit—or exposing your seed phrase.',
      },
    ],
  },
  {
    slug: 'wallet-safety-checklist',
    path: '/guides/wallet-safety-checklist',
    group: 'Airdrops & Safety',
    title: 'Wallet Safety Checklist Before Connecting to a New Protocol',
    shortTitle: 'Wallet Safety Checklist',
    dek: 'Most crypto losses come from preventable mistakes, not broken blockchains. Use this practical checklist for wallets, backups, approvals, and daily habits.',
    description:
      'Most crypto losses come from preventable mistakes, not broken blockchains. A practical checklist for hot and hardware wallets, recovery-phrase backups, approvals, and the habits that keep funds yours.',
    seoDescription:
      'A practical crypto wallet safety checklist covering hardware vs hot wallets, offline seed phrase backups, pre-connection verification, and revoking approvals.',
    readTime: '5 min read',
    publishedAt: '2026-12-30T14:30:00Z',
    updatedAt: '2026-12-31T22:25:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/wallet-safety-checklist.webp',
    imageAlt:
      'A glowing lime-green security checklist overlaid next to a minimalist dark hardware wallet icon.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['wallet safety', 'checklist', 'hardware wallet', 'approvals', 'security'],
    isSafety: true,
    keyPoints: [
      'Savings belong in a hardware wallet with keys offline; hot wallets are for small, spending amounts.',
      'The recovery phrase is the master key: offline only, two copies in separate places, never photographed or typed into any website or app that asks for it.',
      'Verify receiving addresses on the hardware device screen, send a small test first, and test your backup restore before trusting it with serious money.',
      'Review and revoke old approvals, keep software updated through official channels, and bookmark the sites you actually use.',
      'Write recovery instructions a trusted person could follow, stored apart from the phrase itself.',
    ],
    relatedLinks: [
      { label: 'How to Buy and Store Bitcoin Safely', href: '/guides/how-to-buy-and-store-bitcoin-safely' },
      { label: 'Spot Fake Airdrops & Drainers', href: '/guides/spot-fake-airdrops-and-drainers' },
      { label: 'Security News', href: '/news?category=Security' },
      { label: 'Crypto Glossary', href: '/guides/crypto-glossary-essential-terms' },
    ],
    relatedProjectSlugs: ['vperp', 'flop-labs', 'orbinum'],
    sections: [
      {
        heading: '1. Separate Your Vault From Your Exploration Wallet',
        paragraphs: [
          'Never connect a hardware wallet or primary savings wallet to new testnets, points portals, or unverified dApps. Maintain a dedicated exploration/burner wallet holding only the small amount of gas or test capital needed for a specific campaign.',
        ],
      },
      {
        heading: '2. Pre-Connection Checklist',
        paragraphs: [
          'Run through these five checks before clicking "Connect Wallet" on any new site:',
        ],
        bullets: [
          'Confirm the exact HTTPS domain matches the project’s official documentation.',
          'Verify whether the campaign is still open—never connect to a closed or ended snapshot expecting a reward.',
          'Check geographic restrictions and terms of service before depositing funds (avoid relying on VPNs where prohibited).',
          'Read every wallet prompt carefully: distinguish read-only connections from human-readable login signatures and on-chain transactions.',
          'After testing a protocol, periodically review and revoke unused ERC-20 or SPL token approvals.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I use a separate wallet for free testnets?',
        answer:
          'Yes. Using a dedicated testnet wallet with zero real mainnet funds eliminates accidental loss if a testnet frontend is compromised.',
      },
    ],
  },
  {
    slug: 'points-testnets-retroactive-airdrops',
    path: '/guides/points-testnets-retroactive-airdrops',
    group: 'Airdrops & Safety',
    title: 'Points, Testnets, and Retroactive Airdrops: What Actually Matters',
    shortTitle: 'Points vs. Testnets vs. Retroactive',
    dek: 'Three different bets on a future token, with different costs and different odds. Here is how to tell them apart honestly.',
    description:
      'Points, testnets, and retroactive rewards are three different bets on a future token, with different costs and different odds. This guide compares them honestly so you can judge where your time is actually going.',
    seoDescription:
      'Compare points programs, crypto testnets, and retroactive airdrops honestly—costs, reward certainty, Sybil risks, and how Dropty labels unconfirmed campaigns.',
    readTime: '6 min read',
    publishedAt: '2026-12-30T14:45:00Z',
    updatedAt: '2026-12-31T22:25:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/points-vs-testnets-vs-retroactive-airdrops.webp',
    imageAlt:
      'Three glowing geometric pathways representing points programs, testnets, and retroactive snapshots converging on a dark grid.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['points', 'testnets', 'retroactive', 'airdrops', 'research'],
    keyPoints: [
      'Retroactive airdrops reward past genuine use, decided by a snapshot you usually learn about afterwards.',
      'Points are an off-chain score with no guaranteed conversion to tokens or value; the rules can change at any time.',
      'Testnet activity costs time rather than money, but testnet coins are worthless and many testnets never lead to a token.',
      'None of the three is income. Treat time and fees spent as the price of a lottery ticket you chose to buy, and keep records for tax purposes where required.',
      'Projects that promise specific future value for points or tasks are making a claim Dropty treats as unverified until officially confirmed.',
    ],
    relatedLinks: [
      { label: 'How Airdrops Work', href: '/how-airdrops-work' },
      { label: 'Airdrops Directory', href: '/airdrops' },
      { label: 'DeFi News', href: '/news?category=DeFi' },
      { label: 'Crypto Glossary', href: '/guides/crypto-glossary-essential-terms' },
    ],
    relatedProjectSlugs: ['metric', 'pacifica', 'decibel', 'dfusion-ai'],
    sections: [
      {
        heading: '1. Why Labels Matter More Than Hype',
        paragraphs: [
          'Many trackers lump unconfirmed points programs, free testnets, and confirmed token allocations under the same "airdrop" headline. In reality, they carry completely different risk profiles.',
        ],
      },
      {
        heading: '2. Comparing the Three Models',
        paragraphs: [
          'Evaluate each opportunity by its confirmation level and real capital exposure:',
        ],
        bullets: [
          'Points Programs (e.g., Metric, Pacifica, Decibel): Easy to track weekly progress, but formulas are often opaque and conversion to tokens is rarely guaranteed in advance. Beware of overpaying in trading fees or funding.',
          'Testnets (e.g., Orbinum, VPERP, dFusion AI): Low or zero financial cost, ideal for learning new ecosystems, but high competition and frequent rule changes or unconfirmed rewards.',
          'Retroactive Campaigns (e.g., Jumper Round 1, Polymarket speculation): Often reward deep, genuine early usage, yet carry maximum uncertainty because rules are unknown until after the snapshot.',
        ],
      },
      {
        heading: '3. Practical Filtering Rule',
        paragraphs: [
          'Only risk real capital on protocols you would still feel comfortable using if no token ever launched. For speculative points and testnets, prioritize low-cost, verifiable official products with clear documentation.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does Dropty label some active campaigns as "Points Only"?',
        answer:
          'Because the project has officially confirmed a points program, but has not officially confirmed a token launch or points-to-token conversion rate.',
      },
    ],
  },
  {
    slug: 'how-snapshots-and-eligibility-work',
    path: '/guides/how-snapshots-and-eligibility-work',
    group: 'Airdrops & Safety',
    title: 'How Snapshots and Airdrop Eligibility Usually Work',
    shortTitle: 'Snapshots & Eligibility Explained',
    dek: 'A snapshot freezes eligibility at a specific block or timestamp. Here is why wallets get excluded and how vesting and claim rules work.',
    description:
      'Learn what blockchain snapshots are, why some wallets are excluded, how vesting and one-time claims work, and how to check eligibility safely.',
    seoDescription:
      'How crypto airdrop snapshots, eligibility thresholds, vesting lockups, and one-time claim mechanics work—plus how to check eligibility safely.',
    readTime: '6 min read',
    publishedAt: '2026-12-30T15:00:00Z',
    updatedAt: '2026-12-31T22:25:00Z',
    editor: EDITOR_NAME,
    tags: ['snapshots', 'eligibility', 'vesting', 'airdrops'],
    keyPoints: [
      'A snapshot freezes wallet eligibility at a specific block height or UTC timestamp—later activity usually does not count for that round.',
      'Common criteria include minimum points or loyalty thresholds, consistent organic usage, and jurisdiction compliance.',
      'Many distributions vest over months or impose irreversible one-time claim rules; always read official terms before signing.',
      'Never connect to an unofficial claim checker or share a recovery phrase to check snapshot eligibility.',
    ],
    relatedLinks: [
      { label: 'How Airdrops Work', href: '/how-airdrops-work' },
      { label: 'Spot Fake Airdrops & Drainers', href: '/guides/spot-fake-airdrops-and-drainers' },
      { label: 'Airdrops Directory', href: '/airdrops' },
      { label: 'Crypto Glossary', href: '/guides/crypto-glossary-essential-terms' },
    ],
    relatedProjectSlugs: ['jumper-exchange', 'genlayer', 'variational', 'cancore'],
    sections: [
      {
        heading: '1. What Happens During a Snapshot?',
        paragraphs: [
          'A snapshot captures the state of a blockchain or off-chain points ledger at a predetermined block height or UTC timestamp. Projects use snapshots to freeze eligibility before announcing allocations so automated bots cannot game the rules retroactively.',
        ],
      },
      {
        heading: '2. Common Eligibility Criteria',
        paragraphs: [
          'While every protocol designs its own criteria, distributions commonly evaluate:',
        ],
        bullets: [
          'Minimum points, loyalty level, or activity thresholds (for instance, Jumper’s Level 17 Loyalty Pass cutoff or Orbinum’s 150-credit threshold).',
          'Consistency over time rather than single-day wash volume.',
          'Jurisdiction and sanctions compliance (many derivatives protocols exclude US, UK, or sanctioned regions).',
          'Registration or terms acceptance inside the official app prior to a deadline (such as Variational’s registration window in Omni).',
        ],
      },
      {
        heading: '3. Vesting, Lockups, and Claim Mechanics',
        paragraphs: [
          'Not all allocations unlock 100% on day one. Some campaigns vest tokens linearly over several months or offer choice mechanics (like Jumper’s Red Pill vs. Blue Pill). Always read the official claim rules before signing—certain portals allow only a single irreversible claim.',
        ],
      },
    ],
    faqs: [
      {
        question: 'If a snapshot has already closed, can I still qualify for that round?',
        answer:
          'No. Once a snapshot closes, new activity cannot qualify for that finished round. Check whether the project has announced a separate Season 2 before spending time or gas.',
      },
    ],
  },
];

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  ...MAINSTREAM_GUIDES,
  ...AIRDROP_AND_SAFETY_GUIDES,
];

export function getGuideByPath(path: string): EditorialGuide | undefined {
  return EDITORIAL_GUIDES.find((g) => g.path === path);
}
