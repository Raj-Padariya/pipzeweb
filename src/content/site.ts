const SITE = "https://www.pipze.com";

export const links = {
  home: SITE,
  register: "https://my.pipze.com/register",
  login: "https://my.pipze.com/login",
  clientTrading: "https://my.pipze.com/trading",
  funded: "https://pipzefunded.com/register",
  whatsapp: "https://wa.me/971542467717",
  pipproApp: "https://play.google.com/store/apps/details?id=com.pippro.app&pcampaignid=web_share",
  mt5Ios: "https://download.mql5.com/cdn/mobile/mt5/ios?server=PipzeMarket-Server",
  mt5Android: "https://download.terminal.free/cdn/mobile/mt5/android?server=PipzeMarket-Server",
  pipzeAiApp: "https://play.google.com/store/apps/details?id=com.pipzeai.pipzeapp&pcampaignid=web_share",
  mt5Apk:
    "https://download.terminal.free/cdn/web/metaquotes.software.corp/mt5/metatrader5.apk?utm_source=www.metatrader5.com&utm_campaign=install.metaquotes",
  scratchAndWin: `${SITE}/forex-promotions/scratch-and-win`,
  scratchTerms: `${SITE}/forex-promotions/scratch-and-win-terms`,
  tradeAndWin: `${SITE}/forex-promotions/trade-and-win`,
  depositBonus: `${SITE}/forex-promotions/deposit-bonus`,
  tradeAndWinStart: `${SITE}/login`,
  helpCenter: `${SITE}/help-center`,
  faq: `${SITE}/faq`,
  demo: "/forex-trading-accounts/demo-trade",
  webTrader: "https://webtrade.pipze.com/terminal",
  mt5Windows: "https://download.terminal.free/cdn/web/pipze.market.limited/mt5/pipzemarket5setup.exe",
  mt5Mac: "https://download.terminal.free/cdn/web/metaquotes.ltd/mt5/MetaTrader5.pkg.zip?utm_source=support.metaquotes.net&utm_campaign=download.mt5.macos",
  riskDisclosure: `${SITE}/risk-disclosure`,
  legalDocuments: `${SITE}/legal-document`,
  phone: "tel:+17195639171",
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=support@pipze.com",
} as const;

export type NavItem = { label: string; desc: string; href: string; badge?: string };
export type NavGroup = { label: string; href: string; columns: { title?: string; items: NavItem[] }[] };

