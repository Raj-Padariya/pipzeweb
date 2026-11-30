// Copy taken from the live Partner Program pages (https://www.pipze.com/forex-partner-program/*).
const LIVE = "https://www.pipze.com/forex-partner-program";

export const partnerLive = {
  switchBonusForm: `${LIVE}/switch-bonus-promotions`,
  marketingContact: `${LIVE}/marketing-supports`,
  ibProspectus: `${LIVE}/introducing-broker`,
};

export const partnerIntro = {
  commission: "Earn up to 46% commission from the trading activity of each active client you refer. The commission ranges from 20% to 46% based on performance.",
  network: "And it doesn't stop there. When your friend refers someone new, you earn even more. Grow your network. Multiply your earnings.",
};

export const partnerJourney = ["Register with us", "Enroll for referral program", "Share your partner link", "Get your commission"];

export const partnerStats = [
  { prefix: "", value: "20,000+", label: "active partners & IBs globally" },
  { prefix: "Over", value: "$5,000,000+", label: "paid in commissions monthly" },
  { prefix: "Over", value: "$1,500+ Billion", label: "traded every month" },
  { prefix: "Trusted by", value: "900,000+", label: "clients worldwide" },
];

export const partnerFastestGrowing =
  "Become an Introducing Broker (IB) or Affiliate with Pipze and unlock new income opportunities. Whether you're a trader, educator, content creator, or business owner — we've got the right model for you.";

// Live slider: 10–400 monthly active clients at $100 per client (127 clients → $12,700).
export const incomeCalculator = { min: 10, max: 400, initial: 127, perClient: 100, ticks: [10, 100, 200, 300, 400] };

export const earningFactors = ["Your partnership type (CPA or IB)", "The trading volume of your referred clients", "Instruments your clients trade"];

export const partnerSteps = [
  { title: "Choose your partnership type", text: "CPA Affiliate or IB" },
  { title: "Promote Pipze", text: "using your tracking link and marketing tools" },
  { title: "Track and grow", text: "every signup or trade earns you commission" },
  { title: "Get paid", text: "fast, secure, and transparent payments" },
];

export const partnerInstruments = [
  { title: "Metals", text: "Gold, Silver, Platinum, Copper, Palladium" },
  { title: "Cryptocurrency", text: "Bitcoin, Ethereum, Litecoin" },
  { title: "Shares", text: "Apple, Amazon, Boeing, Alibaba, Citigroup, and more" },
  { title: "Commodities", text: "Natural Gas, Brent Oil, WTI Oil, Copper, and others" },
  { title: "Forex", text: "AUDCAD, EURUSD, GBPJPY, and hundreds of currency pairs" },
];

export const partnerModels = [
  {
    title: "CPA Program",
    headline: "Earn $10 per verified signup",
    audience: ["Ideal for influencers", "Publishers", "Social media promoters"],
    highlight: "Earn up to $1200* per client referral",
  },
  {
    title: "IB Program",
    headline: "Earn up to 46% revenue share",
    audience: ["Perfect for trading communities", "Educators", "Long-term partners"],
    highlight: "Earn up to $8* per lot",
  },
];

export const partnerReasons = [
  { title: "Competitive Commission Structure", points: ["No setup fees", "No cap on commissions", "Flexible payout options (USDT, bank transfer, etc.)"] },
  { title: "Real-Time Performance Tracking", points: [] },
  { title: "High-Converting Marketing Tools", points: [] },
  { title: "Award-Winning Partner Program", points: [] },
  { title: "Dedicated Support Team", points: [] },
  { title: "Full Marketing Support", points: [] },
];

export const ibPerks = [
  { value: "Up to $8*", label: "Rebates" },
  { value: "Multilingual", label: "Promotional Material" },
  { value: "Dedicated", label: "Account Managers" },
  { value: "Daily", label: "Rebate Payment" },
  { value: "State of the Art", label: "Secure IB Client Portal" },
  { value: "Award-Winning", label: "24/5 Customer Service" },
];

export const ibPortal = {
  title: "Next-Gen IB Portal",
  text: "All Pipze IBs gain complete transparency over their accounts through our next-gen IB Portal. Get full visibility into the referrals you bring in, their status, and the rebates you earn — all in one place.",
};

export const ibProspectus =
  "This IB prospectus is designed to simplify and summarise the entire Pipze Introducing Broker Program. It provides clarity and transparency for all our IB partners. For any questions, feel free to reach out to our dedicated account managers.";

