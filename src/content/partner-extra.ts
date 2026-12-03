import type { FaqItem } from "@/components/inner/Faq";

// Copy taken from the live Partner Program pages (https://www.pipze.com/forex-partner-program/*).
// Fixed: "Vantage" left in the IB e-book copy, "GCapitalise", "ourCPA", "theCPA" and the duplicated
// "Earn as They Trade" step on Invite & Earn.
const SITE = "https://www.pipze.com";
const BASE = "/forex-partner-program";

export const partnerPaths = {
  index: BASE,
  overview: `${BASE}/overview`,
  affiliate: `${BASE}/affiliate-program`,
  ib: `${BASE}/introducing-broker`,
  checklist: `${BASE}/checklist`,
  ebook: `${BASE}/ebook`,
  helpCenter: `${BASE}/help-center`,
  contact: `${BASE}/contact-us`,
  about: `${BASE}/about-us`,
  invite: `${BASE}/invite-earn`,
  marketingTools: `${BASE}/marketing-tools`,
  news: `${BASE}/news-events`,
  newsMore: `${BASE}/news-events/view-more`,
};

export const partnerContact = {
  email: "partnerships@pipze.com",
  emailHref: "mailto:partnerships@pipze.com",
  phone: "+1 7195639171",
  office: "Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia",
};

/* ---------- /forex-partner-program (landing) ---------- */

export const partnerLanding = {
  heroText: "Join the Pipze Partner Program to expand your IB business and start earning more.",
  join: "Start your journey as an Introducing Broker (IB) with Pipze today.",
  partners: "20,000+",
  earnIntro: "You earn part of the trading cost that clients are paying to the platform. When your friend refers someone new, you earn even more.",
  whoIs:
    "Pipze is a global, multi-asset CFD broker offering clients access to a nimble and powerful service for CFD trading on Forex, Indices, Stocks, Commodities, ETFs and Bonds. We aim to help our valued clients grow their earnings, with a focus on offering competitive and industry-leading commissions via our partnership programs.",
};

export const earningFeatures = [
  "Unparalleled Commissions And Rewards System",
  "Transparent And Comprehensive Performance Analytics",
  "Quick Payouts And Withdrawals",
  "Optimized Marketing Materials In Multiple Languages",
  "Award Winning Multi-Asset Broker",
  "Partner Loyalty Program",
];

export const dashboardFeatures = [
  { title: "All-in-One Trading Dashboard", text: "Effortlessly manage your trades, performance metrics, portfolio, and reports all in one powerful platform." },
  { title: "Smarter Performance Tracking", text: "Get real-time tracking of your trading performance with intelligent analytics and detailed insights." },
  { title: "Actionable Portfolio Insight", text: "Discover exactly what's driving your results with clear, data-backed insights into your trading behavior." },
  { title: "Global Access, Anytime", text: "Access your trading data on any device, from anywhere in the world, whenever you need it." },
];

// Hub cards: each text is the hero line of the linked live page.
export const partnerDirectory = [
  { title: "CPA Affiliate Program", text: "Join one of the highest earning CPA programs in the industry.", href: partnerPaths.affiliate },
  { title: "Introducing Broker", text: "Join the Pipze IB Program today, which offers one of the most competitive forex IB rebates in the industry.", href: partnerPaths.ib },
  { title: "Invite & Earn", text: "Turn your connections into commissions with Pipze's Invite-a-Friend Program.", href: partnerPaths.invite },
  { title: "Marketing Tools", text: "Conversion-optimised affiliate marketing resources, creative assets, and marketing support.", href: partnerPaths.marketingTools },
  { title: "Partner Checklist", text: "Our style guide for logos, brand names, promotion messages and disclaimers.", href: partnerPaths.checklist },
  { title: "IB e-Book", text: "Your journey as an Introducing Broker starts here with Pipze's ultimate e-book guide.", href: partnerPaths.ebook },
  { title: "News & Events", text: "Daily trading articles and partner updates from the Pipze team.", href: partnerPaths.news },
  { title: "Help Center", text: "Everything you need to know about Pipze, Security, and Support.", href: partnerPaths.helpCenter },
];