export const nav: NavGroup[] = [
  {
    label: "About Trading",
    href: "/forex-trading/overview",
    columns: [
      {
        title: "Trading",
        items: [
          { label: "Overview", desc: "Access 1,000+ CFDs across global markets", href: "/forex-trading/overview" },
          { label: "All Trading Instrument", desc: "Explore diverse assets tailored to your strategy", href: "/forex-trading/instruments" },
          { label: "Market", desc: "Real-time insights into every market", href: "/forex-markets" },
          { label: "Trading Account", desc: "Flexible account types for every trader", href: "/forex-trading-accounts/overview" },
          { label: "Trading fees", desc: "Transparent spreads, zero surprises", href: "/forex-trading-fees/spreads" },
          { label: "Deposit and Withdraw", desc: "Secure and instant transactions", href: "/forex-deposits-withdrawals" },
        ],
      },
      {
        title: "Markets",
        items: [
          { label: "Forex", desc: "Access 1,000+ CFDs across global markets", href: "/forex-markets/currency-pairs" },
          { label: "Indices", desc: "Trade global stock indices in one click", href: "/forex-markets/indices" },
          { label: "Commodities", desc: "Gold, oil, silver & more", href: "/forex-markets/commodities" },
          { label: "Gold Trading", desc: "XAU/USD Explained", href: "/gold-trading-in-forex-XAUUSD" },
          { label: "Shares CFD", desc: "Trade popular global stocks as CFDs", href: "/forex-markets/shares" },
        ],
      },
      {
        title: "Accounts",
        items: [
          { label: "Standard", desc: "Zero commission with ultra-tight spreads", href: "/forex-trading-accounts/standard" },
          { label: "Zero Spread", desc: "Access 1,000+ CFDs across global markets", href: "/forex-trading-accounts/zero-spread" },
          { label: "Ecn", desc: "Institutional-grade pricing with low latency", href: "/forex-trading-accounts/ecn" },
          { label: "Swap Free account", desc: "Sharia-compliant, interest-free trading", href: "/forex-trading-accounts/swap-free" },
          { label: "Cent account", desc: "Start small, learn big", href: "/forex-trading-accounts/cent" },
          { label: "Demo account", desc: "Practice risk-free with virtual funds", href: "/forex-trading-accounts/demo-trade" },
        ],
      },
      {
        title: "Fees & Funding",
        items: [
          { label: "Spreads", desc: "Tight spreads starting from 0.0 pips", href: "/forex-trading-fees/spreads" },
          { label: "Commission", desc: "Access 1,000+ CFDs across global markets", href: "/forex-trading-fees/commission" },
          { label: "Swap rates", desc: "Overnight financing made clear", href: "/forex-trading-fees/swap-rates" },
          { label: "Trading calculator", desc: "Calculate your trading costs instantly", href: "/forex-trading-fees/calculator" },
          { label: "Deposit overview", desc: "Hassle-free deposits & withdrawals", href: "/forex-deposits-withdrawals" },
          { label: "Payment option", desc: "Multiple global and local payment methods", href: "/forex-deposits-withdrawals/payment-options" },
          { label: "Negative balance protection", desc: "Trade with peace of mind", href: "/forex-deposits-withdrawals/negative-balance-protection" },
          { label: "Fund security", desc: "Your funds, always protected", href: "/forex-deposits-withdrawals/funds-security" },
          { label: "Why choose pipze", desc: "Trusted platform, global reach", href: "/forex-deposits-withdrawals/why-choose-pipze" },
        ],
      },
    ],
  },
  {
    label: "Platform",
    href: "/forex-trading-platforms/overview",
    columns: [
      {
        items: [
          { label: "Overview", desc: "Trade on Pipze's powerful MT5 platform — anytime, anywhere, on any device.", href: "/forex-trading-platforms/overview" },
          { label: "MT5 Forex Broker", desc: "Experience the world's most advanced multi-asset platform", href: "/mt5-forex-broker" },
          { label: "Copy Trading", desc: "Copy, trade, and earn in one tap", href: "/forex-trading-platforms/copy-trading", badge: "Popular" },
          { label: "Pipze mobile app", desc: "Trade on Pipze's powerful MT5 platform — anytime, anywhere, on any device.", href: "/forex-trading-platforms/app" },
          { label: "New Pipze Web Trade", desc: "Advanced web-based trading platform", href: "/forex-trading-platforms/web-trade-vp" },
        ],
      },
      {
        items: [
          { label: "MT5 Android", desc: "Trade on the go with full mobility", href: "/forex-trading-platforms/android" },
          { label: "MT5 iOS", desc: "Seamless trading from your iPhone or iPad", href: "/forex-trading-platforms/ios" },
          { label: "MT5 Web Platform", desc: "No downloads, just trading — straight from your browser", href: "/forex-trading-platforms/web-trading" },
          { label: "MT5 Windows", desc: "Professional trading on your desktop", href: "/forex-trading-platforms/windows" },
          { label: "MT5 Mac OS", desc: "Optimized MT5 for your Mac", href: "/forex-trading-platforms/mac" },
          { label: "Demo Account", desc: "Practice risk-free with virtual funds", href: "/forex-trading-platforms/demo-account" },
        ],
      },
    ],
  },
  {
    label: "Academy",
    href: "/forex-academy",
    columns: [
      {
        items: [
          { label: "Overview", desc: "Access 1,000+ CFDs across global markets", href: "/forex-academy" },
          { label: "eBooks", desc: "Download expert trading guides", href: "/forex-academy/ebooks" },
          { label: "News & Blog", desc: "Stay ahead with market insights", href: "/forex-academy/news-events" },
          { label: "Terminology", desc: "Master the language of trading", href: "/forex-academy/terminology" },
          { label: "Courses", desc: "Structured learning for all levels", href: "/forex-academy/courses" },
          { label: "Webinars", desc: "Live sessions with market experts", href: "/forex-academy/webinars" },
        ],
      },
    ],
  },
  {
    label: "Market Analysis",
    href: "/forex-market-analysis",
    columns: [
      {
        items: [
          { label: "Overview", desc: "Access 1,000+ CFDs across global markets", href: "/forex-market-analysis" },
          { label: "Economic Calendar", desc: "Track major global events in real time", href: `${SITE}/forex-market-analysis/calendar` },
          { label: "News and Analysis", desc: "Expert insights at your fingertips", href: "/forex-market-analysis/news" },
          { label: "Trading Signal", desc: "Daily trade ideas from our analysts", href: "/forex-market-analysis/signals" },
          { label: "Profit Calculator", desc: "Instantly estimate trade outcomes", href: `${SITE}/forex-market-analysis/calculator` },
        ],
      },
      {
        items: [
          { label: "Margin Calculator", desc: "Work out the required margin for your position size", href: `${SITE}/forex-trading-platforms/margin-calculator` },
          { label: "Pip Calculator", desc: "Calculate pip value and exposure for any trade", href: `${SITE}/forex-trading-platforms/pip-calculator` },
          { label: "Trading Calculator", desc: "Calculate margin, pip value, swaps, and profit/loss", href: `${SITE}/forex-trading-platforms/trading-calculator` },
          { label: "World Clock", desc: "Track live forex session times and region overlap", href: `${SITE}/forex-trading-platforms/world-clock` },
        ],
      },
    ],
  },
  {
    label: "Partner Program",
    href: "/forex-partner-program/pipze-overview",
    columns: [
      {
        items: [
          { label: "Overview", desc: "Access 1,000+ CFDs across global markets", href: "/forex-partner-program/pipze-overview" },
          { label: "Introducing Broker", desc: "Earn commissions by referring clients", href: "/forex-partner-program/introducing-broker" },
          { label: "Switch Bonus Promotion", desc: "CPA & hybrid commission structures", href: "/forex-partner-program/switch-bonus-promotions" },
          { label: "Marketing Support", desc: "CPA & hybrid commission structures", href: "/forex-partner-program/marketing-supports" },
        ],
      },
    ],
  },
  {
    label: "Promotion",
    href: `${SITE}/forex-promotions/overview`,
    columns: [
      {
        items: [
          { label: "Trade & Win", desc: "Win iPhones, MacBooks, cash & vouchers", href: `${SITE}/forex-promotions/trade-and-win`, badge: "New" },
          { label: "100% Deposit Bonus", desc: "Get extra credit on every deposit", href: `${SITE}/forex-promotions/deposit-bonus`, badge: "New" },
          { label: "Scratch and Win", desc: "Scratch cards for instant prizes", href: `${SITE}/forex-promotions/scratch-and-win`, badge: "New" },
          { label: "Refer a Friend", desc: "Invite and earn together", href: `${SITE}/forex-promotions/refer-a-friend` },
        ],
      },
    ],
  },
  {
    label: "About",
    href: `${SITE}/about-us`,
    columns: [
      {
        items: [
          { label: "Overview", desc: "Access 1,000+ CFDs across global markets", href: `${SITE}/about-us` },
          { label: "Why Pipze?", desc: "Built for traders who demand more", href: `${SITE}/why-pipze` },
          { label: "Careers", desc: "Join our team — explore open positions across 30+ countries.", href: `${SITE}/careers` },
          { label: "Contact Us", desc: "Reach out anytime, we're here to help", href: `${SITE}/contact` },
          { label: "Help Center", desc: "Find answers, fast", href: `${SITE}/help-center` },
          { label: "FAQ", desc: "Get instant clarity on accounts, platforms, deposits, and more.", href: `${SITE}/faq` },
        ],
      },
    ],
  },
];