export const ibHowTo =
  "The Pipze Introducing Broker (IB) Program system is fully scalable to accommodate all types of IB accounts. Whether you are completely new to the introducing broker space or an established professional, our system is designed for you. Our trading-volume based IB rebates are among the most competitive in the trading industry, and Pipze offers solutions designed to help you advance your business — building strong, lasting relationships and support to supercharge your expansion.";

export const switchBonus = {
  headline: "Earn up to $60,000 in cash when you switch your affiliate or IB business to Pipze from another broker.",
  period: "01 July 2026 – 31 December 2026",
  rewards: [
    {
      label: "Reward #1",
      title: "2% Switch Allowance",
      text: "Get 2% cashback on your switch.",
      points: [
        "Withdraw $2,000 from your old broker and deposit $1,000 into Pipze → get a $20 allowance",
        "Withdraw $500 from your old broker and deposit $1,000 into Pipze → get a $10 allowance",
        "No maximum limit on this reward",
        "Applied instantly upon verification",
      ],
    },
    {
      label: "Reward #2",
      title: "Trading Cashback",
      text: "Earn money while you trade with our cashback program (deposits ≥ $3,000).",
      points: ["Standard Accounts: $5 per lot traded (max $200)", "ECN Accounts: $7 per lot traded (max $200)", "60-day earning period from your first deposit"],
    },
  ],
  qualifiedClient:
    "A Qualified Client is an active trader who registers a live MT5 account with Pipze through your partner link, completes KYC verification, deposits a minimum of $500, and executes at least 2 standard lots in FX, Metals, or Commodities during the promotional period.",
  requirements: [
    { title: "Registration", text: "Client must register through a partner link." },
    { title: "Minimum Deposit", text: "Client must deposit a minimum of $500." },
    { title: "Trading Activity", text: "Client must trade at least 2 standard lots in CFDs (Forex, Gold, Crypto, Commodities)." },
    { title: "Promotion Period", text: "All trades must occur within the promotion period." },
  ],
  steps: [
    { title: "Register", text: "Sign up for the Pipze CPA Affiliate or IB Program." },
    { title: "Submit", text: "Once your partner account is approved, fill out the Switch Bonus form with your previous broker info." },
    { title: "Refer", text: "Start referring new qualified clients to Pipze." },
    { title: "Earn", text: "Meet the required benchmarks and receive your cash bonus!" },
  ],
};

export const whySwitch = {
  text: "Join one of the most rewarding and flexible partner programs in the industry. Whether you're a performance marketer, trading signal provider, or IB — Pipze offers bespoke payout structures and support to help you scale.",
  points: ["Award-winning support", "No setup fees", "Real-time dashboard", "Multilingual partner management team"],
};

export const partnerBenefits = [
  "No Setup Fees, No Limits",
  "Live Dashboard",
  "Localized Marketing Tools",
  "Dedicated Affiliate Manager",
  "Regulated Environment",
  "Multi-Model Support",
  "Exclusive Partner Promotions",
];

export const marketingAssets = [
  {
    key: "banners",
    title: "Digital Banners",
    intro: "Launch fast and perform better with access to:",
    points: ["HTML5 & static banners", "Multiple formats (horizontal, vertical, square)", "Optimised for web, mobile, and social campaigns", "Available in multiple languages (upon request)"],
  },
  {
    key: "landing",
    title: "Landing Pages",
    intro: "Use professionally designed Pipze landing pages built to:",
    points: ["Maximise lead conversion", "Reduce bounce rates and drive deeper engagement", "Easily track and optimise via the affiliate dashboard"],
  },
  {
    key: "brand",
    title: "Brand Leverage",
    intro: "Capitalise on Pipze's global recognition:",
    points: ["Official logos in multiple formats", "Promotional brochures", "Explainer & platform videos", "Co-branded materials (available upon approval)"],
  },
] as const;

export const funnelSupport: { title: string; text?: string }[] = [
  { title: "Content Marketing Support", text: "Get custom blog/article templates, ad copies, headlines, and scripts tailored to financial and trading audiences." },
  { title: "Social Media Campaign Support" },
  { title: "Paid Ads Guidance" },
  { title: "Promotional Materials" },
];

export const marketingInsights = [
  { title: "Google Analytics 4 for Affiliates", text: "Learn how to track, optimise, and scale using GA4 insights.", date: "7 Nov 2023" },
  { title: "Instagram Tips for Forex Affiliate Marketing", text: "7 actionable strategies to boost engagement and convert traders.", date: "27 Sept 2023" },
  { title: "Top Paid Ad Platforms for Forex Affiliates", text: "The best-performing ad platforms you can use to promote Pipze effectively.", date: "27 Sept 2023" },
];