// Shared by the landing page and Marketing Tools (same list on both live pages).
export const partnerFaqs: FaqItem[] = [
  {
    q: "What is a Forex Trading Account?",
    a: "A Forex trading account allows you to buy and sell currencies and other financial instruments. At Pipze, we offer different account types tailored to suit both beginners and experienced traders.",
  },
  {
    q: "How do I open a trading account with Pipze?",
    a: 'To open a trading account with Pipze, simply click on the "Open Account" button on our website, fill in the registration form, and verify your identity. Once your account is verified, you can start trading immediately.',
  },
  {
    q: "What is the minimum deposit required to start trading?",
    a: "The minimum deposit to start trading with Pipze is just $100 for most account types. We believe in giving you the flexibility to start small and scale your trades as you grow.",
  },
  {
    q: "What platforms can I use to trade?",
    a: "At Pipze, you can trade using the MetaTrader 5 (MT5) platform, WebTrader, or our Mobile App. These platforms provide powerful tools for analysis, risk management, and trade execution.",
  },
  {
    q: "Can I trade on mobile?",
    a: "Yes, with our Pipze Mobile App, you can trade anywhere, anytime. Stay updated with real-time market news and execute trades quickly from your smartphone or tablet.",
  },
  {
    q: "What instruments can I trade on Pipze?",
    a: "You can trade over 1,000+ instruments, including Forex, Commodities, Indices, Cryptocurrencies, and more. Our platform provides access to a wide variety of markets to diversify your portfolio.",
  },
  {
    q: "What are spreads and how do they work?",
    a: "A spread is the difference between the buy and sell price of an instrument. Pipze offers competitive spreads starting from 0.0 pips, helping you trade at the lowest possible cost.",
  },
  {
    q: "Is my money safe with Pipze?",
    a: "Yes, we prioritize security and use enterprise-grade encryption technology along with rigorous compliance standards to ensure that your funds and personal information are always protected.",
  },
  {
    q: "Do you offer educational resources for beginners?",
    a: "Yes, we offer free educational materials through our Academy. From video tutorials to webinars, we provide resources to help you improve your trading skills.",
  },
  {
    q: "What is leverage and how does it work?",
    a: "Leverage allows you to control larger positions with a smaller deposit. At Pipze, we offer leverage up to 1:500, enabling you to maximize your potential profits while managing your risk.",
  },
  {
    q: "How do I withdraw funds from my trading account?",
    a: "To withdraw funds, simply log into your account, go to the withdrawals section, and select your preferred payment method. Withdrawals are processed quickly to ensure you have access to your funds.",
  },
  {
    q: "What are the trading hours?",
    a: "Forex markets are open 24/5 (Monday to Friday). You can trade whenever the markets are active, depending on the instruments you are trading.",
  },
  {
    q: "Do you offer customer support?",
    a: "Yes, Pipze delivers comprehensive customer support through live chat, email, and phone. Our professional team is available to assist you with any questions or concerns you may have.",
  },
  {
    q: "What are the fees for withdrawing funds?",
    a: "We offer no withdrawal fees for most payment methods. However, fees may apply depending on the payment provider or method you choose.",
  },
];

/* ---------- /affiliate-program ---------- */

