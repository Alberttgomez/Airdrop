export type CampaignStatus =
  | 'ACTIVE'
  | 'UPCOMING'
  | 'ENDED'
  | 'CONFIRMED'
  | 'UNCONFIRMED'
  | 'POTENTIAL'
  | 'UNDER REVIEW';

export type AirdropCategory =
  | 'Active Airdrops'
  | 'Upcoming Airdrops'
  | 'Confirmed Airdrops'
  | 'Potential Airdrops'
  | 'Testnets'
  | 'Points Programs'
  | 'Retroactive Opportunities'
  | 'DeFi Campaigns'
  | 'NFT Rewards'
  | 'Layer 1 & Layer 2';

export type RewardConfirmationStatus =
  | 'Confirmed'
  | 'Unconfirmed'
  | 'Points Only'
  | 'No Reward Announced'
  | 'Speculative';

export type OpenToNewUsers = 'Yes' | 'Mixed' | 'No';

export type CostType = 'Free' | 'Gas / Bridge' | 'Deposit & Trading' | 'Hardware / Node';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface ParticipationStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface OfficialLinks {
  website: string;
  participationUrl?: string;
  blog?: string;
  twitter?: string;
  discord?: string;
  telegram?: string;
  docs?: string;
  explorer?: string;
}

export interface AirdropProject {
  id: string;
  slug: string;
  name: string;
  logoUrl: string;
  shortDescription: string;
  fullDescription: string;
  blockchain: string;
  category: AirdropCategory;
  tags?: string[];
  status: CampaignStatus;
  rewardConfirmation: RewardConfirmationStatus;
  tokenSymbol: string;
  rewardInfo: string;
  vestingInfo?: string;
  snapshotInfo?: string;
  tgeInfo?: string;
  kycRequirement?: string;
  geoRestrictions?: string;
  openToNewUsers?: OpenToNewUsers;
  costType?: CostType;
  requirements: string[];
  possibleCosts: string;
  riskWarnings: string[];
  contradictions?: string;
  unconfirmedInfo?: string;
  discoverySource?: string;
  officialSources?: string[];
  riskLevel?: RiskLevel;
  startDate: string;
  endDate: string;
  publishedAt: string;
  lastUpdated: string;
  lastVerified: string;
  popularityScore: number;
  featured: boolean;
  sponsored: boolean;
  archived: boolean;
  isSampleData: boolean;
  steps: ParticipationStep[];
  officialLinks: OfficialLinks;
}

export interface PlatformUpdate {
  id: string;
  title: string;
  summary: string;
  projectSlug?: string;
  projectName?: string;
  tag: 'New Listing' | 'Requirement Change' | 'Snapshot Alert' | 'Status Update';
  date: string;
}

export interface AdPlacementConfig {
  id:
    | 'home-top-discreet'
    | 'home-between-sections'
    | 'home-after-cards'
    | 'project-detail-bottom'
    | 'guide-inline';
  label: string;
  enabled: boolean;
  slotId: string;
}

export interface AdSenseSettings {
  clientId: string;
  placements: AdPlacementConfig[];
}

export type SortOption =
  | 'most-recent'
  | 'most-popular'
  | 'ending-soon'
  | 'recently-updated';

/* --- Crypto News & Media --- */
export type NewsCategory =
  | 'Bitcoin'
  | 'Ethereum'
  | 'Solana'
  | 'Altcoins'
  | 'DeFi'
  | 'NFTs'
  | 'Web3'
  | 'Regulation'
  | 'Exchanges'
  | 'Market Analysis'
  | 'Blockchain Technology'
  | 'Security'
  | 'Funding and Investments'
  | 'Industry News';

export interface NewsSource {
  label: string;
  url: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  alternativeHeadline?: string;
  seoTitle: string;
  metaDescription: string;
  summary: string;
  body: string[];
  category: NewsCategory;
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  featured: boolean;
  status: 'published' | 'draft';
  subcategory?: string;
  dek?: string;
  keyPoints?: string[];
  whyItMatters?: string;
  closing?: string;
  readingTime?: string;
  editorialNote?: string;
  confidence?: 'High' | 'Medium-High' | 'Medium' | 'Developing';
  featuredImageUrl: string;
  featuredImageAlt: string;
  imageCredit?: string;
  sources: NewsSource[];
  relatedSlugs?: string[];
  relatedGuides?: { label: string; href: string }[];
}

/* --- Market Intelligence --- */
export interface MarketAsset {
  id: string;
  symbol: string;
  name: string;
  image: string;
  currentPrice: number;
  marketCap: number;
  marketCapRank: number;
  totalVolume: number;
  priceChangePercentage24h: number | null;
  high24h: number | null;
  low24h: number | null;
  circulatingSupply: number | null;
  sparkline7d: number[];
}

export interface MarketOverviewData {
  currency: 'USD';
  provider: string;
  attributionUrl: string;
  lastUpdated: string;
  cached: boolean;
  cacheTtlSeconds?: number;
  globalMarketCapUsd?: number;
  btcDominancePct?: number;
  totalVolume24hUsd?: number;
  assets: MarketAsset[];
}

/* --- Newsletter System --- */
export type NewsletterFormat = 'Dropty Daily' | 'Dropty Weekly';

export interface NewsletterSection {
  heading: string;
  content: string;
  links?: { label: string; url: string }[];
}

export interface NewsletterEdition {
  id: string;
  slug: string;
  format: NewsletterFormat;
  title: string;
  summary: string;
  publishedAt: string;
  scheduledFor?: string;
  status: 'published' | 'draft' | 'scheduled';
  author: string;
  sections: NewsletterSection[];
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  format: NewsletterFormat | 'Both';
  subscribedAt: string;
  status: 'active' | 'unsubscribed';
  unsubscribedAt?: string;
}

/* --- Unified AI Editorial System --- */
export type EditorialContentType =
  | 'Breaking News'
  | 'General Crypto News'
  | 'Market Update'
  | 'Project Announcement'
  | 'Ecosystem Update'
  | 'Funding Announcement'
  | 'Security Alert'
  | 'Research Article'
  | 'Airdrop Opportunity'
  | 'Testnet'
  | 'Points Campaign'
  | 'Newsletter Content';

export type EditorialReviewStatus =
  | 'NEEDS RESEARCH'
  | 'NEEDS INFORMATION'
  | 'READY FOR REVIEW'
  | 'REJECTED'
  | 'PUBLISHED';
