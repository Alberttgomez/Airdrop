import type { NewsArticle } from '../types';

export const SECURITY_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-sec-chainalysis-10b-2026',
    slug: 'crypto-theft-record-10-billion-2026-chainalysis',
    headline: 'Crypto Theft Hit a Record $10 Billion in 2026, Chainalysis Says',
    seoTitle: 'Crypto Theft Hit a Record $10 Billion in 2026, Chainalysis Says',
    metaDescription:
      'Chainalysis says crypto theft passed $10 billion in 2026, a record, with suspected North Korea-linked attackers behind nearly 86% of stolen value. What it means for users.',
    dek: 'The record is driven by a small number of very large breaches — and by a state-linked hacking operation that now dominates the losses.',
    summary:
      'More than $10 billion was stolen from crypto services and personal wallets between January and early December 2026, over twice the 2025 total, according to Chainalysis. Suspected North Korea-linked attackers account for nearly 86% of the value.',
    keyPoints: [
      'Chainalysis reported more than $10B stolen between January and early December 2026—over twice 2025’s $4.34B total—with ~88% coming from crypto services.',
      'Suspected North Korea-linked actors account for nearly $8B across 41 attacks (~86% of stolen value); North Korea has denied involvement.',
      'Personal-wallet compromises exceeded $1.3B across nearly 105,000 victim clusters, which Chainalysis treats as a lower-bound estimate.',
    ],
    body: [
      "Crypto theft reached a record in 2026. More than $10 billion was stolen across the industry between January and the start of December, over twice the $4.34 billion lost in all of 2025, according to the stolen-funds chapter of Chainalysis' 2027 Crypto Crime Report, published on 17 December.",
      'The total combines two very different kinds of crime. Attacks on crypto services — exchanges and other platforms that hold customer funds — accounted for nearly $9 billion, or 88% of stolen funds. Chainalysis recorded more than 350 such incidents by early December, the highest annual count since its tracking began in 2021 and nearly three times the 2025 total. Compromises of personal wallets added just over $1.3 billion, about 12% of the total. The firm calls that personal-wallet figure a lower-bound estimate, because not every wallet theft is identified or reported.',
      'One breach dominates the year. The 29 October hack of Binance, put at $6.4 billion by Chainalysis, represents around 65% of all 2026 losses, and the four largest service hacks together account for roughly $7.4 billion. Even excluding Binance from 2026 and the Bybit hack from 2025, Chainalysis says losses still rose by well over half a billion dollars year on year.',
      'Behind most of the value sits one suspected actor. North Korea-linked attackers are suspected of stealing nearly $8 billion across 41 attacks — nearly 86% of stolen value while being linked to just 11% of incidents. Chainalysis groups these actors under the Lazarus Group umbrella, with TraderTraitor, UNC4899 and Jade Sleet among the aliases the FBI and others use. The FBI attributed the Binance attack to North Korea-linked actors; North Korea has denied involvement in the theft. The methods, Chainalysis says, mix technical exploits with deception: a fake job opportunity tricked a Binance employee into downloading malware, while in the Drift Protocol attack the intruders spent six months posing as representatives of a legitimate trading firm before stealing approximately $285 million.',
      "The report's second warning concerns artificial intelligence. Code-related exploits spiked after major releases of open-weight AI models, which anyone can download and run, and the average rate of recorded compromises more than doubled during the year, from around two per week in spring to over four per week by the fall. Chainalysis presents this as a correlation that suggests AI may be raising the baseline of attack activity, not as proof that AI caused any specific hack. Its example is the $116 million Coldcard wallet compromise: the first thefts began two days after Moonshot AI released its Kimi K3 model in July, exploiting a five-year-old firmware vulnerability that had reportedly survived at least 15 security reviews. In its November postmortem, manufacturer Coinkite acknowledged that AI-assisted vulnerability discovery was a plausible explanation for how the weakness was found.",
      'Personal wallets were the smaller share by value but touched far more people. The number of distinct victim clusters rose nearly 9% to nearly 105,000 by early December, and transfers from victims to thieves passed 293,000, already 16% above the full-year 2025 total. Chainalysis also found attackers increasingly prioritising high-value wallets rather than simply the easiest targets.',
    ],
    whyItMatters:
      'For a mainstream investor, the headline number is less important than its shape. Most stolen value now comes from a small number of professional, state-linked operations against large platforms, which means the security of the exchange or custodian you use matters as much as your own password hygiene. At the same time, personal-wallet theft keeps growing in count, and AI tooling appears to be shortening the time between a vulnerability existing and someone exploiting it. Both trends argue for the same habits in 2027: keep only working balances on exchanges, use hardware-backed or otherwise well-protected wallets for savings, treat unexpected job offers, support messages and download links as hostile until verified through official channels, and keep wallet and device software updated so known flaws are closed quickly.',
    category: 'Security',
    subcategory: 'Research / Threat Landscape',
    tags: ['Chainalysis', 'crypto crime', 'North Korea', 'Lazarus Group', 'AI', 'wallet security'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T16:48:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'Figures taken from Chainalysis’ published 17 Dec 2026 report chapter; North Korea attribution is presented as suspected, matching Chainalysis.',
    featuredImageUrl: '/news/security/crypto-theft-record-10-billion-2026-chainalysis.webp',
    featuredImageAlt: 'Fractured dark vault door leaking green energy streams and coins toward a digital shield sphere.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'Chainalysis — 2027 Crypto Crime Report: Crypto Theft Hit a Record $10B in 2026', url: 'https://www.chainalysis.com/blog/2027-crypto-crime-report-stolen-funds/' },
      { label: 'CoinMarketCap Academy — Summary of the Chainalysis report', url: 'https://coinmarketcap.com/academy/article/chainalysis-crypto-theft-record-10-billion-2026' },
    ],
    relatedSlugs: [
      'thirteen-crypto-projects-hacked-christmas-2026',
      'singapore-police-tether-recover-stolen-usdt-six-hours',
    ],
  },
  {
    id: 'news-sec-thirteen-christmas-hacks',
    slug: 'thirteen-crypto-projects-hacked-christmas-2026',
    headline: 'Thirteen Crypto Projects Were Hacked Over Christmas',
    seoTitle: 'Thirteen Crypto Projects Were Hacked Over Christmas',
    metaDescription:
      'Thirteen crypto projects were hacked between Christmas Eve and Boxing Day 2026. What was hit, how much was lost, and why holiday periods have become an attack window.',
    dek: "DefiLlama's database shows fewer than one hack per Christmas period in a typical year. This year there were at least thirteen in three days.",
    summary:
      'At least 13 crypto projects were hit by hacks and exploits between 24 and 26 December, the busiest Christmas on record for the industry, with losses estimated above $8 million before the Coinbase incident is counted.',
    keyPoints: [
      'At least 13 crypto projects and platforms suffered hacks between 24 and 26 December 2026, compared with an average of less than one per Christmas period since 2011.',
      'Estimated losses exceeded $8M (excluding Coinbase’s separate corporate-funds exploit), led by Butter Network ($3.2M–$4.32M) and Antarctic Wallet (~$2.4M–$3.14M).',
      'Unrevoked token approvals, unmaintained legacy pools, and thin holiday staffing recurred across the incidents.',
    ],
    body: [
      "The crypto industry has just had its busiest Christmas on record for cyberattacks. At least 13 projects and platforms were hit by hacks and exploits between 24 and 26 December, with estimated losses above $8 million — a figure that excludes the separate Coinbase incident, in which the exchange says corporate funds were taken and customer funds were not impacted. DefiLlama's database records an average of less than one hack between Christmas Eve and Boxing Day each year from 2011 to 2025; this year it recorded 10 incidents in the window, and Cointelegraph identified at least 13.",
      'Christmas Eve brought six incidents. The Fuel-based exchange o2 lost an estimated $497,000 after an attacker exploited a mathematical flaw in its spot order-book contracts, draining 14 of its 17 markets; o2 said losses were confined to its own funds. Gunzilla Games suspended its game Off The Grid and its GUNZ blockchain after disclosing a cyberattack, and its mainnet had not produced a new block in four days as of 26 December. Cross-chain protocol Butter Network was drained through old token approvals users had granted its contracts, with estimates rising from $3.2 million to between $4.05 million and $4.32 million in later investigations. An exploit of the Onyx blockchain let an attacker obtain more than 6 billion XCN tokens, but safeguards and incident response prevented all but $29,200 from leaving the network, Onyx said. Gno.land said an attacker withdrew 1 million GNOT, worth about $28,800, through a software vulnerability. And gaming ecosystem FSL reported unauthorised transfers estimated at $125,700, noting in a community update that reduced holiday staffing affected its initial response time.',
      'Christmas Day added four more, besides Coinbase. Solana privacy protocol Umbra lost an estimated $82,450 from a legacy liquidity pool, around $20,000 of it belonging to users, the project said. DeFi protocol Hypezion Finance shut down permanently after an exploit of roughly $37,900 depleted liquidity that had mostly been provided by its own team. Multichain protocol SiFi reportedly lost between $234,000 and $324,000 through existing token approvals, and according to Revoke.cash its vulnerable contracts remained unfixed.',
      'Boxing Day closed the wave with three. Custodial payment provider Antarctic Wallet suffered a breach of its internal systems: an estimated $2.65 million was drained from 105 company wallets across 11 blockchains, and a second wave took nearly $485,000 in USDT from more than 4,000 customer deposit addresses. The company took its servers offline and pledged to cover losses from reserves. Curve Finance lost approximately $55,000 through an older liquidity pool, and a contract for tokenised shares in Swiss company Boss Info AG was exploited for about $36,500 in Ether.',
      'The pattern matters more than any single name. Two of the thirteen incidents — Butter Network and SiFi — ran through token approvals users had granted long before and never revoked. Several hit legacy contracts and old pools that were no longer actively maintained. And at least one project said plainly that holiday staffing slowed its response.',
    ],
    whyItMatters:
      'Attackers do not need a new technique when old permissions, legacy contracts and thin holiday teams are available. For users, the practical lesson is to treat approvals as standing permissions, not one-time clicks: review and revoke allowances you no longer need, especially for bridges, routers and protocols you have stopped using. For anyone holding funds on smaller platforms, the Christmas wave is also a reminder to check whether a project is still actively maintained before trusting it with savings. A contract that nobody is watching is a risk even if it worked fine a year ago.',
    category: 'Security',
    subcategory: 'Incidents',
    tags: ['Christmas hacks', 'exploits', 'DeFi security', 'incident response'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T13:21:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'High confidence for the incident count and pattern (Cointelegraph cross-checked with DefiLlama); Medium for individual loss estimates, shown as ranges.',
    featuredImageUrl: '/news/security/thirteen-crypto-projects-hacked-christmas-2026.webp',
    featuredImageAlt: 'Conceptual illustration representing a wave of holiday-period crypto exploits across multiple protocols.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'Cointelegraph — Christmas cyberattacks hit crypto projects and Asian banks', url: 'https://cointelegraph.com/news/no-merry-christmas-for-crypto-as-holiday-hacks-hit-record-high' },
      { label: 'SmartAlert — On-chain review of the Christmas incidents', url: 'https://smart-alert.io/blog/christmas-2026-hacks' },
    ],
    relatedSlugs: [
      'butter-network-old-token-approvals-drained-wallets',
      'antarctic-wallet-hack-deposit-addresses-emptied',
      'crypto-theft-record-10-billion-2026-chainalysis',
    ],
  },
  {
    id: 'news-sec-butter-old-token-approvals',
    slug: 'butter-network-old-token-approvals-drained-wallets',
    headline: 'Old Token Approvals Drained Butter Network Users. No Key Was Stolen',
    seoTitle: 'Old Token Approvals Drained Butter Network Users. No Key Was Stolen',
    metaDescription:
      "Butter Network's retired router was used to drain wallets through old token approvals. How approvals work, which addresses to revoke, and how to check your own wallet.",
    dek: 'The router had been retired. The permissions users gave it had not. That gap is where the money went.',
    summary:
      "An attacker used Butter Network's retired Router V3 contracts on 24 December to pull millions of dollars from wallets that had approved them long ago. Estimates range from about $3.2 million to $4.32 million.",
    keyPoints: [
      'On 24 December, an attacker abused legacy token allowances granted to Butter Network’s retired Router V3 contracts without stealing any private keys.',
      'Loss estimates range from ~$3.05M–$3.2M (initial Blockaid/on-chain tallies) to $4.05M–$4.32M across broader multi-chain investigations.',
      'Butter Network urged users who ever approved Router V3.0 or V3.1 to revoke those allowances chain by chain using official approval tools.',
    ],
    body: [
      "On 24 December, an attacker drained tokens directly from user wallets by abusing old token approvals granted to Butter Network's legacy Router V3 contracts. The first Ethereum drain was recorded at 10:26 UTC, and security firm Blockaid alerted at 10:37 UTC that about $2.8 million had been taken from roughly 179 wallets across Ethereum, BNB Chain, Arbitrum and Base, with the attack still ongoing. Later counts put the total higher: about $3.2 million by Blockaid's broader count including Tron, around $3.05 million from 2,507 wallets in one on-chain tally, and between $4.05 million and $4.32 million in investigations by Arisk and Anceta that covered more chains. The estimates differ mainly because they count different networks over different periods.",
      "Butter Network warned at 11:35 UTC that anyone who had ever approved the Router V3.0 address, 0xEE030ec6F4307411607E55aCD08e628Ae6655B86, should revoke it on every chain. Its documentation later widened the warning to Router V3.1, an earlier V2 router and other listed addresses, and stressed that users should revoke even if they have not used Butter recently or their balance is currently zero, because tokens received later are also at risk while an approval remains active. Binance Wallet blacklisted the V3.0 address so its users cannot grant new approvals to it, and warned explicitly that blacklisting does not cancel approvals granted earlier; those must be revoked individually, chain by chain. OKX Wallet removed Butter's routes from its aggregator and said its preliminary analysis pointed to a flaw in Butter's own bridge contract.",
      'No private key was stolen in this incident, and no new signature was needed from victims. A token approval, also called an allowance, is permission for a contract to move up to a set amount of a token from your wallet. Many swap and bridge interfaces historically requested large or unlimited allowances to save users a step on future transactions. That permission has no expiry date. Disconnecting your wallet from a website does not cancel it, and a hardware wallet does not undo a permission you already signed, because the approval was a legitimate signature at the time it was given. Retiring a contract does not retire the approvals attached to it, and nobody notifies the holders.',
      "Butter's own repository labels Router V3 as legacy, with V4 as the current version, and the project had begun enforcing exact, single-use approvals in a newer contract earlier in the year. The wallets at risk were the ones that had given the old router a large or open-ended allowance and never touched it again.",
    ],
    whyItMatters:
      'This is the most fixable risk in crypto security. If you have ever used ButterSwap or a wallet swap or bridge feature that routed through Butter, check your approvals on every chain you used and revoke the listed router addresses, starting with V3.0 (0xEE030ec6F4307411607E55aCD08e628Ae6655B86) and V3.1 (0xEE0319cF0BCa5d09333f9F6277743E8De31bD69A). Use a reputable approval-management tool reached through official channels — never a revoke link sent to you by message, since fake recovery agents appear after every incident. More broadly, make approval review a quarterly habit: revoke allowances for protocols you no longer use, prefer exact-amount approvals over unlimited ones when your wallet offers the choice, and remember that self-custody includes custody of the permissions on your address, not just the key.',
    category: 'Security',
    subcategory: 'Wallet Safety',
    tags: ['Butter Network', 'token approvals', 'revoke', 'wallet safety', 'bridges'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-31T09:44:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'High confidence that the drain ran through legacy router approvals; Medium on final loss total, which differs by tracker and chain coverage.',
    featuredImageUrl: '/news/security/butter-network-old-token-approvals-drained-wallets.webp',
    featuredImageAlt: 'Conceptual illustration representing legacy smart-contract token approvals draining connected wallets.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'Cointelegraph — Christmas incident roundup (Butter Network section)', url: 'https://cointelegraph.com/news/no-merry-christmas-for-crypto-as-holiday-hacks-hit-record-high' },
      { label: 'Coindaro — Butter Network exploit: revoke old router approvals now', url: 'https://www.coindaro.com/butter-network-exploit-revoke-router-v3/' },
      { label: 'Cryptonews — Butter Network Router V3 exploit: revoke old approvals', url: 'https://cryptonews.mobile/news/butter-network-router-v3-exploit-revoke-approvals' },
    ],
    relatedSlugs: [
      'thirteen-crypto-projects-hacked-christmas-2026',
      'antarctic-wallet-hack-deposit-addresses-emptied',
      'address-poisoning-industrial-scale-lookalike-addresses',
    ],
    relatedGuides: [
      { label: 'Wallet Safety Checklist Before Connecting to a Protocol', href: '/guides/wallet-safety-checklist' },
    ],
  },
  {
    id: 'news-sec-bittensor-pq-upgrade-exploit',
    slug: 'bittensor-quantum-resistant-upgrade-exploit-tao',
    headline: "Bittensor's Quantum-Resistant Upgrade Became the Way In",
    seoTitle: "Bittensor's Quantum-Resistant Upgrade Became the Way In",
    metaDescription:
      'Bittensor halted for about 11 hours after an attacker exploited its post-quantum key migration to drain roughly 229,000 TAO. What failed, and what it means for quantum upgrades.',
    dek: 'The feature was built to protect wallets from a future quantum computer. The check that guarded it had a known, unpatched flaw.',
    summary:
      'An attacker took over six large Bittensor accounts on 30 December through a flaw in its new post-quantum key migration, moving about 229,000 TAO and forcing an 11-hour chain halt. The post-quantum cryptography itself was not broken; the ownership proof guarding the key swap was.',
    keyPoints: [
      'An attacker replaced signing keys on six large Bittensor wallets on 30 December, moving ~229,000 TAO ($36M–$39M) and prompting an ~11-hour chain halt.',
      'Opentensor Foundation co-founder Jacob Steeves attributed the flaw to an unpatched RISC Zero v3.1.0 proof verifier dependency rather than the post-quantum cipher itself.',
      'Proof-based key migration remains disabled; voluntary compensation pledges have no published funding source or timetable yet.',
    ],
    body: [
      "Bittensor, the blockchain that pays people for providing AI services, spent much of 30 December halted after an attacker replaced the signing keys on six of its largest wallets without the owners' signatures and emptied five of them. On-chain reconstructions put the transfers at about 229,000 TAO between 03:59 and 06:09 UTC, worth roughly $36 million to $39 million depending on the hour's price. Block production stopped at 06:22 UTC. Developers disabled the vulnerable migration mechanism at 10:18 UTC and removed the attacker's key from all six accounts at 11:05 UTC, restoring the owners' original keys, the Opentensor Foundation said. Normal network activity resumed later that day, after a halt of roughly 11 hours.",
      "The way in was new. On 10 December, Bittensor added post-quantum key migration, letting an existing wallet attach a quantum-resistant key without changing its address. One route relied on a zero-knowledge proof that the sender knew the wallet's secret, instead of a signature from the existing owner. That proof was checked by RISC Zero, third-party proving software used in Bittensor's nodes. Co-founder Jacob Steeves, known as Const, said the evidence strongly points to a RISC Zero vulnerability rather than Bittensor's core code. RISC Zero had disclosed the flaw as critical on 15 December: versions 3.1.0 and earlier could accept a forged proof for a statement that is false, with the fix in version 3.2.0. The foundation conceded the fix had been released on 15 December but Bittensor's protocol developers had not yet applied it by 30 December, and a Bittensor release published on 29 December still listed the vulnerable 3.1.0.",
      "The distinction matters. The post-quantum signature scheme was not shown to be broken. What failed was the ownership proof guarding the key swap — the step that decides who is allowed to replace the key that controls a wallet. Once the attacker's key was bound to an account, funds could move immediately, with no waiting period or confirmation from the old key.",
      "About 159,000 TAO left through cross-chain bridges and was described by the foundation as unrecoverable; one Ethereum wallet sold bridged TAO for about 7,871 ETH, roughly $12.4 million, far below face value because the selling crushed the wrapped token's price. Const said about 91,000 TAO had been recovered and would be returned, and pledged compensation in TAO in the coming weeks. That pledge is voluntary, and no funding source, recipient list or timetable had been published at the time of reporting. Proof-based migration remains disabled, and users should not attempt it.",
    ],
    whyItMatters:
      "Every major chain is planning some version of post-quantum migration, and Bittensor's incident is the first large, public lesson in how not to ship it. A migration path that can replace a wallet's controlling key is the most sensitive function a network can add: it needs the strongest verification, dependency updates applied before launch rather than after, and ideally a delay or old-key confirmation before funds can move under a new key. For users, the practical rule is simple: be conservative with brand-new security features, however good the intention. Let a migration mechanism run in production, be audited and survive its first incident before trusting it with savings, and never follow migration instructions from unofficial channels.",
    category: 'Security',
    subcategory: 'Incidents / Post-Quantum',
    tags: ['Bittensor', 'TAO', 'post-quantum', 'RISC Zero', 'key migration'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30T20:14:00Z',
    featured: false,
    status: 'published',
    confidence: 'Medium-High',
    editorialNote:
      'Timeline and response reflect Opentensor Foundation and co-founder statements; root-cause attribution to RISC Zero is presented as the foundation’s account.',
    featuredImageUrl: '/news/security/bittensor-quantum-resistant-upgrade-exploit-tao.webp',
    featuredImageAlt: 'Conceptual illustration representing a compromised cryptographic key migration pathway.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'TechNewsList — Summary of foundation and co-founder statements', url: 'https://technewslist.com/en/article/bittensor-tao-exploit-risc-zero-2026-12-31-morning' },
      { label: 'CoinRepo — Bittensor halted 11 hours after exploit', url: 'https://coinrepo.org/blog/bittensor-halted-11-hours-36-million-exploit' },
      { label: 'Resonance — Technical analysis of the migration flaw', url: 'https://www.resonancenova.uk/articles/bittensor-quantum-safe-key-compromised-authority' },
    ],
    relatedSlugs: [
      'ethereum-splits-post-quantum-plan-validators-before-wallets',
      'bitcoin-developers-compromise-quantum-resistant-signatures-waystone',
    ],
  },
  {
    id: 'news-sec-brasil-bitcoin-hot-wallets',
    slug: 'brasil-bitcoin-hot-wallet-hack-deposits-kept-flowing',
    headline: "Brasil Bitcoin's Hot Wallets Were Emptied — and Deposits Kept Flowing In",
    seoTitle: "Brasil Bitcoin's Hot Wallets Were Emptied — and Deposits Kept Flowing In",
    metaDescription:
      'Brasil Bitcoin suspended access after roughly $6.7 million left its hot wallets on 29 December. Why deposits kept flowing into compromised wallets, and what users should do.',
    dek: 'The exchange confirmed the incident about six hours after the first transfers. In the meantime, money kept arriving in wallets the attacker controlled.',
    summary:
      'Brazilian exchange Brasil Bitcoin confirmed a security incident on 29 December after about $6.7 million left its hot wallets across 15 networks. Analysts estimate much of the total arrived in the compromised wallets after the theft had already begun.',
    keyPoints: [
      'Brasil Bitcoin confirmed a security incident at 14:22 UTC on 29 December—about six hours after suspicious outflows began around 08:15 UTC.',
      'Scam Sniffer estimated ~$6.7M in outflows across 15 chains, while Bitquery estimated ~$3.9M arrived in compromised wallets after the drain started.',
      'The exchange has not published a final loss figure or reopening date; users must never send deposits to saved addresses during an active exchange incident.',
    ],
    body: [
      'Brasil Bitcoin, a Brazilian exchange that says it serves more than 600,000 customers, confirmed on 29 December that it had identified a security incident involving its crypto-asset wallets, suspended access to its platform as a precaution, and was investigating and tracing funds with industry partners and authorities. The statement came at 14:22 UTC, about six hours after the first suspicious transfers. The exchange did not publish a loss figure, say whether customer balances were affected, or give a reopening date.',
      "The on-chain record, as traced by security firms, began at about 08:15 UTC with test payments of roughly $10 each, followed about a minute later by full balances moving network by network. SlowMist flagged the outflows at 08:46 UTC. Scam Sniffer's later count put cumulative outflows at about $6.7 million across 15 chains, including about $3.27 million on Tron, about $1.4 million in Bitcoin and about $1.2 million on Ethereum. The wallets can be tied to the exchange through its own proof-of-reserves file, published earlier in December, which listed the main Bitcoin, Ethereum, Tron and XRP wallets that were emptied.",
      'The most uncomfortable finding is what happened next. Bitquery estimated that about $3.9 million of the roughly $6.6 million it traced entered the compromised wallets after the drain had already started, including funds arriving after the first public warnings — consistent with automatic top-ups and incoming deposits continuing to feed addresses the attacker controlled. In other words, a large share of the loss may not have been sitting in the hot wallets when the attack began; it arrived during it.',
      "Context makes the exposure sharper. The exchange's reserve report dated 10 December showed 67.33 BTC held against 66.16 BTC owed to customers, a cushion of just over 1 BTC, while the Bitcoin that left on 29 December totalled roughly 26 to 29 BTC. That comparison covers only Bitcoin and only one dated snapshot, so it does not by itself prove customer balances are short — but it shows why users are asking for a full statement. Brasil Bitcoin is a separate company from Mercado Bitcoin, which stopped withdrawals after its own hot-wallet incident on 2 November.",
    ],
    whyItMatters:
      'Two lessons travel well beyond Brazil. First, during any exchange incident, do not send new deposits — including to deposit addresses you saved earlier — until the exchange confirms which wallets are safe. A saved address can be exactly the compromised one. Second, treat every "recovery" message as a scam: after exchange hacks, impostors routinely offer support or fund recovery by direct message. The exchange says updates will come through its official channels. For the industry, the incident is a reminder that incident response includes stopping the inflow: deposit crediting, automatic hot-wallet top-ups and withdrawal signing all need a kill switch that works in minutes, not hours.',
    category: 'Security',
    subcategory: 'Exchange Security',
    tags: ['Brasil Bitcoin', 'exchange hack', 'hot wallets', 'Brazil'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30T15:54:00Z',
    featured: false,
    status: 'published',
    confidence: 'Medium',
    editorialNote:
      'Platform suspension is confirmed by Brasil Bitcoin; loss totals and post-breach inflow estimates are attributed to Scam Sniffer, Bitquery, and SlowMist.',
    featuredImageUrl: '/news/security/brasil-bitcoin-hot-wallet-hack-deposits-kept-flowing.webp',
    featuredImageAlt: 'Conceptual illustration representing compromised exchange hot wallets across multiple blockchain networks.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'Cryptonews — Brasil Bitcoin hot wallets suspected hack', url: 'https://cryptonews.mobile/news/brasil-bitcoin-hot-wallets-suspected-hack' },
      { label: 'The Daily Hacker — Brasil Bitcoin hot wallet hack 2026', url: 'https://thedailyhacker.com/incidents/brasil-bitcoin-hot-wallet-hack-2026/' },
      { label: 'The Onchain Diary — Brasil Bitcoin hack timeline', url: 'https://theonchaindiary.com/articles/brasil-bitcoin-hack/' },
    ],
    relatedSlugs: [
      'paribu-hack-vendor-security-product-supply-chain',
      'antarctic-wallet-hack-deposit-addresses-emptied',
    ],
  },
  {
    id: 'news-sec-paribu-supply-chain-hack',
    slug: 'paribu-hack-vendor-security-product-supply-chain',
    headline: "Paribu Traces Its $13.6 Million Hack to a Vendor's Security Product",
    seoTitle: "Paribu Traces Its $13.6 Million Hack to a Vendor's Security Product",
    metaDescription:
      "Paribu's preliminary report traces its $13.6 million December hack to a vendor security product that leaked GitHub credentials. How signing limits limited the damage.",
    dek: "The exchange's own security stack was not the entry point. A product bought to improve security was.",
    summary:
      "Turkish exchange Paribu says a flaw in an outside security product exposed an employee's GitHub login, letting an attacker create false withdrawal requests. Pre-set signing limits stopped the theft after 12 minutes.",
    keyPoints: [
      'Paribu suspended deposits and withdrawals on 22 December after ~$13.6M left hot wallets in 39 transactions over roughly 12 minutes.',
      'Paribu’s preliminary report traces the breach to an SQL injection flaw in an unnamed third-party security vendor product that logged an employee’s GitHub credentials.',
      'Pre-set withdrawal limits in Paribu Custody halted signing after 12 minutes, and the exchange stated it would cover affected customer funds in full.',
    ],
    body: [
      "Paribu, one of Turkey's largest crypto exchanges with more than 7 million users, suspended deposits and withdrawals on 22 December after unauthorised withdrawals from its hot wallets. About $13.6 million was taken in 39 transactions over roughly 12 minutes, between 19:24 and 19:36 UTC, according to the chief executive's account. Paribu later told Cointelegraph that a small percentage of customer funds was affected and that it would cover all losses in full. Turkish prosecutors have opened an investigation.",
      "Paribu's preliminary report, covered by crypto.news on 27 December, traces the attack to an SQL injection flaw in a security product made by another company. That product's logs held login data for an employee's GitHub account, where some of Paribu's software is kept. From there, the report says, the attacker got around the code-signing check that confirms software is genuine, obtained the credentials used to release software, and created false withdrawal requests that appeared to come from Paribu's own platform. Paribu suspects the attacker used artificial intelligence tools, though its report names no specific tool. Coverage of the preliminary report does not name the outside security product or its maker, and the exchange has not said what share of the $13.6 million belonged to customers.",
      "What limited the damage, by Paribu's account, was the layer underneath: Paribu Custody, the system that signs the exchange's withdrawals, refused the requests once they crossed limits set in advance. The theft stopped after 12 minutes at what the exchange calls a very small part of its own assets. About 6,718 ETH sat unmoved in 17 wallets days later, after Paribu sent on-chain messages offering to let the holder keep 20% if 80% was returned within 48 hours. That deadline passed without the funds moving.",
    ],
    whyItMatters:
      "Exchange security is usually discussed as hot wallets versus cold storage. Paribu's account points at the less visible layer: vendors, logs, developer accounts and release credentials. A security product that logs credentials becomes a target itself, and a single employee login can become a path to production systems if access is not tightly scoped. The defensive lesson cuts both ways. For platforms, withdrawal signing limits, allowlists and anomaly cutoffs are not bureaucracy; in this case they are the reason a compromise became a $13.6 million incident instead of something far larger. For users choosing an exchange, questions about custody architecture — signing limits, segregation of customer assets, and how losses are covered — are security questions, and an exchange that answers them in public is giving you something real to evaluate.",
    category: 'Security',
    subcategory: 'Exchange Security / Supply Chain',
    tags: ['Paribu', 'exchange hack', 'supply chain', 'GitHub', 'custody'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30T11:34:00Z',
    featured: false,
    status: 'published',
    confidence: 'Medium',
    editorialNote:
      'Attack path comes from Paribu’s own preliminary report as covered by crypto.news and sector trackers; the outside vendor is unnamed and the report has not been independently audited in public.',
    featuredImageUrl: '/news/security/paribu-hack-vendor-security-product-supply-chain.webp',
    featuredImageAlt: 'Conceptual illustration representing a software supply-chain breach affecting exchange withdrawal systems.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'MATT — Incident analysis of the Paribu hack', url: 'https://www.matt.security/incidents/paribu-2026' },
      { label: 'The Daily Hacker — Crypto & fintech sector tracker (Paribu entry)', url: 'https://thedailyhacker.com/sectors/crypto-and-fintech/' },
    ],
    relatedSlugs: [
      'brasil-bitcoin-hot-wallet-hack-deposits-kept-flowing',
      'coinbase-christmas-day-exploit-87-5-million-customer-funds',
    ],
  },
  {
    id: 'news-sec-address-poisoning-industrial',
    slug: 'address-poisoning-industrial-scale-lookalike-addresses',
    headline: 'Address Poisoning Is Now Industrial: 1.3 Million Baits in One Week',
    seoTitle: 'Address Poisoning Is Now Industrial: 1.3 Million Baits in One Week',
    metaDescription:
      'Address poisoning baits hit 111,601 Ethereum wallets in one December week. How lookalike addresses work, how much has been lost, and the habits that stop it.',
    dek: 'The attacker plants a lookalike address in your history and waits. The theft happens later, when you copy the wrong twin.',
    summary:
      'In one December week, about 1.31 million poisoning baits targeted 111,601 Ethereum wallets. The scam needs no malware and no signature — just one copied address from your transaction history.',
    keyPoints: [
      'OnchainBeat counted 1,310,792 USDT/USDC poisoning baits on Ethereum between 16 and 22 December 2026, targeting 111,601 wallets.',
      'Bitquery found at least $76.1M stolen on Ethereum across the 12 months to 31 July 2026, while FreezeCheck tracked 26.9M USDT lost on Tron between Jan and 10 Nov 2026.',
      'Never copy recipient addresses from transaction history; use verified address books and compare every character of the address.',
    ],
    body: [
      'Address poisoning is a scam built on a habit almost every wallet encourages: picking a recipient from your transaction history instead of verifying the full address. The attacker creates an address whose first and last characters match an address you have paid before, sends you a tiny transfer or a fake token transfer so the lookalike appears in your history, and waits. No money is lost at that point. The loss happens days or weeks later, when you copy the lookalike by mistake and send real funds to the attacker. The transfer cannot be reversed.',
      'The scale is now industrial. OnchainBeat read every USDT and USDC transfer record on Ethereum for the seven days from 16 to 22 December and counted 1,310,792 poisoning baits — about one in seven records — aimed at 111,601 different wallets. Bitquery, measuring the 12 months to 31 July 2026, found at least $76.1 million stolen on Ethereum from 1,635 people, out of nearly 8 million wallets targeted. The losses are extremely uneven: the median theft was about $300, while a single payment of 49,999,950 USDT in December 2025, sent to a lookalike that matched only the first three characters, accounts for most of the total. On Tron, FreezeCheck counted at least 26.9 million USDT sent to lookalike addresses in 449 payments between January and 10 November 2026, with the average loss rising to about 60,000 USDT even as the number of payments fell.',
      'A December case shows the machinery. Security researcher Francesco Doneddu counted 26,687 newly created Ethereum accounts designed to impersonate addresses people had already paid, controlled through just two contracts using EIP-7702 delegation. Days later, researchers reported a single poisoning network of at least 23 such addresses had stolen about $783,800 in stablecoins, including one victim who sent 149,900.9 USDC to a spoofed address on 8 December after receiving small decoy transfers.',
      "Wallets are starting to respond. Trust Wallet and MetaMask added lookalike warnings during 2026, covering EVM networks; Tron was not among the networks covered in those announcements. Bitquery's data also shows the median time from bait to theft is about 4.5 days, which means a warning at signing time catches only a minority of cases. The defence has to be a habit, not just a pop-up.",
    ],
    whyItMatters:
      "This is the scam most likely to reach a careful, mainstream user, because it does not ask you to sign anything strange or visit a fake site. Protect yourself with boring discipline: never copy a recipient address from transaction history; use your wallet's address book for repeat payees; compare the full address against its original source, not just the first and last characters; and for large transfers, send a small test amount first and confirm receipt with the recipient through a separate channel before sending the rest — remembering that the test payment itself can be mirrored, so the main amount must go to the same verified address, not one picked from history afterwards. If money does go to a lookalike, act the same day: file a police report with the recipient address and transaction hash, because stablecoin issuers can sometimes freeze funds that are still sitting at the address, and on Tron the median time before money leaves a lookalike address is measured in hours.",
    category: 'Security',
    subcategory: 'Scams / Wallet Safety',
    tags: ['address poisoning', 'scams', 'USDT', 'USDC', 'wallet safety'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-30T07:13:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'Counts and loss totals are attributed to OnchainBeat (16–22 Dec 2026), Bitquery (12 months to 31 Jul 2026), and FreezeCheck (Jan–10 Nov 2026) with stated measurement scopes.',
    featuredImageUrl: '/news/security/address-poisoning-industrial-scale-lookalike-addresses.webp',
    featuredImageAlt: 'Conceptual illustration representing deceptive lookalike wallet addresses targeting transaction histories.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'Bitquery — Address Poisoning on Ethereum: $76M Stolen in 12 Months', url: 'https://bitquery.io/investigations/address-poisoning-ethereum' },
      { label: 'OnchainBeat — Address poisoning: how the scam works and how to avoid it', url: 'https://onchainbeat.com/learn/address-poisoning-explained/' },
      { label: 'Chisto — Address poisoning: how USDT is stolen from transaction history', url: 'https://chisto-aml.com/en/blog/podmena-adresa-usdt' },
    ],
    relatedSlugs: [
      'butter-network-old-token-approvals-drained-wallets',
      'singapore-police-tether-recover-stolen-usdt-six-hours',
    ],
    relatedGuides: [
      { label: 'How to Spot a Fake Airdrop or Wallet Drainer', href: '/guides/spot-fake-airdrops-and-drainers' },
    ],
  },
  {
    id: 'news-sec-antarctic-wallet-hack',
    slug: 'antarctic-wallet-hack-deposit-addresses-emptied',
    headline: 'Antarctic Wallet Said Funds Were Safe. Then 4,032 Deposit Addresses Were Emptied',
    seoTitle: 'Antarctic Wallet Said Funds Were Safe. Then 4,032 Deposit Addresses Were Emptied',
    metaDescription:
      'Antarctic Wallet confirmed an internal-systems hack on 26 December after first calling it a technical failure. What the on-chain record shows about the two waves of theft.',
    dek: 'The first wave took company wallets. The reassurance came next. The second wave took customer deposit addresses.',
    summary:
      'Custodial payment service Antarctic Wallet told users funds were "completely safe" during a 26 December outage. Thirty-nine minutes later, a second wave emptied 4,032 customer deposit addresses on TON.',
    keyPoints: [
      'Anceta Research traced ~$2.65M drained from 105 Antarctic Wallet company wallets across 11 chains starting at 04:59 UTC on 26 December.',
      'At 07:26 UTC the company attributed the outage to a technical failure and said funds were safe; at 08:05 UTC, 4,032 TON deposit addresses were emptied of 484,883 USDT.',
      'Antarctic Wallet later confirmed an internal-systems hack and pledged full compensation from reserves, though users should send nothing to old deposit addresses.',
    ],
    body: [
      "Antarctic Wallet is a custodial crypto payment service: the company holds customers' private keys, users deposit to addresses the company controls, and its systems aggregate those funds into larger wallets. That model is convenient for payments. It also means that when the company's internal systems are compromised, customers cannot move their own balances while the service is offline.",
      "On 26 December, the first unauthorised transfers left the service's wallets at 04:59 UTC. Within about three minutes roughly $2.07 million had gone, and by the end of the first wave about $2.65 million had been taken from 105 company wallets across 11 blockchains, according to on-chain research firm Anceta Research. At 07:26 UTC the company posted on Telegram that the wallet was unavailable because of a technical failure and that user funds and data were \"completely safe\". Thirty-nine minutes later, at 08:05 UTC, a second wave began: 4,032 deposit addresses on TON were emptied of 484,883 USDT, nearly all within three minutes. Anceta's combined estimate is about $3.14 million; other trackers that counted fewer networks or missed the second wave put the total between about $2.4 million and $2.65 million. Three in four of the emptied deposit addresses held less than 100 USDT, and half held less than 14.",
      "The company admitted the hack at 11:12 UTC, more than six hours after the first theft, saying the cause was a hack of its internal systems, that servers had been shut down to restrict the attacker's access, and promising full compensation from reserve accounts. On 27 December it said service would return in stages, starting with log-ins and balance viewing, and reiterated that all user balances would be fully restored. The company has not published its own loss total, the number of affected users, or how the attackers entered its systems and were able to sign for thousands of deposit addresses. Whether that signing access has been fully revoked is also not public. Until the company says otherwise, the safe assumption for users is to send nothing to old Antarctic Wallet deposit addresses.",
    ],
    whyItMatters:
      'Two separate failures are visible here. The first is custodial architecture: if one internal compromise can sign for thousands of customer deposit addresses, the convenience of custody is carrying concentrated risk, and users deserve to know how keys are segregated and what limits exist. The second is communication. Telling users funds are "completely safe" before the incident is understood — while a second wave is still to come — destroys the trust a compensation pledge is meant to preserve. For readers, the lesson is to size custodial balances like spending money, not savings: keep payment-app balances small, move larger holdings to a wallet you control, and judge any custodial service by how it communicates during an incident, not only by its fees in quiet times.',
    category: 'Security',
    subcategory: 'Custody / Incidents',
    tags: ['Antarctic Wallet', 'custody', 'custodial wallet', 'incident response', 'TON'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-29T17:08:00Z',
    featured: false,
    status: 'published',
    confidence: 'Medium-High',
    editorialNote:
      'Two-wave timeline and amounts come from Anceta Research; Antarctic Wallet confirmed an internal-systems breach and pledged compensation without publishing its own loss figure.',
    featuredImageUrl: '/news/security/antarctic-wallet-hack-deposit-addresses-emptied.webp',
    featuredImageAlt: 'Conceptual illustration representing custodial wallet infrastructure breached across deposit addresses.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'Anceta Research — Antarctic Wallet Hack Traced, 4,032 Deposit Addresses Emptied', url: 'https://anceta.com/research/antarctic-wallet-hack-4032-customer-addresses-second-wave-traced' },
      { label: 'Cointelegraph — Christmas incident roundup (Antarctic Wallet section)', url: 'https://cointelegraph.com/news/no-merry-christmas-for-crypto-as-holiday-hacks-hit-record-high' },
    ],
    relatedSlugs: [
      'thirteen-crypto-projects-hacked-christmas-2026',
      'butter-network-old-token-approvals-drained-wallets',
      'brasil-bitcoin-hot-wallet-hack-deposits-kept-flowing',
    ],
  },
  {
    id: 'news-sec-singapore-tether-recovery',
    slug: 'singapore-police-tether-recover-stolen-usdt-six-hours',
    headline: 'Singapore Police and Tether Recovered 96% of a $4 Million Theft in Six Hours',
    seoTitle: 'Singapore Police and Tether Recovered 96% of a $4 Million Theft in Six Hours',
    metaDescription:
      'Singapore police and Tether recovered about 96% of a $4 million crypto theft within six hours of the report. How stablecoin freezes work, and their limits.',
    dek: 'Most crypto theft stories end with the money gone. This one is a reminder that speed of reporting can change the ending.',
    summary:
      "After a report on 25 November, Singapore's Cyber Command traced about $4 million in stolen crypto into a single USDT wallet and, working with Tether, recovered 3,837,149 USDT within six hours.",
    keyPoints: [
      'Following a 25 November report, Singapore Police Cyber Command and Tether recovered 3,837,149 USDT (~96% of ~$4M stolen) within six hours.',
      'Freeze, burn, and reissuance work only on issuer-controlled stablecoins sitting at an address when a lawful enforcement request lands.',
      'Tether’s cumulative figures (>380 agencies, >$7.4B frozen, ~$1.7B returned) are company-reported totals.',
    ],
    body: [
      "On 25 November, Singapore police received a report that unauthorised access to a cryptocurrency management system had resulted in the theft of approximately $4 million in digital assets. Officers from the Singapore Police Force's Cyber Command traced the stolen funds across several blockchain networks and wallets and established that the assets had been converted into USDT and consolidated into a single wallet. Working with Tether, authorities recovered 3,837,149 USDT within six hours of the initial report — approximately 96% of the victim's reported losses — preventing further movement of the funds. Tether announced the recovery on 24 December, and the Singapore Police Force acknowledged the collaboration in its own statement.",
      "The mechanism is specific to issuer-controlled stablecoins. USDT is issued by a company, and its contracts include a blacklist function: once an address is listed, the USDT there cannot be sent anywhere. Through freeze, burn and reissuance, the issuer can extinguish the balance at the thief's address and issue replacement tokens to the rightful owner or to law enforcement. Bitcoin has no equivalent switch, and neither does a token already swapped into assets without an issuer. Tether says it acts on lawful requests from law enforcement, which means the route to a freeze runs through a police report with legal process, not through a victim writing to the company directly.",
      "The Singapore case sits inside a much larger enforcement record, by Tether's own account. The company says it has worked with over 380 law enforcement agencies across 76 countries, supporting more than 3,360 investigations, and has frozen more than $7.4 billion in USDT linked primarily to fraud, theft and exchange hacks, with approximately $1.7 billion returned to rightful owners and law enforcement through reissuance. In 2026 alone, Tether says it froze more than $3.7 billion. Those cumulative figures are the company's, and the returned total includes tokens reissued to authorities as well as to victims, so they should not be read as a recovery rate for an individual case. The Singapore outcome depended on three things aligning: a fast report, funds consolidated into USDT in one wallet, and an issuer able to act within hours.",
    ],
    whyItMatters:
      'Recovery is the under-reported half of crypto security. If your funds are stolen, the first hours decide what is possible: report to police immediately with the destination addresses, transaction hashes and times in UTC, preserve records of the theft, and contact any exchange or issuer the funds touch through official channels. A freeze only catches stablecoins still sitting at an address when it lands, so every hour of delay shrinks the chance. The broader point for 2027 is structural: as more value moves through issuer-controlled stablecoins, the line between "irreversible crypto" and recoverable payments is becoming a design choice, with real benefits for victims and real questions about who can freeze whose money. Readers deserve both halves of that story.',
    category: 'Security',
    subcategory: 'Recovery / Enforcement',
    tags: ['Tether', 'USDT', 'Singapore Police', 'recovery', 'law enforcement', 'stablecoins'],
    author: 'Albert Gomez',
    publishedAt: '2026-12-29T12:04:00Z',
    featured: false,
    status: 'published',
    confidence: 'High',
    editorialNote:
      'High confidence for the Singapore recovery jointly acknowledged by Tether and the Singapore Police Force; cumulative freeze totals are attributed to Tether.',
    featuredImageUrl: '/news/security/singapore-police-tether-recover-stolen-usdt-six-hours.webp',
    featuredImageAlt: 'Conceptual illustration representing cross-chain tracing and freezing of stolen stablecoin funds.',
    imageCredit: 'Dropty / Albert Gomez',
    sources: [
      { label: 'Tether — Assists Singapore Police Force in Recovering $3.84M Within Six Hours', url: 'https://tether.io/news/tether-assists-singapore-police-force-in-recovering-3-84-million-in-stolen-cryptocurrency-within-six-hours/' },
      { label: 'PlainBTC — Report on the Singapore recovery', url: 'https://plainbtc.com/articles/singapore-police-tether-recover-3-84-million-stolen-usdt-six-hours-dec-2026' },
    ],
    relatedSlugs: [
      'address-poisoning-industrial-scale-lookalike-addresses',
      'crypto-theft-record-10-billion-2026-chainalysis',
    ],
  },
];