export const affiliate = {
  heroText: "Join one of the highest earning CPA programs in the industry.",
  howItWorks:
    "The Pipze CPA Affiliate Program is designed to derive earnings from every qualified client you refer to Pipze, while enjoying the benefits of a proper CPA management system.",
  audienceIntro: "Pipze CPA Affiliate Program best suits those with a strong online presence, including:",
  audience: [
    "Lead Generators",
    "Business and Social Media Influencers",
    "Website Owners – Finance and Trading Comparison Websites",
    "SEO Professionals",
    "Trading Educators",
  ],
  benefits: [
    { prefix: "Up to", value: "$800*", label: "CPA" },
    { prefix: "Access to the", value: "CellXpert", label: "Platform" },
    { prefix: "Offer Clients", value: "1,000+", label: "Tradable Instruments" },
    { prefix: "Fast and easy", value: "CPA", label: "Withdrawals" },
    { prefix: "Access to Higher", value: "Conversion", label: "Landing Pages and Banners" },
    { prefix: "Multi-lingual", value: "24/5", label: "Customer Support" },
  ],
  condition: "$500 minimal deposit and 2 lots of FX, Gold, Silver, Oil, BTC/USD, ETHLTC, ETHBCH or 20 lots of ETH/USD, Indices & etc. traded",
  // Monthly qualified accounts → payout, one column per CPA level shown on the live table.
  tiers: ["01 – 29", "30 – 49", "50+"],
  levels: [
    { cpa: "$600", payouts: ["$600 CPA Commissions", "$600 CPA Commissions + $3,000 Monthly Bonus^", "$600 CPA Commissions + $10,000 Monthly Bonus^"] },
    { cpa: "$400", payouts: ["$400 CPA Commissions", "$400 CPA Commissions + $3,000 Monthly Bonus^", "$400 CPA Commissions + $10,000 Monthly Bonus^"] },
    { cpa: "$300", payouts: ["$300 CPA Commissions", "$300 CPA Commissions + $3,000 Monthly Bonus^", "$300 CPA Commissions + $10,000 Monthly Bonus^"] },
    { cpa: "$100", payouts: ["$100 CPA Commissions", "$100 CPA Commissions", "$100 CPA Commissions"] },
  ],
  footnotes: [
    "* $800 CPA is achieved on the condition that an affiliate brings in 50 QFTDs within a calendar month and that the net average deposits are a minimum of 2.5 times the CPA commissions owed in that month. E.g. Based on 50 QFTDs: CPA owed for the month 50 QFTDs × $600 = $30,000. Total net deposits: $75,000 minimum to trigger the $10,000 bonus. Total monthly payment: $30,000 + $10,000 bonus = $40,000. Total CPA: $40,000 total CPA commission / 50 QFTDs = $800 CPA.",
    "^ The monthly bonus is only applicable to affiliates whose monthly net deposits are a minimum of 2.5 times their monthly CPA commission total.",
  ],
  bannedCountries:
    "Afghanistan, American Samoa, Albania, Belarus, Bermuda, Bosnia And Herzegovina, Burundi, Canada, Central African Republic, China, Crimea, Cuba, Democratic Republic of the Congo, Eritrea, Former Federal Republic of Yugoslavia, Guam, Iran, Iraq, ISIL (Da'esh) & Al-Qaida & The Taliban, Romania, Haiti, Liberia, Nicaragua, Tunisia, Ukraine, Lebanon, Libya, Mali, Montenegro, Myanmar, North Korea, Puerto Rico, Republic of Guinea, Republic of Guinea-Bissau, Sierra Leone, Singapore, Sevastopol, Somalia, South Sudan, Sudan, Syria, United States of America, United States Virgin Islands, Venezuela, Yemen, and Zimbabwe.",
  calculatorText: "Use the slider to calculate the average monthly income you can make as our CPA affiliate partner, based on the number of clients you bring in.",
  topEarners: [
    { id: "**470", amount: "$618,601" },
    { id: "**207", amount: "$109,700" },
    { id: "**043", amount: "$71,700" },
    { id: "**764", amount: "$68,100" },
    { id: "**281", amount: "$65,057" },
    { id: "**222", amount: "$54,850" },
    { id: "**931", amount: "$53,750" },
    { id: "**008", amount: "$47,900" },
    { id: "**527", amount: "$46,437" },
    { id: "**052", amount: "$42,025" },
  ],
};

// Live slider: 1–400 clients at $600 per client.
export const cpaCalculator = {
  min: 1,
  max: 400,
  initial: 1,
  perClient: 600,
  ticks: [1, 100, 200, 300, 400],
  notices: [
    "The income indicator is calculated for reference;",
    "The average of the total statistics is used;",
    "The data may differ from the metrics in your account.",
  ],
};

/* ---------- /checklist ---------- */