export const instruments = [
  {
    title: "Currency Exchange Trading",
    icon: "/images/inst-currency.svg",
    text: "Trade 120+ global currency pairs including majors, minors, and exotics all with 0.0 pip spreads, fast execution, and full transparency. Experience the power of true STP trading in the world's largest financial market.",
  },
  {
    title: "Global Indices",
    icon: "/images/inst-indices.svg",
    text: "Trade major global indices like US30, NASDAQ100, and GER40 with ultra-fast execution and tight spreads.",
  },
  {
    title: "Metals",
    icon: "/images/inst-metals.svg",
    text: "Trade gold (XAUUSD) and silver (XAGUSD) with Pipze from just 0.01 lot. Precious metals are ideal for portfolio diversification and a safe haven in uncertain markets.",
  },
  {
    title: "Energies",
    icon: "/images/inst-energies.svg",
    text: "Fuel your trading journey by accessing the dynamic energy markets. Trade WTI Crude, Brent Crude, Natural Gas, and more all in one powerful platform.",
  },
  {
    title: "CFD Futures",
    icon: "/images/inst-futures.svg",
    text: "Trade global futures contracts on indices, commodities, and more without owning the underlying asset. With Pipze, enjoy flexible leverage, real-time pricing, and fast execution on a secure STP platform.",
  },
  {
    title: "Cryptocurrency",
    icon: "/images/inst-crypto.svg",
    text: "Trade popular cryptocurrencies like Bitcoin, Ethereum, and more 24/7. Enjoy fast execution, tight spreads, and full control over your crypto portfolio with Pipze.",
  },
];

