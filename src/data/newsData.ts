import type { NewsArticle, NewsCategory } from '../types';
import { ETHEREUM_NEWS_ARTICLES } from './ethereumNews';
import { DEFI_NEWS_ARTICLES } from './defiNews';
import { SECURITY_NEWS_ARTICLES } from './securityNews';
import { BLOCKCHAIN_TECH_NEWS_ARTICLES } from './blockchainTechNews';
import { FUNDING_NEWS_ARTICLES } from './fundingNews';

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
  ...ETHEREUM_NEWS_ARTICLES,
  ...DEFI_NEWS_ARTICLES,
  ...SECURITY_NEWS_ARTICLES,
  ...BLOCKCHAIN_TECH_NEWS_ARTICLES,
  ...FUNDING_NEWS_ARTICLES,
  {
    id: 'news-btc-treasuries-concentration-2026',
    slug: 'public-companies-1-28-million-bitcoin-strategy-concentration',
    headline: 'Public Companies Now Hold About 1.28 Million Bitcoin — and One Company Holds Two-Thirds of It',
    seoTitle: 'Public Companies Hold ~1.28M Bitcoin; Strategy Accounts for Two-Thirds',
    metaDescription:
      'Public companies hold about 1.28M BTC, roughly 6.1% of total supply, with Strategy holding two-thirds. What corporate accumulation through a down year means.',
    dek: 'Corporate treasuries kept buying through Bitcoin’s worst year since 2022. The concentration behind the headline is the part worth understanding.',
    summary:
      'Tracked public companies held roughly 1.28 million BTC at year-end, about 6.1% of all bitcoin that will ever exist. Strategy alone accounts for about two-thirds of the corporate total.',
    keyPoints: [
      'Tracked public companies held approximately 1.28 million BTC (about 6.1% of the 21 million max supply) at the end of 2026.',
      'Strategy held 855,000 BTC at year-end—about two-thirds of the corporate total—with an average acquisition cost near $75,340 per coin.',
      'Operating miners such as MARA Holdings reduced reserves by roughly 62% during 2026 to fund debt reduction and AI infrastructure.',
    ],
    body: [
      'Public companies ended 2026 holding approximately 1.28 million bitcoin, according to year-end tracker data — about 6.1% of the 21 million BTC that will ever exist. DataWallet’s tracker, updated December 31, put the total at 1,283,317 BTC across tracked firms; other compilations using slightly different universes and dates land in the same range. Either way, the direction through a brutal year is clear: corporate balance sheets accumulated while price fell more than 40%.',
      'One company dominates the picture. Strategy, the former MicroStrategy, held 855,000 BTC at year-end — about 4.07% of all bitcoin that will ever exist and roughly two-thirds of the entire public-company total. It grew its position from 672,500 BTC at the end of 2025, adding about 182,500 BTC during 2026, including a 1,500 BTC purchase announced December 21. Its total acquisition cost stands near $64.42 billion, an average of about $75,340 per coin, leaving a large unrealized loss at year-end prices near $51,000. Strategy is less a company that holds bitcoin than a leveraged expression of it, and its stock behaves accordingly.',
      'Below Strategy, a second tier formed during 2026. Strive reached roughly 44,300 BTC after acquiring Semler Scientific and issuing stock through the year. Tether-backed Twenty One Capital held 44,035 BTC. Japan’s Metaplanet held 44,000 BTC, including a new U.S.-listed vehicle, Superplanet. The Bitcoin Standard Treasury Company, led by Adam Back, held about 30,021 BTC. Together, the top three holders account for roughly 73.5% of all corporate bitcoin, per tracker data — concentration that cuts both ways for market structure.',
      'The other side of the ledger is miners. MARA Holdings entered 2026 with 53,822 BTC and ended near 20,415 BTC, a decline of about 62%, as mining companies sold reserves to fund AI infrastructure and reduce debt under margin pressure. Corporate adoption in 2026 was therefore not a single trade: dedicated treasury firms bought aggressively, operating miners sold, and long-standing holders such as Tesla (11,509 BTC) and Coinbase (about 17,954 BTC) largely sat still.',
      'For mainstream readers, two conclusions are safe. First, bitcoin on public balance sheets is now a structural feature of the market, not a novelty: at roughly 6% of eventual supply, corporate holders are a constituency every future cycle will price around. Second, concentration is a risk factor, not a footnote. When one firm holds two-thirds of the corporate total at an average cost well above the market price, its financing conditions become a market variable. That is not a prediction of forced selling — Strategy continued buying in December — but it is a dependency readers should see clearly.',
      'Trackers also disagree at the margin, and holdings change with every filing. Treat any single total as an estimate anchored to a date, and prefer company disclosures for individual positions.',
    ],
    whyItMatters:
      'ETF flows showed institutions selling in 2026; treasury data shows a different set of institutions buying. Both are true, and together they describe a market rotating from fund allocators toward corporate balance sheets — with concentration risk that deserves the same scrutiny as the accumulation headline.',
    closing:
      'Dropty will update corporate holdings as Q4 disclosures land in early 2027. The figure to watch is not only the total, but whether accumulation broadens beyond the top three holders or concentrates further.',
    category: 'Bitcoin',
    subcategory: 'Adoption / Institutions',
    tags: ['Bitcoin treasury', 'Strategy', 'corporate adoption', 'Metaplanet', 'Strive', 'Twenty One Capital', 'balance sheet'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T23:00:00Z',
    featured: false,
    status: 'published',
    confidence: 'Medium-High',
    editorialNote:
      'Holdings are compiled by third-party trackers from company disclosures; totals vary slightly by tracker and update date, so figures are given as approximations with sources.',
    featuredImageUrl: '/news/btc-treasuries.svg',
    featuredImageAlt: 'Corporate office towers representing public companies holding bitcoin on their balance sheets.',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'DataWallet Bitcoin treasury tracker (Dec 31, 2026)', url: 'https://www.datawallet.com/treasury/bitcoin' },
      { label: 'Bitkub review of corporate holders in 2026', url: 'https://www.bitkub.com/en/blog/corporate-bitcoin-holders-in-2026-who-bought-and-sold-X5waQgb0WqaUBJGisrejZH' },
      { label: 'DefiLlama digital asset treasuries', url: 'https://defillama.com/digital-asset-treasuries' },
    ],
  },
  {
    id: 'news-btc-coinbase-exploit-2026',
    slug: 'coinbase-christmas-day-exploit-87-5-million-customer-funds',
    headline: 'Coinbase Lost $87.5 Million of Its Own Money on Christmas Day. Customer Funds Were Not Touched, It Says',
    seoTitle: 'Coinbase Confirms $87.5M Christmas Day Exploit; Says Customer Funds Safe',
    metaDescription:
      'Coinbase confirmed an $87.5M Christmas Day exploit of its Solana deposit system. What happened, what the company says about customer funds, and the custody lesson.',
    dek: 'The year’s final major exchange incident is a case study in the difference between an exchange losing its own money and customers losing theirs.',
    summary:
      'Attackers exploited a flaw in how Coinbase processes Solana deposits to steal an estimated $87.5 million in corporate funds. Coinbase says no customer assets were impacted and customer holdings remain backed 1:1.',
    keyPoints: [
      'Coinbase confirmed attackers stole an estimated $87.5 million in corporate funds on December 25 by exploiting Solana deposit address ownership checks.',
      'Between 07:45 and 08:19 UTC, 298 fraudulent deposits were attempted; monitoring flagged the issue in 8 minutes and blocked $16.2M.',
      'Coinbase states no customer funds were impacted and customer assets remain backed 1:1, though the account is the company’s own post-mortem.',
    ],
    body: [
      'Coinbase has confirmed that attackers stole an estimated $87.5 million in corporate funds on Christmas Day by exploiting a bug in how the exchange processes Solana deposits. In a post-mortem published December 29, the company said the loss equals about 1% of the $8.6 billion in cash and cash equivalents it reported as of September 30, 2026. Crucially for customers, Coinbase stated: "No customer funds were impacted; customer assets are held 1:1. There was no unauthorized access to Coinbase systems."',
      'The mechanics were subtle. The attackers created empty Solana token accounts with a Coinbase deposit address as owner while retaining the right to close the account, then closed and reopened the same address under their own control within a single transaction before sending tokens to it. Coinbase’s software matched balances by account address without verifying that ownership had changed during the transaction, so it credited deposits the exchange had never actually received. The tokens moved on-chain were real; the credit was the fiction.',
      'Scale and response are documented in the company’s account. Between 07:45 and 08:19 UTC on December 25, the attacker attempted 298 fraudulent deposits across 54 accounts. Balance monitoring flagged the discrepancy within eight minutes, engineers halted fraudulent credits within 34 minutes, blocked $16.2 million in fake deposits and reversed about $11 million before withdrawal. After Solana processing restarted with a patch, the fix rejected another 162 fake deposits. Coinbase added an automatic safeguard to pause Solana processing on discrepancies, shared technical details with Crypto-ISAC and other exchanges, and reported the incident to authorities.',
      'The preparation was long. Coinbase’s investigation found the technique had been tested on the live Solana network since at least May 2025, with the earliest tests involving Coinbase itself in June 2026. That timeline is the uncomfortable part of the story: a deposit-verification edge case sat discoverable for months, and the eventual exploit was rehearsed in public view.',
      'For Bitcoin holders, the incident is relevant even though the flaw was in Solana deposit handling. Coinbase is one of the largest custodians in the U.S. market, a spot Bitcoin ETF partner, and — since November 2026 — holder of a national trust charter for custody activities. The question mainstream readers ask after any exchange incident is whether customer coins are segregated and fully backed. In this case, by the company’s account, they were, and the loss fell on shareholders rather than customers. That distinction is exactly what post-incident transparency is supposed to establish, and readers should still note that the account is Coinbase’s own, pending any regulator or auditor findings.',
      'The broader lesson is about verification, not about one chain. Deposit systems that credit balances before confirming control are a known failure class across exchanges. Users cannot audit that code. What they can do is prefer platforms that publish post-mortems, keep only trading balances on exchanges, and hold long-term bitcoin in self-custody or regulated custody arrangements they understand.',
    ],
    whyItMatters:
      'Trust is the product mainstream crypto sells. An $87.5 million loss absorbed by the company, disclosed with a timeline and a fix, is a different event from a customer-fund breach — and conflating the two helps no one. Dropty reports both the loss and the attribution, so readers can judge the disclosure for themselves.',
    closing:
      'Coinbase says it is working with law enforcement to trace and recover the funds; no recovery figure had been published as of December 31. Dropty will update this article if regulators, auditors or the company publish findings that change the picture.',
    category: 'Bitcoin',
    subcategory: 'Security',
    tags: ['Coinbase', 'security', 'exploit', 'custody', 'exchange safety', 'Solana deposits'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T21:30:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'High confidence that Coinbase made these statements in its post-mortem; the underlying claims are the company’s account and attributed accordingly.',
    featuredImageUrl: '/news/btc-coinbase.svg',
    featuredImageAlt: 'A smartphone displaying a cryptocurrency exchange app.',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'BleepingComputer on Coinbase post-mortem statements', url: 'https://www.bleepingcomputer.com/news/security/coinbase-says-december-crypto-theft-didnt-affect-customers/' },
      { label: 'Cointelegraph via TradingView on confirmed loss & timeline', url: 'https://www.tradingview.com/news/cointelegraph:7b0614c35094b:0-coinbase-confirms-87-5m-loss-from-christmas-day-exploit/' },
    ],
  },
  {
    id: 'news-btc-fed-minutes-2027',
    slug: 'fed-minutes-rate-hikes-2027-bitcoin-macro-outlook',
    headline: 'Fed Minutes Point to More Rate Hikes in 2027. Bitcoin Rallied Anyway',
    seoTitle: 'Fed Minutes Point to More Rate Hikes in 2027 While Bitcoin Rebounds',
    metaDescription:
      'Fed minutes released Dec 30, 2026 point to two or three more hikes in 2027. Why Bitcoin rallied anyway, and what the Jan 26–27 meeting means for BTC.',
    dek: 'The central bank promised more tightening. Bitcoin’s final-day rally was not a macro story — and that distinction matters for January.',
    summary:
      'Minutes from the Federal Reserve’s December meeting show almost all officials expected further rate increases in 2027. Bitcoin climbed above $51,000 regardless — driven more by protocol news and short liquidations than by macro relief.',
    keyPoints: [
      'December 8–9 FOMC minutes released Dec 30 show almost all officials expected further federal funds rate increases in 2027, with a 4.6% year-end median.',
      'The 10-year U.S. Treasury yield stood at 5.06% on Dec 30, raising the opportunity cost of holding non-yielding assets like Bitcoin.',
      'Bitcoin’s Dec 31 move above $51,500 coincided with Waystone quantum-signature news and ~$350M in short liquidations rather than macro easing.',
    ],
    body: [
      'The Federal Reserve closed 2026 in no mood to ease. Minutes from its December 8–9 meeting, released on December 30, record that "almost all participants judged that further increases in the target range for the federal funds rate would likely be appropriate" under their baseline outlooks. The December decision itself — a 25-basis-point hike to 4.00%–4.25%, the second increase of 2026 — passed unanimously, and two participants had considered a larger 50-basis-point move. A couple judged that increases larger than 25 basis points could become appropriate if inflation fails to show convincing progress toward the 2% target.',
      'The projections behind the minutes are unusually one-sided. Nine of 18 officials anticipated two quarter-point hikes in 2027 and eight projected three; only one expected lower rates by the end of next year. The median projection puts the federal funds rate at 4.6% at the end of 2027, up from 4.1% in September. Futures markets took the hint: CME FedWatch pricing cited on December 30 put roughly 85% probability on another hike at the January 26–27, 2027 meeting, which would lift the target range to 4.25%–4.50%, with December PCE inflation data arriving the day after the decision.',
      'For Bitcoin, the channel is straightforward. BTC pays no interest. When cash and government bonds yield more — the 10-year Treasury stood at 5.06% on December 30, on track to end the year above 5% for the first time since 2001 — the opportunity cost of holding a non-yielding, volatile asset rises, and borrowing-funded risk appetite falls. That backdrop helps explain why Bitcoin fell more than 40% during 2026 despite regulatory progress and continued corporate accumulation.',
      'Which makes the final day’s price action worth reading carefully. Bitcoin was little changed near $48,300 when the minutes landed, then climbed above $51,500 by December 31. The move coincided with the Waystone quantum-signature compromise and roughly $350 million of short liquidations in thin year-end trading — a positioning squeeze on protocol news, not evidence that macro pressure has lifted. Confusing the two would leave readers unprepared for January, when the calendar belongs to the Fed again.',
      'Analysts disagree on how much tightening is already priced in, and Dropty does not publish price targets. The verifiable facts are narrower: the Fed’s own baseline is more hikes, markets largely believe it, and Bitcoin’s 2026 decline happened under exactly those conditions. Whether BTC can hold above $50,000 into the January meeting is a question the data will answer; the minutes guarantee it will be asked under a hawkish sky.',
    ],
    whyItMatters:
      'Mainstream Bitcoin holders increasingly own BTC alongside stocks, bonds and cash. The Fed’s path sets the discount rate for all of them. Understanding that 2027 begins with expected hikes — not cuts — is essential context for every Bitcoin headline Dropty publishes in January.',
    closing:
      'The next macro checkpoint is January 26–27, 2027: the Fed decision, followed by December PCE inflation on January 28. Dropty’s market briefings will track rate expectations and ETF flows together, because in 2026 they told the same story.',
    category: 'Bitcoin',
    subcategory: 'Markets / Macro',
    tags: ['Federal Reserve', 'interest rates', 'FOMC', 'macro', 'Bitcoin price', 'CME FedWatch', 'inflation'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T20:00:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'High confidence for the minutes’ content and rate path; Medium for market-implied probabilities, which change daily.',
    featuredImageUrl: '/news/btc-fed.svg',
    featuredImageAlt: 'The Federal Reserve headquarters in Washington, D.C.',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'Cointelegraph via TradingView on FOMC minutes & projections', url: 'https://www.tradingview.com/news/cointelegraph:811aa0d9d094b:0-fed-officials-float-larger-rate-hikes-as-inflation-progress-stalls/' },
      { label: 'CoinMarketCap Academy summary of minutes & market reaction', url: 'https://coinmarketcap.com/academy/article/fed-minutes-more-rate-hikes-bitcoin-december-2026' },
    ],
  },
  {
    id: 'news-btc-washington-regulation-2026',
    slug: 'washington-crypto-rulebook-2026-clarity-act-sec-cftc-2027',
    headline: 'Washington Wrote Crypto’s Rulebook Without Congress in 2026. 2027 Tests Whether It Lasts',
    seoTitle: 'CLARITY Act Expires Jan 3 as SEC and CFTC Shape 2027 Crypto Rules',
    metaDescription:
      'The CLARITY Act expires Jan 3, 2027, while SEC, CFTC and banking rules advance. What 2026 regulation means for Bitcoin holders and what to watch in 2027.',
    dek: 'Bitcoin got clearer rules in 2026 — just not from the institution that was supposed to write them.',
    summary:
      'Congress failed to pass market-structure legislation in 2026, so the SEC, CFTC and banking regulators wrote the rules themselves. With the CLARITY Act expiring on January 3, durability is now the central question.',
    keyPoints: [
      'The CLARITY Act failed a 49–50 Senate procedural vote in September 2026 and expires when the 119th Congress ends on January 3, 2027.',
      'A joint SEC–CFTC interpretation on March 17, 2026 classified Bitcoin among 18 digital commodities outside the securities bucket.',
      'The GENIUS Act stablecoin law takes effect January 18, 2027, while SEC broker-dealer custody proposals remain open for comment into early 2027.',
    ],
    body: [
      'The most important U.S. crypto legislation of the cycle dies this weekend. The Digital Asset Market Clarity Act — the CLARITY Act — passed the House 294–134 in July 2025 and cleared Senate committees in early 2026, but a procedural vote on September 15, 2026 failed 49–50, eleven votes short of the 60 needed to open debate. With no further action scheduled, the bill expires when the 119th Congress ends on January 3, 2027. Democrats, who won both chambers in the November midterms, take control the same day.',
      'That failure did not leave a vacuum. It left the agencies. On March 17, 2026, the SEC and CFTC issued a joint interpretation dividing digital assets into five categories — digital commodities, collectibles, tools, stablecoins and digital securities — and named Bitcoin among 18 digital commodities. For BTC holders, that classification is the single most consequential regulatory fact of the year: the two market regulators jointly placed Bitcoin outside the securities bucket, and clarified that mining and protocol staking generally do not constitute securities offerings.',
      'Custody, the practical bottleneck for institutions, moved through rulemaking rather than statute. The SEC proposed custody standards for investment advisers and funds on October 1, then a separate proposal on December 8 that would let registered broker-dealers hold conventional securities, tokenized securities and non-security crypto assets — including Bitcoin — within a single regulated firm. SEC Chair Paul Atkins framed the approach at a December policy summit: "The marketplace, not the Commission, should determine which technologies and business models prevail." Both proposals still require final action, and the December proposal carries a public comment period into early 2027.',
      'The CFTC moved on its own track, opening an advance notice in October for a federal registration pathway for exchanges offering leveraged or margined retail crypto trading. Ordinary unleveraged spot markets, however, remain largely under state oversight — the precise gap the CLARITY Act was meant to close. Meanwhile, the one major crypto law Congress did pass, the GENIUS Act on stablecoins, reaches its effective date on January 18, 2027, with the OCC’s final implementing rule already issued in October and other agencies completing theirs.',
      'Banking integration advanced in parallel: national trust charters for crypto custody firms, final approvals for Circle and Coinbase during 2026, and a limited-purpose Federal Reserve master account precedent set by Kraken in March. Tax reporting became real as well, with Form 1099-DA applying to 2025 transactions through covered brokers and cost-basis reporting beginning for assets acquired in 2026.',
      'The honest caveat is durability. Interpretations, exemptions and agency rules can be rewritten by the next administration in a way statutes cannot. A future SEC could revisit the taxonomy; a future Congress could revive market-structure legislation in a different form — members of both parties said in December that a new version of Clarity could come together in 2027, though without a named sponsor, committee or draft. Bitcoin enters 2027 with more regulatory clarity than it has ever had in the United States, and less legal permanence than its supporters wanted.',
    ],
    whyItMatters:
      'For mainstream readers, regulation is not abstract: it determines whether their broker can custody Bitcoin alongside stocks, whether their exchange answers to a federal regulator, and how their taxes get reported. 2026 delivered practical progress on all three, built on administrative ground that 2027 politics will test.',
    closing:
      'Three dates open the year: January 3, when the CLARITY Act expires and control of Congress flips; January 18, when the GENIUS Act takes effect; and the comment deadlines on the SEC custody proposals. Dropty will cover each as it lands, with primary documents linked.',
    category: 'Bitcoin',
    subcategory: 'Regulation',
    tags: ['regulation', 'CLARITY Act', 'SEC', 'CFTC', 'GENIUS Act', 'custody', 'Congress', 'Bitcoin'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T18:30:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'High confidence for the legislative timeline and agency actions as reported; Medium for durability analysis.',
    featuredImageUrl: '/news/btc-regulation.svg',
    featuredImageAlt: 'The U.S. Capitol building in Washington, D.C.',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'Bitcoin.com News — 10 Biggest US Crypto Regulatory Advances of 2026', url: 'https://news.bitcoin.com/regulation-and-legal/10-biggest-us-crypto-regulatory-advances-2026/' },
      { label: 'BTC Cast on SEC/CFTC proposals & spot-market gap', url: 'https://btccast.com/2026/12/11/u-s-regulators-pursue-bitcoin-custody-and-leveraged-trading-rules-but-spot-market-gap-remains/' },
    ],
  },
  {
    id: 'news-btc-mining-difficulty-2026',
    slug: 'bitcoin-mining-difficulty-first-annual-decline-2026',
    headline: 'Bitcoin Mining Difficulty Posts Its First Annual Decline in Network History',
    seoTitle: 'Bitcoin Mining Difficulty Ends 2026 Down 14.6% in First Annual Drop',
    metaDescription:
      'Bitcoin mining difficulty ends 2026 down 14.6%, its first annual decline ever. What the adjustment says about miner stress, hashrate and network security.',
    dek: 'For 17 years, mining difficulty ended every year higher than it began. 2026 broke the streak — and the protocol worked exactly as designed.',
    summary:
      'Bitcoin’s mining difficulty fell 5.94% on December 27 to 126.67 trillion, locking in the first calendar-year decline since the network launched in 2009.',
    keyPoints: [
      'Difficulty fell 5.94% on Dec 27 to 126.67 trillion at block height 981,792, ending 2026 down roughly 14.6% from 148.26 trillion.',
      'Hashprice hit an intraday all-time low of $18.27 per PH/s on Dec 5, while JPMorgan estimated average production cost near $86,000 per BTC.',
      'Ten major miners sold an estimated 17,021 BTC between Dec 1 and Dec 22 as some operators pivoted power capacity toward AI data centers.',
    ],
    body: [
      'Bitcoin’s mining difficulty dropped 5.94% on December 27, falling to 126.67 trillion at block height 981,792, according to mempool.space data reported by The Block and Bitcoin Magazine. Because the next adjustment is not expected until around January 9–10, 2027, the figure is final for the year: difficulty ends 2026 about 14.6% below the 148.26 trillion level where it began. It is the first annual decline in the network’s history.',
      'The streak was long. Difficulty had risen in every calendar year since Bitcoin launched in 2009 — even in 2021, when China’s mining ban produced a single-adjustment drop of about 28%, difficulty still finished that year up roughly 30%. In 2026, by contrast, 14 of the year’s 26 adjustments were negative, the most ever, topping the 11 recorded in 2020.',
      'Difficulty is Bitcoin’s self-correcting mechanism. Every 2,016 blocks — roughly two weeks — the protocol recalibrates how hard it is to mine a block so that blocks keep arriving every 10 minutes on average. When miners switch machines off, blocks slow down and difficulty falls, restoring the pace and improving revenue for the miners who remain. The December 27 cut should let surviving miners earn about 6.3% more bitcoin for the same computing power, The Block noted.',
      'The reason miners switched off is arithmetic. Bitcoin traded around $49,700 when The Block published on December 27, down about 43% over the prior year. JPMorgan analysts estimated in November that producing one bitcoin cost roughly $86,000 on average — far above the market price. Hashprice, the expected daily revenue per unit of computing power, hit an intraday all-time low of $18.27 per petahash per second on December 5, according to Luxor’s Hashrate Index, and had recovered only to about $25 by late December, well below October’s $37.97 average.',
      'Hashrate tells the same story. The network’s total computing power averaged about 859 exahashes per second over the seven days before December 27, down about 20% from a year earlier and well below the record 1,306 EH/s set in October 2025. Some miners sold reserves to cope: ten major mining companies sold an estimated 17,021 BTC between December 1 and 22, the highest monthly total in data going back to 2018, according to analyst figures cited by The Block. Others are converting power capacity toward AI data centers, a pivot CoinShares expected could supply up to 70% of listed miners’ revenue by the end of 2026.',
      'None of this means the network is failing. Blocks continued on schedule, and the adjustment mechanism did precisely what Satoshi designed it to do under stress. A lower hashrate does mean a lower absolute cost to attack the network than at the peak, which is worth stating plainly; it remains, by any historical comparison, an enormous amount of computing power securing the chain.',
    ],
    whyItMatters:
      'Mining difficulty is one of the few Bitcoin metrics that cannot be spun: it is computed from the chain itself. Its first annual decline is a clean, verifiable summary of 2026 — price down, margins crushed, weaker miners out — and a reminder that Bitcoin’s security model adjusts instead of breaking.',
    closing:
      'The next adjustment, expected around January 9–10 at block 983,808, is the first hard data point of 2027. If block pace stays fast, difficulty will rise again, suggesting capacity merely paused. If it falls further, the shakeout is not over. Dropty will report the adjustment when it lands.',
    category: 'Bitcoin',
    subcategory: 'Mining',
    tags: ['Bitcoin mining', 'difficulty adjustment', 'hashrate', 'hashprice', 'mempool.space', 'miners'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T17:00:00Z',
    featured: true,
    status: 'published',
    confidence: 'High',
    editorialNote: 'On-chain figures from mempool.space, reported consistently by The Block and Bitcoin Magazine.',
    featuredImageUrl: '/news/btc-mining.svg',
    featuredImageAlt: 'Rows of Bitcoin mining machines inside a facility.',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'The Block (Dec 27, 2026) on difficulty, Luxor & JPMorgan estimates', url: 'https://www.theblock.co/news/ecosystems/2026-12-27-bitcoin-mining-difficulty-drops-5-9-making-2026-its-first-down-year-ever-457880' },
      { label: 'Bitcoin Magazine on the 5.94% adjustment & hashrate', url: 'https://bitcoinmagazine.com/news/bitcoin-mining-difficulty-falls-5-94-to' },
    ],
  },
  {
    id: 'news-btc-etf-flows-2026',
    slug: 'bitcoin-etfs-53-million-inflows-first-net-outflow-year-2026',
    headline: 'Bitcoin ETFs Add $53 Million, but 2026 Is Set to Be Their First Year of Net Outflows',
    seoTitle: 'Bitcoin ETFs Add $53M on Dec 30, Yet 2026 Marks First Net Outflow Year',
    metaDescription:
      'U.S. spot Bitcoin ETFs added $53M on Dec 30, 2026, but remain on track for their first year of net outflows at about $7.34B. What the flows say about institutional demand.',
    dek: 'A green day in a red year: the final week of 2026 improved, but it did not reverse the story.',
    summary:
      'U.S. spot Bitcoin ETFs took in $53 million on December 30, led by Fidelity. The late-December improvement still leaves the funds with about $7.34 billion in net withdrawals for 2026.',
    keyPoints: [
      'U.S. spot Bitcoin ETFs posted ~$53M in net inflows on Dec 30, led by Fidelity FBTC ($56.7M) while BlackRock IBIT saw $8.7M in outflows.',
      'For full-year 2026, investors withdrew a net $7.34B—marking the first calendar year of net outflows since the funds launched in January 2024.',
      'Cumulative net inflows since launch remain near $49B, indicating a partial unwind amid 5.06% 10-year Treasury yields rather than a full exit.',
    ],
    body: [
      'U.S. spot Bitcoin exchange-traded funds recorded about $53 million in net inflows on Wednesday, December 30, according to Farside Investors and SoSoValue data reported by Cointelegraph. Fidelity’s Wise Origin Bitcoin Fund (FBTC) led the day with $56.7 million of inflows, followed by Grayscale’s Bitcoin Mini Trust with $3 million and Morgan Stanley’s Bitcoin Trust with $2.2 million. BlackRock’s iShares Bitcoin Trust (IBIT), usually the category’s engine, was the only fund with net outflows, losing $8.7 million.',
      'The day capped a better final stretch. Weekly inflows reached about $188 million, up from $7.6 million the previous week, and Christmas Eve had already produced the funds’ best day in over two weeks, with $281.7 million of inflows split mainly between Fidelity and BlackRock, as The Block reported. December’s net outflows narrowed to about $1.5 billion — still negative, but down more than 75% from November’s record $6.2 billion of withdrawals.',
      'None of that changes the annual verdict. Investors have withdrawn a net $7.34 billion from U.S. spot Bitcoin ETFs in 2026, putting the products on course for their first calendar year of net outflows since launching in January 2024. The contrast with the first two years is stark: the funds took in about $35.24 billion in 2024 and $21.37 billion in 2025, according to SoSoValue figures cited by The Block. Cumulative net inflows since launch remain near $49 billion, so 2026 looks like a partial unwind of earlier enthusiasm rather than an exit from the product category.',
      'Context explains much of the pressure. Bitcoin fell more than 40% during 2026 even after reclaiming $51,000 on the final day, and the yield on the 10-year U.S. Treasury stood at 5.06% on December 30, above 5% since December 21. As Nexo US head Neil Steinhardt told Cointelegraph, neither Bitcoin nor gold pays interest, so a 10-year Treasury above 5% makes holding either more costly. He described sentiment as "subdued" and said a return of steady inflows is the signal to watch for institutional demand.',
      'That word — steady — is the right standard. One $53 million day after a record outflow month is stabilization, not a trend. The more useful question for January is whether inflows persist once normal trading resumes after the New Year holiday, and whether they broaden beyond a single fund. On December 30, demand was narrow: Fidelity alone accounted for more than the entire net figure.',
      'For mainstream readers, ETF flows matter because they are the cleanest public window into institutional Bitcoin demand. They are not a price forecast, and daily flows are noisy. But a full year of net withdrawals, following two years of strong accumulation, is a factual statement about how allocators behaved in 2026 — and the baseline against which any 2027 recovery story will be measured.',
    ],
    whyItMatters:
      'The ETF wrapper brought Bitcoin into brokerage accounts and retirement portfolios. Its first outflow year shows that access cuts both ways: the same channel that amplified buying in 2024–2025 amplified selling in 2026. Watching whether flows stabilize in January tells readers more about institutional conviction than any single day’s price move.',
    closing:
      'Dropty tracks U.S. spot Bitcoin ETF flows in its market coverage. The next data point arrives with the first full trading week of January: if inflows hold above outflows for several sessions, the "stabilization" story gains weight; if December’s improvement fades, 2027 starts where 2026 left off.',
    category: 'Bitcoin',
    subcategory: 'ETF / Institutions',
    tags: ['Bitcoin ETF', 'IBIT', 'FBTC', 'BlackRock', 'Fidelity', 'institutional demand', 'SoSoValue', 'Farside'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T15:30:00Z',
    featured: true,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Flow figures are consistent across Cointelegraph, The Block, and Farside/SoSoValue data.',
    featuredImageUrl: '/news/btc-etf.svg',
    featuredImageAlt: 'Electronic market board showing fund prices, representing U.S. spot Bitcoin ETF flows.',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'Cointelegraph (Dec 31, 2026) citing Farside Investors & SoSoValue', url: 'https://cointelegraph.com/news/bitcoin-etfs-53m-inflows-final-trading-2026' },
      { label: 'The Block on Christmas Eve rebound & annual flow context', url: 'https://www.theblock.co/news/markets/2026-12-27-bitcoin-etfs-see-282-million-christmas-eve-rebound-while-zcashs-fund-takes-the-crown-457874' },
    ],
  },
  {
    id: 'news-btc-quantum-compromise-2026',
    slug: 'bitcoin-developers-compromise-quantum-resistant-signatures-waystone',
    headline: 'Bitcoin Developers Reach a Compromise on Quantum-Resistant Signatures',
    seoTitle: 'Bitcoin Developers Converge on Quantum-Resistant Signature Drafts',
    metaDescription:
      'Bitcoin developers converged on a quantum-resistant signature design on Dec 30, 2026. What Waystone and Hashstone agreed, what the drafts contain, and what happens next.',
    dek: 'The argument that split Bitcoin’s post-quantum upgrade effort for most of December ended in a concession — and the market noticed within hours.',
    summary:
      'Bitcoin’s two rival quantum-resistance proposals converged on December 30, when the Waystone team agreed that new addresses may still use today’s signatures. Three draft specifications are now public, but activation remains a long way off.',
    keyPoints: [
      'On Dec 30, Matt Corallo announced Waystone will allow spending via secp256k1 alone, aligning with rival proposal Hashstone.',
      'Three draft specifications are public (Waystone P2MR, Wayscript, and P-521 Schnorr), alongside SHRINCS (BIP 363) for hash-based quantum resistance.',
      'No activation date, miner signaling, or wallet support exists today; users must never send funds to bc1z addresses prior to consensus activation.',
    ],
    body: [
      'Bitcoin ended 2026 with a rare piece of protocol news that moved the price. On the evening of December 30, developer Matt Corallo announced on the Delving Bitcoin forum that Waystone, one of two competing proposals to give Bitcoin quantum-resistant signatures, would drop its most contested rule: coins moved to the proposed new address type will be allowed to spend using secp256k1 alone, the same signature scheme Bitcoin uses today.',
      'That single change aligned Waystone with its rival, Hashstone, which had allowed legacy signatures from the start. The dispute was never really about whether Bitcoin should prepare for quantum computers. It was about choice. Waystone’s authors wanted the new address format to force adoption of stronger cryptography; Hashstone’s camp argued that users should decide, keeping the cheaper legacy option until a real threat appears. Corallo’s post acknowledged the practical politics: a consensus change needs broad support, and banning legacy-only signatures would not get it.',
      'Alongside the concession, the team published three draft specifications covering the full change: Waystone itself, which defines a new pay-to-Merkle-root (P2MR) output type shown as addresses beginning with bc1z; Wayscript, which adapts Bitcoin Script for larger signatures; and a specification for Schnorr signatures on the larger P-521 curve. The drafts arrived roughly a month ahead of the team’s original end-of-January 2027 target.',
      'Two new signature options sit inside the design, and they are not equivalent. P-521 offers a larger conventional security margin and is best understood as a transitional step; it is not quantum-resistant. SHRINCS, specified separately as BIP 363, is a hash-based scheme designed to resist quantum attacks. Only the SHRINCS path delivers the protection the upgrade is named for, and it comes with costs: signatures many times larger than today’s, and signing performance that varies sharply by hardware.',
      'The timing mattered beyond the developer community. The same day, five U.S. agencies issued joint guidance recommending the phase-out of a class of elliptic curves that includes, by classification, the one Bitcoin’s legacy signatures rely on. That does not mean Bitcoin’s cryptography is broken — the Waystone team itself noted that known algorithms have not broken secp256k1’s security level and there is no practical impact today. It does mean the question moved from theoretical to scheduled in the eyes of governments, which is exactly the environment in which a credible migration path has value.',
      'Markets reacted quickly. Bitcoin climbed from around $48,200 on the evening of December 30 to an intraday high near $51,657 on December 31, its best level since December 4, with roughly $350 million in short positions liquidated over 24 hours according to CoinGlass data reported by multiple outlets. Thin year-end liquidity amplified the move, so the rally should not be read as a verdict on the proposal’s merits. It does show how much of December’s weakness was tied to quantum anxiety: Bitcoin had traded as low as about $41,000 during the month.',
      'What has not happened is just as important. The three documents are drafts in a staging repository, not merged into Bitcoin Core, and most do not yet have official BIP numbers. There is no activation date, no miner signaling, and no wallet support. Until activation — realistically a year or more away — nobody should send funds to a bc1z address, because under today’s rules anyone could spend them.',
    ],
    whyItMatters:
      'Quantum resistance was Bitcoin’s biggest narrative risk of 2026. A converged design with public drafts turns an open-ended fear into an engineering project with milestones readers can track. For mainstream holders, the key point is reassurance with honesty: nothing is broken today, no coins are being frozen, nobody is forced to move — and the upgrade still has to survive review, testing and consensus before it protects anyone.',
    closing:
      'Dropty will track the drafts as they move through formal BIP review. If you hold bitcoin in self-custody, the only action item today is awareness: watch for wallet guidance in 2027, and ignore any site already asking you to "migrate" coins to quantum-safe addresses. That request, right now, is a scam pattern, not a protocol requirement.',
    category: 'Bitcoin',
    subcategory: 'Security',
    tags: ['Bitcoin', 'quantum resistance', 'Waystone', 'Hashstone', 'BIP', 'secp256k1', 'SHRINCS', 'P2MR'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T14:00:00Z',
    featured: true,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'High confidence for the compromise and draft publication across multiple independent reports; Medium for technical details in draft documents subject to change.',
    featuredImageUrl: '/news/btc-quantum.svg',
    featuredImageAlt: 'Illustration of a digital key and shield representing Bitcoin’s proposed quantum-resistant signatures.',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'SeedCrypt summary of Matt Corallo’s Dec 30 Delving Bitcoin post', url: 'https://seedcrypt.app/blog/bitcoin-waystone-allows-secp256k1-alone-three-draft-bips-hashstone-convergence' },
      { label: 'Chain Express on Waystone/Hashstone convergence & bc1z warning', url: 'https://chainexpress.net/2026/12/31/bitcoins-waystone-and-hashstone-proposals-converge-on-keeping-legacy-signatures-optional/' },
      { label: 'The Coin Republic on price, liquidations & ETF flows', url: 'https://thecoinrepublic.com/2026/12/31/bitcoin-price-hits-51k-as-quantum-fears-ease-is-68k-next/' },
    ],
  },
  {
    id: 'news-variational-arc-migration',
    slug: 'variational-omni-migrates-to-circle-arc-ahead-of-var-tge',
    headline: 'Variational Confirms Omni Migration to Circle’s Arc Ahead of January VAR Distribution',
    alternativeHeadline: 'Variational Sets January 20 VAR Genesis Distribution on Arc Network',
    seoTitle: 'Variational Migrates Omni to Circle’s Arc Ahead of VAR TGE',
    metaDescription:
      'Variational confirmed its Omni derivatives platform is moving from Arbitrum to Circle’s Arc ahead of the January 20, 2027 VAR Genesis Distribution.',
    dek: 'Omni is moving from Arbitrum to Circle’s Arc network ahead of a 32% Genesis Distribution unlocked at TGE.',
    summary:
      'Following its $110M Series B and strategic partnership with Circle, Variational confirmed a 32% VAR Genesis Distribution on Arc with registration open through February 27, 2027.',
    keyPoints: [
      '320,000,000 VAR (32% of 1B total supply) is allocated to eligible point holders, 100% unlocked at the January 20, 2027 TGE.',
      'Team (20%) and investor (30%) allocations remain subject to a 12-month cliff followed by linear vesting.',
      'Users holding at least 1 point must register inside omni.variational.io before February 27, 2027 (00:00 UTC).',
    ],
    body: [
      'On-chain derivatives protocol Variational has confirmed that its flagship perpetuals and RFQ application, Omni, is migrating from Arbitrum to Circle’s Arc blockchain ahead of the VAR token generation event scheduled for January 20, 2027.',
      'According to Variational’s official tokenomics documentation, 320,000,000 VAR—representing 32% of the 1 billion total supply—is allocated to eligible point holders under its Genesis Distribution, 100% unlocked at TGE. Team (20%) and investor (30%) allocations remain subject to a 12-month cliff followed by multi-year linear vesting.',
      'The migration follows Variational’s November 2026 Series B announcement ($110 million led by Bain Capital Crypto) and a December 22, 2026 strategic partnership announcement from Circle committing $300 million to bring derivatives trading to Arc, including $100 million tied to the Series B subject to closing conditions.',
      'Users holding at least 1 point must register and accept the VAR Airdrop Program Terms directly inside omni.variational.io using the same self-custodial EVM wallet before February 27, 2027 (00:00 UTC). Variational warns that no separate checker site exists and no VAR token contract is live prior to TGE.',
    ],
    whyItMatters:
      'Derivative protocols rarely announce TGE mechanics alongside a network migration and strategic infrastructure backing. Eligible users should verify registration solely inside the official Omni interface and avoid unofficial checker links.',
    category: 'DeFi',
    tags: ['Variational', 'Arc', 'Circle', 'Perp DEX', 'DeFi'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30T12:00:00Z',
    updatedAt: '2026-12-30T16:00:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official Variational blog, docs, and Circle pressroom.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'Dropty coverage of Variational Omni migration to Circle Arc',
    imageCredit: 'Dropty Editorial Graphic',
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
    dek: 'GEN launched with a 4.2B genesis supply and an irreversible one-time claim mechanic for Season 1 wallets.',
    summary:
      'GEN went live on December 15, 2026 across GenLayer Chain, Ethereum, and Base. Season 1 claimers face a critical one-time claim mechanic while Season 2 opens to new builders and validators.',
    keyPoints: [
      'GEN launched Dec 15, 2026 with a 4.2B genesis supply and ~16% (673.24M GEN) unlocked initially.',
      'Season 1 allocations unlock 20% at TGE and 80% linearly over four months, but wallets can execute only one claim.',
      'Points Season 2 and Testnet Clarke (Epoch 2) are open, though points carry no guaranteed token conversion.',
    ],
    body: [
      'AI-consensus blockchain network GenLayer launched its native GEN token on December 15, 2026, introducing a 4.2 billion genesis supply with approximately 16% (673.24 million GEN) unlocked at launch. GEN operates as the native gas asset on GenLayer Chain and as bridged ERC-20 contracts on Ethereum and Base.',
      'A critical detail for pre-registered Season 1 participants is GenLayer’s vesting structure: allocations unlock 20% at TGE and 80% linearly over four months, but wallets can execute only a single claim. Claiming before full vesting permanently forfeits any remaining locked tokens.',
      'For users who missed the October 2026 registration window, GenLayer has opened Points Season 2, Testnet Clarke (Epoch 2), and a four-week Rally creator campaign backed by a 250,000 GEN prize pool. As with all points programs, Season 2 and testnet participation carry no guaranteed token conversion.',
    ],
    whyItMatters:
      'Irreversible one-time claim mechanics catch impatient users off guard. Reading vesting rules in official documentation before signing a claim transaction prevents permanent forfeiture of unvested tokens.',
    category: 'Blockchain Technology',
    tags: ['GenLayer', 'AI', 'Ethereum', 'Base', 'Layer 2'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30T10:00:00Z',
    updatedAt: '2026-12-30T15:00:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official GenLayer documentation and portal.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'GenLayer GEN token launch and Season 2 overview',
    imageCredit: 'Dropty Editorial Graphic',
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
    dek: 'Withdrawals reopened on December 29 under a platform-wide daily limit while RISE Chain remains on a gated mainnet.',
    summary:
      'After pausing withdrawals during a December security incident, RISEx reopened withdrawals on December 29 with a temporary $600K/day cap and stated no user funds were lost.',
    keyPoints: [
      'RISEx reopened withdrawals on Dec 29, 2026 under a temporary $600,000 daily platform-wide cap.',
      'Team communications state no user funds were lost during the December incident.',
      'RISEx operates on a gated mainnet with centralized sequencers while running Season 1 points.',
    ],
    body: [
      'RISEx, the perpetual futures exchange built on Ethereum Layer 2 RISE Chain, resumed user withdrawals on December 29, 2026 under a temporary platform-wide withdrawal cap of $600,000 per day following a recent security incident.',
      'According to team communications, no user funds were lost during the incident, though the temporary cap remains in place as a precautionary measure while operations normalize. RISEx remains on a gated mainnet with centralized sequencers during its current stage.',
      'The episode highlights why traders participating in early Layer 2 points campaigns—such as RISEx’s Season 1: Ignite distributing 200,000 RISE Points weekly—should treat deposited margin capital as high risk and avoid overexposing funds to unverified future token conversions.',
    ],
    whyItMatters:
      'Early-stage Layer 2 venues with centralized sequencers carry smart-contract and operational risks that points rewards cannot offset. Margin capital should be sized accordingly.',
    category: 'Security',
    tags: ['RISEx', 'Security', 'Ethereum', 'Layer 2', 'Perp DEX'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-29T16:00:00Z',
    updatedAt: '2026-12-30T14:00:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official RISEx status and RISE Chain documentation.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'RISEx withdrawal resumption and Layer 2 security analysis',
    imageCredit: 'Dropty Editorial Graphic',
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
    dek: 'The OP Stack Layer 2 targets Q1 2027 for its 1 billion fixed-supply INK token, with Kraken Drops among distribution channels.',
    summary:
      'Ink Foundation and Kraken confirmed a 1B fixed-supply INK token targeted for Q1 2027, reserving 50% for the ecosystem while keeping exact airdrop ratios unannounced.',
    keyPoints: [
      'Ink targets Q1 2027 for a 1,000,000,000 fixed-supply INK ERC-20 token.',
      'High-level allocations list 50% ecosystem, 37% network/reserves, 10% team/contributors, and 3% public sale.',
      'Snapshot dates and Ink Points conversion ratios have not been published; no INK contract or claim portal is live.',
    ],
    body: [
      'Ink, the Ethereum OP Stack Layer 2 incubated by the team behind Kraken, has outlined a Q1 2027 target window for launching its fixed-supply 1,000,000,000 INK ERC-20 token.',
      'Kraken confirmed that INK will be distributed in part through Kraken Drops for eligible active clients and on-chain Ink ecosystem participants, alongside Ink Points on Kraken Pro. Initial high-level allocations list 50% for ecosystem initiatives, 37% for network/reserves, 10% for team/contributors, and 3% for a public sale.',
      'Users should note that the 50% ecosystem bucket does not represent a single airdrop, and neither snapshot dates nor Ink Points conversion ratios have been published. No INK contract address or claim portal is live as of late December 2026.',
    ],
    whyItMatters:
      'Clear token supply caps help readers evaluate dilution, but unannounced conversion ratios mean users should avoid assuming fixed dollar payouts from Ink Points.',
    category: 'Ethereum',
    tags: ['Ink', 'Kraken', 'Ethereum', 'OP Stack', 'Layer 2'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-28T15:00:00Z',
    updatedAt: '2026-12-30T13:00:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote: 'Verified against official Ink 2027 preview and Kraken blog.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'Kraken-backed Ink Layer 2 token roadmap',
    imageCredit: 'Dropty Editorial Graphic',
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
    dek: 'The perpetuals Layer 1 opened a faucet testnet granting mainnet whitelist priority, though investors remain unnamed.',
    summary:
      'The new perpetuals Layer 1 opened a free public testnet granting mainnet whitelist priority, though investors remain unnamed and no token has been confirmed.',
    keyPoints: [
      'VPERP announced $15M in private/strategic funding on Dec 22, 2026 following its Dec 18 public testnet launch.',
      'Active testnet users using faucet tUSDC receive priority consideration for the Q1–Q2 2027 closed mainnet alpha.',
      'No token or airdrop has been confirmed, and investors in the funding announcement have not been publicly named.',
    ],
    body: [
      'Perpetuals protocol VPERP announced $15 million in private and strategic funding on December 22, 2026, following the December 18 launch of its public testnet powered by the VCore Layer 1 matching engine.',
      'VPERP differentiates itself by integrating post-quantum cryptographic primitives from genesis while maintaining EVM wallet compatibility. Active testnet participants using faucet tUSDC receive priority consideration for the closed mainnet alpha targeted for Q1–Q2 2027.',
      'Readers should distinguish access whitelists from token distributions: VPERP has not confirmed any token or airdrop, security audits remain in prototype stage, and investors in the funding announcement have not been publicly named.',
    ],
    whyItMatters:
      'Free faucet testnets carry minimal financial risk, but unnamed investors and unconfirmed tokens mean participants should treat mainnet whitelist priority as access, not guaranteed equity or token value.',
    category: 'Funding and Investments',
    tags: ['VPERP', 'Funding', 'Testnet', 'Perp DEX', 'Post-Quantum'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-27T14:00:00Z',
    updatedAt: '2026-12-30T12:00:00Z',
    featured: false,
    status: 'published',
    confidence: 'Medium',
    editorialNote: 'Funding amount is from company press release via GlobeNewswire; investors unnamed.',
    featuredImageUrl: '/og-image.svg',
    featuredImageAlt: 'VPERP $15M funding and post-quantum testnet launch',
    imageCredit: 'Dropty Editorial Graphic',
    sources: [
      { label: 'VPERP Official Blog', url: 'https://vperp.io/blog/quantum-resistant-from-genesis' },
      { label: 'GlobeNewswire Release', url: 'https://www.globenewswire.com/news-release/2026/12/22/3426307/0/en/vperp-raises-15m-and-launches-public-testnet-for-native-post-quantum-l1-perpetuals-trading.html' },
    ],
  },
];