export const checklist = {
  heroText: "Join the Pipze IB Program today, which offers one of the most competitive forex IB rebates in the industry.",
  topics: ["Our Style Guide", "Commissions", "Restrictions", "Approval", "Achieving More With Us"],
  logo: "Pick black, white, or other soft and contrasting colours for the background. Leave some free space around it. Don't scale or tilt the logo. Just post it as it is, and if it does not fit in, scale it proportionally.",
  brandName: {
    text: "We constantly fight fraudsters who try to copycat our services. Usually, they are not attentive to how they spell PipzeFX brand names. If you do it right, you will sound more trustworthy.",
    pairs: [
      { right: "PipzeFX", wrong: "PipzeFx · Pipze fx · PIPZEFx" },
      { right: "PipzeFX Copytrading", wrong: "PipzeFX CopyTrade" },
      { right: "The PipzeFX Trading App", wrong: "Pipzefx trade app" },
    ],
  },
  promotion: {
    text: "We provide completely transparent services worldwide. That is why we do not promise clients instant earnings or endless profit. Use our recommended wording to attract potential customers.",
    pairs: [
      { right: "Earn money...", wrong: "Win money..." },
      { right: "Make the most efficient and profitable decisions", wrong: "Make easy money" },
      { right: "Trade with confidence by applying PipzeFX's daily analysis", wrong: "I bought a car after one month of trading with PipzeFX" },
      { right: "Take advantage of the lowest spreads in the industry", wrong: "No need to take a loan — trade with PipzeFX and get rich" },
      { right: "Earn extra at your preferred time — in our trading app", wrong: "Quit your job and start trading" },
      { right: "Increase your potential profit by applying PipzeFX's bonus to your every deposit", wrong: "Invest $100, and you will have $150. PipzeFX will cover!" },
    ],
  },
  urls: "Many companies try to copycat our services. Do not register any domain names that include the PipzeFX brand names or their variations, lest you look like one of the scammers.",
  disclaimers: {
    text: "We entered into an agreement and became business partners, both free to take independent decisions. We do not hire you, and you do not hire us. You should disclose your websites and social media accounts are not owned or operated by PipzeFX. To do that, use one of the following disclaimers:",
    social: ["This page is not owned or operated by PipzeFX", "This page is owned and operated by an official partner of PipzeFX"],
    website:
      "This site is part of the official PipzeFX IB program. Our refID is ( ... ). Don't fall for the tricks of fraudsters trying to copycat the PipzeFX services. You can check the authenticity of this site with PipzeFX Customer Support. Please note that all payments are processed only through the official website, PipzeFX Trading App, and PipzeFX Copytrading App.",
  },
};

/* ---------- /ebook ---------- */

export const ibEbook = {
  heroText: "Your journey as an Introducing Broker starts here with Pipze's ultimate e-book guide.",
  uncover: [
    {
      title: "Understand what an Introducing Broker (IB) is",
      text: "An Introducing Broker program is designed to provide individuals with a strong trader audience the opportunity to generate consistent earnings from their clients' trading activities.",
    },
    {
      title: "Dive deep into the forex industry",
      text: "Discover the most liquid financial market. Understand how the forex market influences IBs and how this industry provides a lucrative opportunity.",
    },
    {
      title: "Explore all the marketing tools you'll get access to as an IB",
      text: "Find out what it means to become an IB with Pipze in today's fast-paced digital environment. Discover the advantage of having the right marketing support and learn how to maximise its potential to capture greater earnings.",
    },
  ],
  sneakPeek: ["What it takes to succeed as an IB", "How to stay ahead and navigate the forex industry", "Uncovering multiple tools IBs can tap on"],
  closing: "Let this e-book be your stepping stone to becoming a successful Introducing Broker. Download the free e-book today.",
};

/* ---------- /help-center ---------- */