export const prizes = [
  { label: "Thailand · 450 lots", art: "thailand" },
  { label: "$1,000 Voucher", art: "voucher-1000" },
  { label: "Pipze Cap", art: "cap" },
  { label: "Polo T-Shirt", art: "polo" },
  { label: "$100 Voucher", art: "voucher-100" },
  { label: "Goa · 250 lots", art: "goa" },
] as const;

export const stpFeatures = [
  { title: "Direct Market Access", text: "Your trades go straight to the market no middleman involved.", icon: "/images/stp-direct.svg" },
  { title: "Fast & Smooth Execution", text: "Trades are placed quickly, with less delay or slippage.", icon: "/images/stp-fast.svg" },
  { title: "Better Pricing & Low Spreads", text: "Better Pricing & Low Spreads", icon: "/images/stp-pricing.svg" },
];

export const startSteps = [
  { title: "Sign Up", text: "Your trades go straight to the market no middleman involved.", icon: "/images/step-signup.png" },
  { title: "Verify", text: "Upload KYC documents and get verified quickly", icon: "/images/step-verify.png" },
  { title: "Deposit", text: "Fund your account with secure and fast payment options", icon: "/images/step-deposit.png" },
  { title: "Trade", text: "Access 120+ instruments on MT5 with real-time execution", icon: "/images/step-trade.png" },
];

export type AccountType = {
  name: string;
  tagline: string;
  recommended?: boolean;
  specs: [string, string][];
};

const sharedInstruments = "Forex, Metals, Energies, Indices, Shares";

