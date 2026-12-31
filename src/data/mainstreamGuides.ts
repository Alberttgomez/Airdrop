import type { EditorialGuide } from './guidesData';

const EDITOR_NAME = 'Albert Gomez';

export const MAINSTREAM_GUIDES: EditorialGuide[] = [
  {
    slug: 'bitcoin-basics-what-it-is-how-it-works',
    path: '/guides/bitcoin-basics-what-it-is-how-it-works',
    group: 'Start Here',
    title: 'Bitcoin Basics: What It Is, How It Works, and Why People Hold It',
    shortTitle: 'Bitcoin Basics',
    dek: 'No company issues it, no bank holds it, and there will only ever be 21 million. Here is how Bitcoin actually works, in plain language.',
    description:
      'Bitcoin is digital money with a fixed supply, secured by a global network instead of a bank. This guide explains how it works, why people hold it, and the risks every new reader should understand first.',
    seoDescription:
      'What is Bitcoin and how does it work? A clear, hype-free guide to supply, mining, wallets, why people hold BTC, and the risks to understand before buying.',
    readTime: '8 min read',
    publishedAt: '2026-12-31T21:14:00Z',
    updatedAt: '2026-12-31T21:14:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/bitcoin-basics-what-it-is-how-it-works.webp',
    imageAlt:
      'A golden Bitcoin coin glowing above a dark network of connected nodes with lime-green light paths.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['Bitcoin', 'BTC', 'basics', 'blockchain', 'mining', 'halving', 'self-custody'],
    keyPoints: [
      'Bitcoin is a peer-to-peer digital currency that runs on a public ledger called a blockchain, maintained by thousands of independent computers.',
      'Its supply is capped at 21 million coins, released on a predictable schedule that halves roughly every four years.',
      'You do not need to buy a whole bitcoin; it divides into 100 million smaller units called satoshis.',
      'Holding bitcoin yourself means holding the private keys. That gives control and responsibility in equal measure.',
      'Bitcoin is volatile. Understanding how it works does not make it a safe or suitable investment for everyone.',
    ],
    relatedLinks: [
      { label: 'How to Buy and Store Bitcoin Safely', href: '/guides/how-to-buy-and-store-bitcoin-safely' },
      { label: 'Crypto Glossary', href: '/guides/crypto-glossary-essential-terms' },
      { label: 'Bitcoin News', href: '/news?category=Bitcoin' },
      { label: 'Live Markets', href: '/markets' },
    ],
    relatedProjectSlugs: [],
    sections: [
      {
        heading: 'What Bitcoin is',
        paragraphs: [
          'Bitcoin is digital money that can be sent from one person to another anywhere in the world without a bank or payment company in the middle. It was introduced in 2008 in a white paper published under the name Satoshi Nakamoto, and the network started running in January 2009. No company owns Bitcoin and no chief executive runs it. The rules are written in open-source software that anyone can inspect, and the network only accepts transactions that follow those rules.',
          "That design is the whole point. With a bank account, your balance is a record inside one company's database, and moving money means asking that company, and often several others, to update their records. With Bitcoin, the record is public and shared. Anyone can verify how many coins exist and where they moved, but moving coins requires a cryptographic signature that only the owner can produce.",
        ],
      },
      {
        heading: 'The blockchain, explained simply',
        paragraphs: [
          "Bitcoin's ledger is called a blockchain. Transactions are grouped into blocks, roughly one every ten minutes, and each new block references the one before it, forming a chain that stretches back to the first block in 2009. Thousands of computers around the world, called nodes, keep a full copy of this chain and check every transaction against the rules.",
          'Because so many independent copies exist, rewriting history is practically impossible. To change an old transaction, an attacker would have to redo all the work that secured every block after it, faster than the rest of the network adds new ones. That work is called mining.',
        ],
      },
      {
        heading: 'Mining and the 21 million cap',
        paragraphs: [
          'Miners compete to add the next block by performing enormous amounts of computation, a system called proof of work. The winner earns newly created bitcoin plus transaction fees. This reward is also how new coins enter circulation, and it is where the famous limit comes from: the reward halves roughly every four years in an event called the halving, so issuance slows over time until it reaches zero. The total supply approaches, but never exceeds, 21 million bitcoin.',
          'Two consequences matter for readers. First, nobody can print more bitcoin to dilute existing holders; changing the cap would require the whole network to adopt different rules, which the people who run nodes have consistently refused to do. Second, miners are paid to secure the network, and as the reward shrinks, transaction fees are expected to make up a growing share of that payment.',
        ],
      },
      {
        heading: 'Wallets, keys, and addresses',
        paragraphs: [
          'You do not hold bitcoin the way you hold cash in a drawer. The coins are entries on the blockchain; what you hold is a private key, a secret number that proves ownership and authorizes spending. A wallet is software, or a dedicated hardware device, that stores your keys and signs transactions for you.',
          'Most wallets give you a recovery phrase of 12 or 24 words. That phrase can regenerate your keys on any compatible wallet, which makes it both your backup and your biggest risk: anyone who learns those words can take the funds, and there is no password reset and no support desk that can reverse it. Our companion guide, How to Buy and Store Bitcoin Safely, covers this in detail.',
          'An address is the public counterpart you share to receive payments. Sharing an address is safe; sharing a private key or recovery phrase never is.',
        ],
      },
      {
        heading: 'Why people hold Bitcoin',
        paragraphs: [
          'People hold bitcoin for different reasons, and it helps to separate them. Some treat it as a long-term savings asset, betting that a fixed supply will hold value better than currencies whose supply grows. Some value the ability to move value across borders without permission, which matters most where banking is expensive, slow, or restricted. Some are speculating on price movements, which is a different activity from either of the above. And institutions, including public companies and the issuers of spot bitcoin ETFs, now hold it as part of treasuries and investment products.',
          'None of these reasons guarantees a profit. Bitcoin has repeatedly fallen more than half from its peaks, sometimes within months, and it can stay down for years. Scarcity explains why people are interested; it does not promise what the price will do next.',
        ],
      },
      {
        heading: 'Bitcoin versus other crypto assets',
        paragraphs: [
          'Bitcoin was the first cryptocurrency and remains the largest by market value. It does one thing, transfer and store value on a conservative, slow-changing network, and it does it with the longest track record. Other networks, such as Ethereum, add programmable contracts and applications, which brings different capabilities and different risks. Stablecoins are different again: tokens designed to track a currency like the US dollar. Dropty covers all of these, but they should not be confused with each other.',
        ],
      },
      {
        heading: 'Risks to understand before anything else',
        paragraphs: [
          "Volatility is the obvious one. Custody is the quieter one: coins left on an exchange depend on that company's solvency and security, while coins in self-custody depend entirely on your backup discipline. Scams are constant, from fake giveaways to impersonators promising to double deposits; no legitimate service will ever ask for your recovery phrase. Regulation and tax treatment vary by country and change over time, so local rules matter. Finally, transactions are irreversible: sending to a wrong address usually means the money is gone.",
          'Bitcoin is best understood as a new kind of money with old-fashioned trade-offs: fixed supply and open verification, in exchange for volatility and personal responsibility. If you go further, learn custody before size, start with amounts you can afford to lose entirely, and read our guide on buying and storing bitcoin safely before moving any funds.',
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: 'how-to-buy-and-store-bitcoin-safely',
    path: '/guides/how-to-buy-and-store-bitcoin-safely',
    group: 'Start Here',
    title: 'How to Buy and Store Bitcoin Safely',
    shortTitle: 'Buy & Store Bitcoin Safely',
    dek: 'The purchase takes minutes. The setup that protects it takes an afternoon, and it is the part that decides whether the coins are still yours in five years.',
    description:
      'Buying bitcoin is the easy part. Keeping it is where people lose money. A step-by-step guide to choosing where to buy, moving coins to your own wallet, and backing up your recovery phrase correctly.',
    seoDescription:
      'How to buy and store bitcoin safely: choose a reputable exchange, set up a hardware wallet, protect your recovery phrase, and avoid the mistakes that cost people their coins.',
    readTime: '9 min read',
    publishedAt: '2026-12-31T21:29:00Z',
    updatedAt: '2026-12-31T21:29:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/how-to-buy-and-store-bitcoin-safely.webp',
    imageAlt:
      'A hardware wallet and a steel recovery-phrase backup plate on a dark surface lit with lime-green light.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['Bitcoin', 'buy bitcoin', 'wallet', 'hardware wallet', 'seed phrase', 'self-custody', 'security'],
    isSafety: true,
    keyPoints: [
      'Buy only through a regulated, well-established exchange or broker available in your country, and enable two-factor authentication before depositing anything.',
      'Coins left on an exchange are an IOU from that company. For amounts that matter, move them to a wallet you control.',
      'A hardware wallet keeps private keys offline; your 12 or 24 word recovery phrase is the master key and must never be photographed, typed into a website, or stored in the cloud.',
      'Test with a small amount first, verify the address on the device screen, and test your backup restore before moving serious money.',
      'No legitimate service will ever ask for your recovery phrase. Anyone who does is stealing from you.',
    ],
    relatedLinks: [
      { label: 'Bitcoin Basics', href: '/guides/bitcoin-basics-what-it-is-how-it-works' },
      { label: 'Wallet Safety Checklist', href: '/guides/wallet-safety-checklist' },
      { label: 'Spot Fake Airdrops & Drainers', href: '/guides/spot-fake-airdrops-and-drainers' },
      { label: 'Security News', href: '/news?category=Security' },
    ],
    relatedProjectSlugs: [],
    sections: [
      {
        heading: 'Step 1: Decide how you will hold it before you buy',
        paragraphs: [
          'There are three common ways to hold bitcoin, and the right choice depends on amount and confidence. Leaving coins on an exchange is convenient and is how most people start, but you are trusting that company with custody, and exchange failures have wiped out customers before. A software wallet on your phone gives you control of the keys and suits small, spending amounts. A hardware wallet, a dedicated device that keeps keys offline and signs transactions on the device itself, is the standard for savings.',
          'A practical pattern many holders use is both: a small amount in a phone wallet for convenience, savings in a hardware wallet, and nothing meaningful left on an exchange longer than needed.',
        ],
      },
      {
        heading: 'Step 2: Choose where to buy',
        paragraphs: [
          'Use an exchange or broker that is regulated or licensed where you live, has operated for years, publishes proof of reserves or audited financials where available, and lets you withdraw to your own wallet. Be wary of platforms that promise guaranteed returns, pressure you to deposit quickly, or contact you first through social media; those are hallmarks of fraud, not of legitimate businesses.',
          'Before depositing, secure the account: a unique password stored in a password manager, two-factor authentication with an authenticator app or security key rather than SMS where possible, and withdrawal address allow-listing if the platform offers it. Check the fees and the spread, the difference between buy and sell prices, because the spread is often the real cost.',
          'You do not need to buy a whole bitcoin. Purchases can be for small amounts, and many people buy a fixed amount on a schedule rather than trying to time the market. That is a personal decision, not a recommendation; bitcoin can fall sharply and stay down.',
        ],
      },
      {
        heading: 'Step 3: Set up a hardware wallet correctly',
        paragraphs: [
          'Buy the device directly from the manufacturer or an authorized reseller, never second-hand and never from a marketplace seller you cannot verify. A genuine device generates a new recovery phrase on its own screen during setup. If a device arrives with a phrase already printed on a card, it is a scam: do not use it.',
          "Update the firmware through the manufacturer's official app before generating keys. Then write the 12 or 24 words down by hand, in order, exactly as shown, and complete the device's verification step. Set a strong PIN that you do not reuse elsewhere.",
        ],
      },
      {
        heading: 'Step 4: Back up the recovery phrase like it is the money, because it is',
        paragraphs: [
          'The recovery phrase can recreate your wallet on any compatible device. Whoever has the words has the coins, from anywhere in the world, irreversibly. The rules have not changed in a decade:',
        ],
        bullets: [
          'Never photograph or screenshot the phrase.',
          'Never type it into a website, a notes app, an email, a cloud document, a password manager you share, or an AI chat.',
          'Never read it aloud on a call or enter it to "verify", "validate", or "unlock" anything. No legitimate process requires this.',
          'Do write it offline, ideally stamped or engraved into stainless steel that survives fire and water, and keep two copies in separate locations.',
          'Do not split the phrase in halves across locations; that weakens security. If you want redundancy without a single point of failure, look at multisignature setups once the basics are solid.',
        ],
      },
      {
        heading: 'Step 5: Test, then move',
        paragraphs: [
          "Send a small test amount from the exchange to your wallet first. Confirm the receiving address on the hardware wallet's own screen, not only on your computer, because malware can swap addresses on a compromised machine. Wait for the transaction to confirm, then, before moving the rest, test your backup: reset a spare device, or the same device if you are confident, restore from your written phrase, and confirm the test balance reappears. Only then move larger amounts, in tranches if that helps you stay careful.",
          'Remember that bitcoin transactions cannot be reversed. Wrong network, wrong address, or a copied address altered by malware usually means permanent loss. Slow is safe.',
        ],
      },
      {
        heading: 'Ongoing habits',
        paragraphs: [
          'Keep firmware and wallet software updated through official channels only. Bookmark the sites you use instead of clicking links in messages. Treat every unsolicited offer, giveaway, and "support agent" as hostile until proven otherwise; our guides on fake airdrops, drainers, and wallet safety go deeper. Review your setup once a year: backups still readable, locations still secure, instructions still findable by the person who would need them.',
          'Safe bitcoin ownership is mostly boring discipline: a reputable place to buy, keys offline, a recovery phrase that exists only offline in two places, and small tests before big moves. Do those things and you have removed the ways most people actually lose coins, which are rarely hacks of Bitcoin itself and almost always mistakes or scams around it.',
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: 'crypto-etfs-explained',
    path: '/guides/crypto-etfs-explained',
    group: 'Bitcoin & Markets',
    title: 'Crypto ETFs Explained: What They Are and How They Differ From Holding Coins',
    shortTitle: 'Crypto ETFs Explained',
    dek: 'Same price exposure, completely different ownership. Understanding that difference is the whole guide.',
    description:
      'A spot crypto ETF lets you buy bitcoin or ether exposure in a normal brokerage account, without wallets or private keys. Here is how these products work, what they cost, and what you give up versus holding coins yourself.',
    seoDescription:
      'Crypto ETFs explained: how spot bitcoin and ether ETFs work, who holds the coins, what fees cost over time, and how ETF shares differ from holding crypto in your own wallet.',
    readTime: '8 min read',
    publishedAt: '2026-12-31T21:41:00Z',
    updatedAt: '2026-12-31T21:41:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/crypto-etfs-explained.webp',
    imageAlt:
      'Glowing crypto coins flowing into a glass fund vault between dark financial towers with lime-green light.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['ETF', 'Bitcoin ETF', 'Ether ETF', 'spot ETF', 'institutions', 'custody', 'fees'],
    keyPoints: [
      'A spot crypto ETF (technically often an exchange-traded product, or ETP) holds actual bitcoin or ether with a professional custodian and issues shares that trade on a stock exchange.',
      'You buy shares through a brokerage account. You never hold private keys and you cannot withdraw coins.',
      'Large firms called authorized participants create and redeem shares in big blocks, which keeps the share price close to the value of the coins behind it.',
      "The sponsor charges an annual fee taken from the fund's assets, so each share slowly represents slightly less crypto over time.",
      'An ETF removes wallet and custody hassle, but adds counterparty layers and removes the ability to use, move, or self-custody the asset.',
    ],
    relatedLinks: [
      { label: 'Bitcoin Basics', href: '/guides/bitcoin-basics-what-it-is-how-it-works' },
      { label: 'How to Buy and Store Bitcoin Safely', href: '/guides/how-to-buy-and-store-bitcoin-safely' },
      { label: 'Bitcoin News', href: '/news?category=Bitcoin' },
      { label: 'Funding & Investments News', href: '/news?category=Funding%20and%20Investments' },
      { label: 'Live Markets', href: '/markets' },
    ],
    relatedProjectSlugs: [],
    sections: [
      {
        heading: 'What a crypto ETF actually is',
        paragraphs: [
          'When people say "bitcoin ETF" today, they usually mean a spot product: a trust that buys and holds real bitcoin, stored with a custodian, and issues shares representing a slice of those holdings minus fees. In the United States, the Securities and Exchange Commission approved the listing of the first spot bitcoin exchange-traded products on 10 January 2024, and spot ether products followed. Strictly, many of these are structured as grantor trusts rather than funds registered under the Investment Company Act of 1940, which means some protections that apply to mutual funds and most ETFs do not apply in the same way. The prospectus for each product describes its exact structure, and it is worth reading before buying.',
          'Spot is the key word. Earlier products held bitcoin futures contracts, which track the price indirectly and carry their own costs. A spot product holds the asset itself.',
        ],
      },
      {
        heading: 'Who does what',
        paragraphs: [
          'Four roles make the product work. The sponsor creates and markets the fund and charges the annual fee. The custodian, typically a regulated crypto custody firm, holds the coins, mostly in offline cold storage with layered key controls. The administrator calculates the net asset value, the value of the holdings minus fees and liabilities, usually once a day using a benchmark price. Authorized participants, large broker-dealers, create and redeem shares in large blocks called baskets.',
          'You, the investor, never deal with the fund directly. You buy and sell shares on the exchange through your broker, like any stock.',
        ],
      },
      {
        heading: 'Why the price tracks the coin',
        paragraphs: [
          "If demand pushes the share price above the value of the bitcoin behind it, an authorized participant can deliver cash or bitcoin to the trust, receive new shares, and sell them, pushing the price back down toward value. If shares trade below value, the participant buys shares and redeems them. This arbitrage keeps the market price close to the underlying value, though the SEC's investor bulletin notes that prices can still deviate, especially in stressed markets. Since July 2025, US regulators have permitted in-kind creations and redemptions for crypto products, meaning authorized participants can deliver and receive the coins directly rather than only cash.",
        ],
      },
      {
        heading: 'What it costs',
        paragraphs: [
          "The sponsor fee is an annual percentage of assets, accrued daily and paid out of the trust's holdings. Because the trust earns no income, each fee payment reduces the amount of crypto behind each share, so a share tends to lag the coin's price slightly over long periods. Fees differ by issuer and change over time, including temporary waivers, so check the current prospectus rather than relying on launch-era numbers. You also pay your broker's normal trading costs and the bid-ask spread, and taxes depend on your country and account type.",
        ],
      },
      {
        heading: 'ETF shares versus holding coins yourself',
        paragraphs: [
          'The trade-off is convenience against control. With an ETF, there is no wallet to set up, no recovery phrase to protect, and the position sits inside existing brokerage or retirement accounts with familiar statements and tax reporting. In exchange, you cannot withdraw bitcoin, send it, spend it, stake it yourself, or use it in any application; you own a security that references coins held by others, and you depend on the sponsor, custodian, and market structure working as described.',
          'Holding coins in your own wallet reverses that: full control and portability, and full responsibility for keys, backups, and scam avoidance. Neither is automatically better. They solve different problems, and some people use both for different purposes.',
        ],
      },
      {
        heading: 'Risks that do not go away',
        paragraphs: [
          "An ETF does not reduce bitcoin's volatility; shares fall when bitcoin falls. It adds product-specific risks: fees compounding quietly, possible premiums or discounts to underlying value, custodian concentration, and regulatory change. Staking features in some ether products, where offered, add their own terms and risks that must be read in the prospectus. And as with any investment, past performance says nothing reliable about the future.",
          'A spot crypto ETF is best understood as rented exposure: professional custody and brokerage convenience, paid for with an annual fee and the surrender of direct ownership. If what you want is price exposure inside existing accounts, that can be a reasonable tool. If what you want is to actually hold and use the asset, only your own wallet does that, and our buying and storage guide is the place to start.',
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: 'crypto-glossary-essential-terms',
    path: '/guides/crypto-glossary-essential-terms',
    group: 'Glossary',
    title: 'Crypto Glossary: The Terms Every Reader Needs',
    shortTitle: 'Crypto Glossary',
    dek: 'Bookmark this page. Every term below is defined the way Dropty uses it, without hype and without assuming you already know the jargon.',
    description:
      'Airdrop, drainer, staking, TVL, seed phrase: crypto has its own language, and scammers exploit the confusion. Clear, plain-language definitions of the terms Dropty readers meet most.',
    seoDescription:
      'Crypto glossary with clear definitions: airdrop, blockchain, DeFi, drainer, ETF, halving, private key, seed phrase, staking, stablecoin, testnet, TVL and more.',
    readTime: '10 min read',
    publishedAt: '2026-12-31T21:53:00Z',
    updatedAt: '2026-12-31T21:53:00Z',
    editor: EDITOR_NAME,
    imageUrl: '/research/crypto-glossary-essential-terms.webp',
    imageAlt:
      'An open book whose pages transform into glowing network nodes and coins on a dark background with lime-green light.',
    imageCredit: 'Dropty / Albert Gomez',
    tags: ['glossary', 'definitions', 'crypto terms', 'beginners', 'airdrop', 'staking', 'DeFi'],
    keyPoints: [
      'If a term is used to rush you, confuse you, or make you skip verification, treat that as a warning sign, not a reason to act.',
      '"Verified" on Dropty means we checked the listing against official sources; it never means a reward is guaranteed.',
      'Your seed phrase is your money. No definition in crypto matters more than that one.',
    ],
    relatedLinks: [
      { label: 'Bitcoin Basics', href: '/guides/bitcoin-basics-what-it-is-how-it-works' },
      { label: 'How Airdrops Work', href: '/how-airdrops-work' },
      { label: 'Spot Fake Airdrops & Drainers', href: '/guides/spot-fake-airdrops-and-drainers' },
      { label: 'All Crypto News', href: '/news' },
    ],
    relatedProjectSlugs: [],
    sections: [
      {
        heading: 'Essential Terms (A – L)',
        paragraphs: [],
        bullets: [
          'Address — The public identifier you share to receive crypto, like an account number. Sharing an address is safe; it cannot be used to take funds.',
          'Airdrop — A distribution of tokens to a set of wallets, often rewarding early users, testers, or holders of another asset. Many rumored airdrops are speculative until the project confirms them officially.',
          'Altcoin — Any cryptocurrency other than bitcoin. A loose label, not a quality judgment.',
          'Authorized participant (AP) — A large broker-dealer allowed to create and redeem ETF shares in big blocks, keeping the share price close to the value of the underlying asset.',
          'Blockchain — A public, append-only ledger of transactions grouped into blocks, copied across many independent computers so no single party controls the record.',
          'Bridge — A tool that moves assets or messages between different blockchains. Bridges have historically been frequent hack targets; verify official links before using one.',
          'Cold storage / cold wallet — Keeping private keys offline, for example on a hardware wallet, so internet-based malware cannot reach them.',
          'Custody — Who holds the private keys. Exchange custody means a company holds them for you; self-custody means you hold them yourself, with full responsibility.',
          'DAO — Decentralized autonomous organization: a group that coordinates through token-based voting and smart contracts. In practice, power is often less decentralized than the name suggests.',
          'DeFi — Decentralized finance: lending, trading, and other financial services run by smart contracts instead of companies. "Decentralized" describes the design goal; actual control varies by protocol.',
          'DEX — Decentralized exchange: a trading venue where swaps happen through smart contracts and users keep custody of their funds, unlike a centralized exchange that holds deposits.',
          'Drainer — Malicious software or a fake website that tricks you into signing a transaction or approval that empties your wallet. The signature looks routine; the effect is theft.',
          'ETF / ETP — Exchange-traded fund/product. A spot crypto ETF holds actual coins with a custodian and issues shares traded on a stock exchange. You own shares, not coins.',
          'Gas fee — The fee paid to a network to process a transaction, most associated with Ethereum and similar chains. Fees rise when the network is busy.',
          'Halving — The roughly four-yearly event where bitcoin\'s mining reward is cut in half, slowing new supply toward the 21 million cap.',
          'Hardware wallet — A dedicated device that stores private keys offline and signs transactions on the device screen, so a compromised computer cannot extract the keys.',
          'Hot wallet — A wallet connected to the internet, such as a phone or browser wallet. Convenient for small amounts, riskier for savings.',
          'Layer 1 (L1) — A base blockchain, such as Bitcoin or Ethereum, that settles its own transactions.',
          'Layer 2 (L2) — A network built on top of a Layer 1 to make transactions faster or cheaper, while relying on the base chain for security. Examples include rollups on Ethereum.',
          'Liquidity pool — Funds deposited into a smart contract so others can trade or borrow against them. Providers earn fees and take on risks, including smart-contract bugs and impermanent loss.',
        ],
      },
      {
        heading: 'Essential Terms (M – Y)',
        paragraphs: [],
        bullets: [
          'Mainnet — The live, real-value version of a blockchain network, as opposed to a testnet.',
          "Mining — The proof-of-work process where computers compete to add blocks and secure networks like Bitcoin, earning newly issued coins and fees.",
          'Multisig (multi-signature) — A wallet requiring several keys to approve a transaction, for example 2 of 3, removing the single point of failure of one key.',
          'NFT — Non-fungible token: a unique token representing a specific item or right, unlike interchangeable coins. Most have little or no resale market.',
          'Node — A computer running a blockchain\'s software, keeping a copy of the ledger and checking transactions against the rules.',
          'Points — Off-chain scores projects award for activity, sometimes hinting at a future token. Points are not tokens, have no guaranteed value, and may never convert into anything.',
          'Private key — The secret number that authorizes spending from an address. Whoever has it controls the funds. Never share it.',
          'Proof of stake (PoS) — A system where validators lock up (stake) coins to secure the network and earn rewards, instead of mining with computation. Ethereum uses proof of stake.',
          'Proof of work (PoW) — A system where miners expend computation to add blocks and secure the network. Bitcoin uses proof of work.',
          'Retroactive airdrop — Tokens distributed for past activity, such as having used a protocol before a snapshot date, rather than for tasks announced in advance.',
          'Rollup — A Layer 2 design that bundles many transactions and posts compressed proof or data to the base chain.',
          'RWA (real-world assets) — Tokenized versions of off-chain assets such as Treasury bills, funds, or commodities. The token is only as good as the legal and custody structure behind it.',
          'Seed phrase / recovery phrase — The 12 or 24 words that can regenerate a wallet\'s keys. It is the master key to the funds: never photograph it, type it into a website, or share it with anyone.',
          'Slippage — The difference between the price you expect and the price a trade actually executes at, common in thin or fast markets.',
          'Smart contract — A program stored on a blockchain that executes automatically when conditions are met. It can hold and move funds, which makes bugs and exploits costly.',
          'Snapshot — A record of balances or activity at a specific block or time, often used to decide airdrop eligibility.',
          'Stablecoin — A token designed to track a stable value, usually one US dollar. Designs differ: cash-and-Treasury backed, crypto-collateralized, or algorithmic, with very different risk profiles.',
          'Staking — Locking coins to help secure a proof-of-stake network or protocol in exchange for rewards. Rewards are not guaranteed, lockups and slashing penalties may apply, and the coin\'s price can still fall.',
          'Testnet — A test version of a blockchain using worthless coins, where developers and users try features safely. Testnet activity sometimes counts toward future airdrops, sometimes not.',
          'Token generation event (TGE) — The moment a project\'s token is created and begins distribution or trading.',
          'TVL (total value locked) — The value of assets deposited in a DeFi protocol. A size indicator, not a safety guarantee; TVL can fall fast in a crisis.',
          'Validator — A participant who stakes coins and performs the work of confirming transactions and blocks in proof-of-stake networks.',
          'Wallet — Software or hardware that stores private keys and signs transactions. The coins themselves always live on the blockchain.',
          'Whitelist / allowlist — A list of addresses approved for a mint, sale, or airdrop. Being whitelisted is not an endorsement of the project.',
          'Yield — Return earned from lending, staking, or providing liquidity, usually quoted as an annualized rate. High yield always implies high risk, even when marketing omits that part.',
        ],
      },
      {
        heading: 'Using This Glossary',
        paragraphs: [
          'Crypto vocabulary is not complicated once each term is tied to what actually happens to your money. When a project, post, or stranger uses words you cannot define, slow down, look the term up here, and verify against official sources before signing or sending anything.',
        ],
      },
    ],
    faqs: [],
  },
];