export const helpCenter = {
  categories: ["Getting Started", "Accounts", "Funds", "Trading Knowledge", "Platforms", "Promotions", "Pipze", "Partnership"],
  intro: "Everything you need to know about Pipze, Security, and Support.",
  groups: [
    {
      title: "About Pipze",
      questions: [
        "Who is Pipze?",
        "Who regulates Pipze?",
        "What does Pipze offer?",
        "What are the working hours of the Pipze Support Team?",
        "Where are Pipze trading servers located?",
      ],
    },
    {
      title: "Security & Funds Protection",
      questions: [
        "What is a security authenticator device (2FA)?",
        "How do I add the security authenticator device?",
        "Why am I unable to add a security authenticator device?",
        "How do I modify my authenticator device when I change phone?",
        "How to enhance account security on the Pipze app?",
        "How does Pipze manage my personal data?",
      ],
    },
    {
      title: "Support & Resources",
      questions: [
        "What if a client is linked to the wrong partner code?",
        "Can I switch to another partner program?",
        "What support is available for new affiliates?",
        "Can I receive support in multiple languages?",
      ],
    },
  ],
  featured: {
    q: "Who is Pipze?",
    a: "Pipze is a global forex broker providing trading services to clients worldwide, offering access to Forex, Commodities, Indices, Cryptocurrencies, and Shares with competitive spreads and swift execution.",
  },
  liveHelpCenter: `${SITE}/help-center`,
};

/* ---------- /contact-us ---------- */

export const contactPage = {
  heroText: "Our Account Managers are readily available to assist you with your queries.",
  assistance: "Get in touch with us using the method that suits you best. Our team is here to assist you 24/5 with any questions or concerns you may have.",
  question: `If you have any questions or enquiries, contact us at ${partnerContact.email} and one of our Account Managers will get back to you soon.`,
};

/* ---------- /about-us ---------- */

export const aboutPartner = {
  heroText: "Grow your business with Pipze Partners and enjoy unrivalled earning potential.",
  whoWeAre: [
    "The Pipze team has been in the Forex industry for over 5+ years. This experience has allowed us to build a rock-solid trading platform and brand which you can trust.",
    "Our Pipze ecosystem is not just a place for you to trade financial assets, but also a place for you to learn, explore and connect with other like-minded traders.",
    "At Pipze, we hold ourselves to the highest regulatory and security standards so you can trade through us with absolute peace of mind.",
  ],
  webTrading: "Let us guide you through our newest addition to the pipze.com platform suite with a series of video guides.",
  programs: [
    "Since its inception, Pipze partners has grown into one of the largest and most rewarding partnership programs in the industry. Each month, we pay out an increasing amount of CPA and rebates to our huge network of successful Affiliate Partners and Introducing Brokers (IBs) from across the globe.",
    "We pride ourselves in our ability to become the broker of choice for institutional and retail traders. We also provide customised solutions for institutional traders, including hedge funds, family offices, banks, brokers, and asset managers.",
  ],
  stats: [
    { prefix: "More than", value: "$3M", label: "In Monthly Payouts" },
    { prefix: "Community of", value: "20,000+", label: "Affiliates and IBs" },
    { prefix: "Up to", value: "15", label: "Languages Supported" },
    { prefix: "More than", value: "1,500 BN", label: "Monthly Traded Volume" },
  ],
  whyBecome:
    "It's time to partner with a market leader. Join an ever-growing number of Affiliates and IBs to claim your share of industry-leading CPA payouts and IB rebates today.",
  ready: [
    "With Pipze Market Limited, you don't just trade — you grow.",
    "You learn, improve, explore, and connect with a global community of people just like you: curious, driven, and ready to make their mark in the markets.",
  ],
};

/* ---------- /invite-earn ---------- */

export const inviteEarn = {
  title: "Earn More by Simply Sharing Pipze with Your Friends!",
  heroText: "Are you ready to turn your connections into commissions? With Pipze's Invite-a-Friend Program, you can earn real rewards every time your referred friends trade.",
  perLot: "$1",
  steps: [
    { title: "Open Your Pipze Account", text: "If you haven't already, sign up for a Pipze account and get access to your unique referral link inside your personal dashboard." },
    { title: "Share Your Referral Link", text: "Send your link via Telegram, Instagram, Facebook, or anywhere you connect with your friends." },
    { title: "Earn as They Trade", text: "Get $1 USD per standard lot traded by each friend you refer. The more they trade, the more you earn!" },
  ],
  friendBonus: "Each of your referred friends receives a one-time 100% deposit bonus to kickstart their trading journey with double the power!",
  terms: [
    "All Pipze clients can join the program unless already enrolled as an IB (Introducing Broker).",
    "Commissions are valid on all Pipze platforms.",
    "Self-referrals or referrals of close relatives are strictly prohibited.",
    "Pipze may suspend accounts engaging in fraudulent behavior.",
  ],
  commissionWhen: [
    "Opens an account through your unique referral link",
    "Places trades that last at least 180 seconds",
    "Makes trades with a minimum of 30 points (3 pips) movement",
    "Does not use partial close or multiple close methods",
  ],
  shareChannels: ["Telegram", "Instagram", "Facebook"],
  alreadyShared: "You can take it further. Become a Pipze Introducing Broker (IB) and build your own client base for even bigger commissions!",
};