export const accounts: AccountType[] = [
  {
    name: "Standard",
    tagline: "Trade with top forex brokers offering spreads from 1.4 pips.",
    specs: [
      ["Minimum Deposits", "$50"], ["Spread", "From 1.4"], ["Commission", "No Commission"], ["Maximum Leverage", "1:500"],
      ["Instruments", sharedInstruments], ["Minimum Lot Size", "0.01"], ["Maximum Lot Size", "200 (Day) / 60 (Night)"],
      ["Max Open Positions", "Unlimited"], ["Hedged Margin", "0%"], ["Margin Call", "50%"], ["Stop Out Level", "30% (varies by asset)"],
      ["Order Execution", "Market"], ["Swap-Free Option", "14 days free"],
    ],
  },
  {
    name: "Pro",
    tagline: "Trade with top forex brokers offering spreads from 0.8 pips.",
    recommended: true,
    specs: [
      ["Minimum Deposits", "$500"], ["Spread", "0.8"], ["Commission", "No Commission"], ["Maximum Leverage", "1:500"],
      ["Instruments", sharedInstruments], ["Minimum Lot Size", "0.01"], ["Maximum Lot Size", "200 (Day) / 60 (Night)"],
      ["Max Open Positions", "Unlimited"], ["Hedged Margin", "0%"], ["Margin Call", "50%"], ["Stop Out Level", "30% (varies by asset)"],
      ["Order Execution", "Instant / Market"], ["Swap-Free Option", "14 days free"],
    ],
  },
  {
    name: "ECN",
    tagline: "Trade with top forex brokers offering spreads from 0.0 pips.",
    specs: [
      ["Minimum Deposits", "$1000"], ["Spread", "From 0.0"], ["Commission", "From $7.00 per lot"], ["Maximum Leverage", "1:400"],
      ["Instruments", sharedInstruments], ["Minimum Lot Size", "0.01"], ["Maximum Lot Size", "200 (Day) / 60 (Night)"],
      ["Max Open Positions", "Unlimited"], ["Hedged Margin", "0%"], ["Margin Call", "50%"], ["Stop Out Level", "30% (varies by asset)"],
      ["Order Execution", "Instant / Market"], ["Swap-Free Option", "14 days free"],
    ],
  },
  {
    name: "CENT",
    tagline: "Trade with top forex brokers offering spreads from 1.2 pips.",
    specs: [
      ["Minimum Deposits", "$50"], ["Spread", "From 1.2"], ["Commission", "No Commission"], ["Maximum Leverage", "1:200"],
      ["Instruments", sharedInstruments], ["Minimum Lot Size", "0.01"], ["Maximum Lot Size", "200 (Day) / 60 (Night)"],
      ["Max Open Positions", "Unlimited"], ["Hedged Margin", "0%"], ["Margin Call", "50%"], ["Stop Out Level", "30% (varies by asset)"],
      ["Order Execution", "Market"], ["Swap-Free Option", "14 days free"],
    ],
  },
  {
    name: "Swap-Free",
    tagline: "Trade with top forex brokers offering spreads from 1.5 pips.",
    specs: [
      ["Minimum Deposits", "$5000"], ["Spread", "From 1.5"], ["Commission", "No Commission"], ["Maximum Leverage", "1:500"],
      ["Instruments", sharedInstruments], ["Minimum Lot Size", "0.01"], ["Maximum Lot Size", "100 (Day) / 30 (Night)"],
      ["Max Open Positions", "200"], ["Hedged Margin", "0%"], ["Margin Call", "50%"], ["Stop Out Level", "30% (varies by asset)"],
      ["Order Execution", "Market"], ["Swap-Free Option", "Available"],
    ],
  },
  {
    name: "Zero Spread",
    tagline: "Trade with top forex brokers offering spreads from 1.5 pips.",
    specs: [
      ["Minimum Deposits", "$5000"], ["Spread", "From 0.0"], ["Commission", "$24.00 per lot"], ["Maximum Leverage", "1:500"],
      ["Instruments", sharedInstruments], ["Minimum Lot Size", "0.01"], ["Maximum Lot Size", "100 (Day) / 30 (Night)"],
      ["Max Open Positions", "200"], ["Hedged Margin", "0%"], ["Margin Call", "50%"], ["Stop Out Level", "30% (varies by asset)"],
      ["Order Execution", "Market"], ["Swap-Free Option", "14 Days Free"],
    ],
  },
];

export const whyChoose = [
  { title: "Spreads Start from 0.0 Pips", text: "Enjoy ultra-tight spreads and cost-efficient trading on every order." },
  { title: "Fast withdrawal and deposit", text: "Experience smooth and secure fund transfers with zero delays." },
  { title: "Deep liquidity", text: "Trade confidently with access to deep global liquidity and stable pricing." },
  { title: "Fast order execution", text: "Benefit from real-time execution with minimal slippage and latency." },
  { title: "No Dealing Desk", text: "100% transparent trading with direct STP execution no broker interference." },
  { title: "Negative Balance Protection", text: "Your losses never go beyond your deposit trade with peace of mind." },
  { title: "World-Class Customer Service", text: "Our expert support team is available 24/7 to assist you instantly." },
  { title: "99.9% Client Satisfaction", text: "Thousands of traders trust Pipze for its reliability and performance." },
].map((item, i) => ({ ...item, icon: `/images/why-${i + 1}.png` }));

export const liquidityProviders = Array.from({ length: 11 }, (_, i) => `/images/lp-${i + 1}.png`);

export const securityPoints = [
  "At Pipze, client funds are kept in segregated accounts with top-tier banks.",
  "We follow strict regulatory compliance and AML/KYC protocols.",
  "Negative Balance Protection ensures you never lose more than your deposit.",
  "Real-time fund monitoring provides full transparency and peace of mind.",
  "Your capital is always safe, secure, and accessible with Pipze.",
];

export const accountSteps = [
  { title: "Register", text: "Quick and easy account opening process." },
  { title: "Fund", text: "Fund your trading account with an extensive choice of deposit methods." },
  { title: "Trade", text: "Trade with spreads starting as low as 0.0 and gain access to over 1,000+ CFD instruments." },
];

type FooterLink = { label: string; href: string };
export const footerColumns: { title: string; href?: string; links: FooterLink[] }[] = [
  {
    title: "About Trading",
    href: "/forex-trading/overview",
    links: [
      { label: "Overview", href: "/forex-trading/overview" },
      { label: "All Trading Instrument", href: "/forex-trading/instruments" },
      { label: "Market", href: "/forex-markets" },
      { label: "Forex", href: "/forex-markets/currency-pairs" },
      { label: "Indices", href: "/forex-markets/indices" },
      { label: "Commodities", href: "/forex-markets/commodities" },
      { label: "Gold Trading", href: "/gold-trading-in-forex-XAUUSD" },
      { label: "Shares CFD", href: "/forex-markets/shares" },
    ],
  },
  {
    title: "Trading Fees",
    href: "/forex-trading-fees/spreads",
    links: [
      { label: "Spreads", href: "/forex-trading-fees/spreads" },
      { label: "Commission", href: "/forex-trading-fees/commission" },
      { label: "Swap rates", href: "/forex-trading-fees/swap-rates" },
      { label: "Trading calculator", href: "/forex-trading-fees/calculator" },
    ],
  },
  {
    title: "Trading Account",
    href: "/forex-trading-accounts/overview",
    links: [
      { label: "Standard", href: "/forex-trading-accounts/standard" },
      { label: "Zero Spread", href: "/forex-trading-accounts/zero-spread" },
      { label: "Ecn", href: "/forex-trading-accounts/ecn" },
      { label: "Swap Free account", href: "/forex-trading-accounts/swap-free" },
      { label: "Cent account", href: "/forex-trading-accounts/cent" },
      { label: "Demo account", href: "/forex-trading-accounts/demo-trade" },
    ],
  },
  {
    title: "Deposit And Withdraw",
    href: "/forex-deposits-withdrawals",
    links: [
      { label: "Overview", href: "/forex-deposits-withdrawals" },
      { label: "Payment option", href: "/forex-deposits-withdrawals/payment-options" },
      { label: "Negative balance protection", href: "/forex-deposits-withdrawals/negative-balance-protection" },
      { label: "Fund security", href: "/forex-deposits-withdrawals/funds-security" },
      { label: "Why choose pipze", href: "/forex-deposits-withdrawals/why-choose-pipze" },
    ],
  },
  {
    title: "Platforms",
    href: "/forex-trading-platforms/overview",
    links: [
      { label: "Overview", href: "/forex-trading-platforms/overview" },
      { label: "MT5 Forex Broker", href: "/mt5-forex-broker" },
      { label: "Copy Trading", href: "/forex-trading-platforms/copy-trading" },
      { label: "Pipze mobile app", href: "/forex-trading-platforms/app" },
      { label: "MT5 Android", href: "/forex-trading-platforms/android" },
      { label: "MT5 iOS", href: "/forex-trading-platforms/ios" },
      { label: "MT5 Web Platform", href: "/forex-trading-platforms/web-trading" },
      { label: "New Pipze Web Trade", href: "/forex-trading-platforms/web-trade-vp" },
      { label: "MT5 Windows", href: "/forex-trading-platforms/windows" },
      { label: "MT5 Mac OS", href: "/forex-trading-platforms/mac" },
      { label: "Demo Account", href: "/forex-trading-platforms/demo-account" },
    ],
  },
  {
    title: "Academy",
    href: "/forex-academy",
    links: [
      { label: "Overview", href: "/forex-academy" },
      { label: "eBooks", href: "/forex-academy/ebooks" },
      { label: "News & Blog", href: "/forex-academy/news-events" },
      { label: "Terminology", href: "/forex-academy/terminology" },
      { label: "Courses", href: "/forex-academy/courses" },
      { label: "Webinars", href: "/forex-academy/webinars" },
    ],
  },
  {
    title: "Market Analysis",
    href: `${SITE}/forex-market-analysis`,
    links: [
      { label: "Overview", href: `${SITE}/forex-market-analysis` },
      { label: "Economic Calendar", href: `${SITE}/forex-market-analysis/calendar` },
      { label: "News and Analysis", href: `${SITE}/forex-market-analysis/news` },
      { label: "Trading Signal", href: `${SITE}/forex-market-analysis/signals` },
      { label: "Profit Calculator", href: `${SITE}/forex-market-analysis/calculator` },
      { label: "Margin Calculator", href: `${SITE}/forex-trading-platforms/margin-calculator` },
      { label: "Pip Calculator", href: `${SITE}/forex-trading-platforms/pip-calculator` },
      { label: "Trading Calculator", href: `${SITE}/forex-trading-platforms/trading-calculator` },
      { label: "World Clock", href: `${SITE}/forex-trading-platforms/world-clock` },
    ],
  },
  {
    title: "Partner Program",
    href: "/forex-partner-program/pipze-overview",
    links: [
      { label: "Overview", href: "/forex-partner-program/pipze-overview" },
      { label: "Introducing Broker", href: "/forex-partner-program/introducing-broker" },
      { label: "Switch Bonus Promotion", href: "/forex-partner-program/switch-bonus-promotions" },
      { label: "Marketing Support", href: "/forex-partner-program/marketing-supports" },
    ],
  },
  {
    title: "Promotion",
    href: `${SITE}/forex-promotions/overview`,
    links: [
      { label: "Trade & Win", href: `${SITE}/forex-promotions/trade-and-win` },
      { label: "100% Deposit Bonus", href: `${SITE}/forex-promotions/deposit-bonus` },
      { label: "Scratch and Win", href: `${SITE}/forex-promotions/scratch-and-win` },
      { label: "Refer a Friend", href: `${SITE}/forex-promotions/refer-a-friend` },
      { label: "Pipze Rewards", href: `${SITE}/forex-promotions/reward` },
    ],
  },
  {
    title: "About",
    href: `${SITE}/about-us`,
    links: [
      { label: "Overview", href: `${SITE}/about-us` },
      { label: "Why Pipze?", href: `${SITE}/why-pipze` },
      { label: "Careers", href: `${SITE}/careers` },
      { label: "Contact Us", href: `${SITE}/contact` },
      { label: "Help Center", href: `${SITE}/help-center` },
      { label: "FAQ", href: `${SITE}/faq` },
    ],
  },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/pipzeofficial/" },
  { label: "Instagram", href: "https://www.instagram.com/pipze.world/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCfvFl2whJu7imv2nmPSGjAA" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/pipzeglobal/" },
  { label: "Pinterest", href: "https://www.pinterest.com/pipzemarket/" },
  { label: "X", href: "https://x.com/IndiaPipze" },
] as const;

export const legalLinks: FooterLink[] = [
  { label: "All Legal Documents", href: `${SITE}/legal-document` },
  { label: "Privacy Policy", href: `${SITE}/privacy-policy` },
  { label: "Data Protection Notice", href: `${SITE}/data-protection-notice` },
  { label: "AML Policy", href: `${SITE}/aml-policy` },
  { label: "KYC Policy", href: `${SITE}/kyc-policy` },
  { label: "Client Agreement", href: `${SITE}/client-agreement` },
  { label: "IB Agreement (Hybrid)", href: `${SITE}/introducing-broker-agreement-hybrid` },
  { label: "Risk Disclosure", href: `${SITE}/risk-disclosure` },
  { label: "General Disclaimer", href: `${SITE}/general-disclaimer` },
  { label: "Refund Policy", href: `${SITE}/refund-policy` },
  { label: "High Leverage Terms", href: `${SITE}/high-leverage-terms` },
  { label: "Trade & Win Tour Terms", href: `${SITE}/forex-promotions/trade-and-win-tour-terms` },
  { label: "Gold Mission Terms", href: `${SITE}/forex-promotions/gold-mission-terms` },
];