/* ---------- /marketing-tools ---------- */

export const marketingTools = {
  heroText: "Partner with us to gain exclusive access to our conversion-optimised affiliate marketing resources, creative assets, and marketing support.",
  intro: [
    "As our valued partner, you'll have exclusive access to our bank of top-converting forex affiliate marketing tools and creative assets, which are constantly updated to stay ahead of the latest trends.",
    "Our landing pages and digital banners are easily accessible through CellXpert and the Pipze IB Portal, allowing you to launch campaigns quickly and efficiently.",
  ],
  tools: [
    { key: "banners", title: "Digital Banners", text: "Leverage our brand reputation with our suite of HTML5 and static banners, across a variety of formats and sizes." },
    { key: "landing", title: "Landing Page", text: "Gain traffic and convert leads with our professionally-designed range of promotional landing pages to boost your conversions." },
    { key: "brand", title: "Brand Leverage", text: "Capitalise on the renowned Pipze reputation with a range of logo formats and branded material, such as videos and brochures." },
  ] as const,
  supportText:
    "Thinking about meeting the needs of our partners, Pipze added affiliate marketing support to our benefits package. Boost the results of your campaigns with specialised support in key communication channels.",
  support: ["Content Marketing", "Social Media Support", "Ad Management Tips (Google, FB, IG Ads)", "Production of Promotional Materials"],
};

/* ---------- /news-events ---------- */

export type PartnerArticle = { title: string; excerpt: string; href: string };

// Order as listed on https://www.pipze.com/forex-partner-program/news-events/view-more/daily_trading.
export const partnerArticles: PartnerArticle[] = [
  {
    title: "Why Consistency Matters More Than Big Profits",
    excerpt: "Chasing big profits in forex trading feels exciting, but the real secret of long-term success is consistency.",
    href: `${SITE}/why-consistency-matters-more-than-big-profits`,
  },
  {
    title: "How Big Institutions Manipulate the Forex Market (The Truth)",
    excerpt: "Big banks and institutions control most of the forex market liquidity. This guide reveals how institutional traders influence the market.",
    href: `${SITE}/how-big-institutions-manipulate-forex-market`,
  },
  {
    title: "ECN Account in Latin America 2026: Brazil, Mexico, Peru & Regional Forex Statistics (with Pipze)",
    excerpt: "Latin America is emerging as a powerful region in global Forex trading, with growing adoption of ECN accounts across Brazil and beyond.",
    href: `${SITE}/ecn-account-latin-america-2026-brazil-mexico-peru`,
  },
  {
    title: "How Pipze's Instant Payout System Gives IBs Complete Financial Freedom",
    excerpt: "A fast, flexible, and transparent payout system is one of the most important features for any IB. Pipze provides instant payouts.",
    href: `${SITE}/how-pipzes-instant-payout-system-gives-ibs-complete-financial-freedom`,
  },
  {
    title: "Why Premium Support Makes Pipze the Best Broker Choice for IBs and Their Clients",
    excerpt: "Premium support plays a major role in IB growth. Pipze provides 24×7 dedicated manager support and instant client onboarding.",
    href: `${SITE}/why-premium-support-makes-pipze-the-best-broker-choice-for-ibs-and-their-clients`,
  },
  {
    title: "Why Pipze Is the Most Powerful and High-Paying IB Program in the Forex Industry",
    excerpt: "The Pipze IB Program stands out as one of the highest-paying and most transparent partner systems, with lifetime commissions.",
    href: `${SITE}/why-pipze-is-the-most-powerful-and-high-paying-ib-program-in-the-forex-industry`,
  },
];
