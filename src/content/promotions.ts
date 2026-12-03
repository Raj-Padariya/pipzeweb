import type { FaqItem } from "@/components/inner/Faq";

// Copy, prize values and rules below are taken from the live pipze.com /forex-promotions/* pages.

export const promoRoutes = {
  overview: "/forex-promotions/overview",
  tradeWin: "/forex-promotions/trade-and-win",
  depositBonus: "/forex-promotions/deposit-bonus",
  scratchWin: "/forex-promotions/scratch-and-win",
  referFriend: "/forex-promotions/refer-a-friend",
  reward: "/forex-promotions/reward",
  giveaway: "/forex-promotions/giveaway",
  scratchTerms: "/forex-promotions/scratch-and-win-terms",
  tourTerms: "/forex-promotions/trade-and-win-tour-terms",
  goldTerms: "/forex-promotions/gold-mission-terms",
  // Not rebuilt in this theme yet; the live page holds the full Trade & Win terms.
  tradeWinTerms: "https://www.pipze.com/forex-promotions/trade-and-win-terms",
  partnerAffiliate: "https://www.pipze.com/forex-partner-program/affiliate-program",
} as const;

export const promoCrumb = { label: "Promotions", href: promoRoutes.overview };

/* ------------------------------------------------------------------ Overview */

export type PromoGlyph = "trophy" | "percent" | "sparkle" | "users" | "star" | "gift" | "gold";

export const promoList: { id: string; name: string; value: string; valueLabel: string; text: string; href: string; glyph: PromoGlyph; badge?: string }[] = [
  {
    id: "trade-and-win",
    name: "Trade & Win",
    value: "26",
    valueLabel: "prizes to unlock",
    text: "Every lot you trade brings you closer to real rewards — cash credits, branded merchandise, tours and exclusive vouchers.",
    href: promoRoutes.tradeWin,
    glyph: "trophy",
    badge: "New",
  },
  {
    id: "deposit-bonus",
    name: "100% Deposit Bonus",
    value: "100%",
    valueLabel: "bonus on your deposit",
    text: "Boost your balance with a 100% deposit bonus that is both tradable and withdrawable once the volume is met.",
    href: promoRoutes.depositBonus,
    glyph: "percent",
    badge: "New",
  },
  {
    id: "scratch-and-win",
    name: "Scratch & Win",
    value: "2",
    valueLabel: "free cards every day",
    text: "Cards drop at 8:00 AM and 8:00 PM UAE time. Scratch one, get trading credit and start trading.",
    href: promoRoutes.scratchWin,
    glyph: "sparkle",
    badge: "New",
  },
  {
    id: "refer-a-friend",
    name: "Refer a Friend",
    value: "$100",
    valueLabel: "for you + $50 for your friend",
    text: "Share your personalised link. When your friend funds their account and trades, you both get rewarded.",
    href: promoRoutes.referFriend,
    glyph: "users",
  },
  {
    id: "reward",
    name: "Pipze Rewards",
    value: "P-Points",
    valueLabel: "with every trade",
    text: "Collect P-Points, complete missions, unlock new tiers and redeem rewards of your choice.",
    href: promoRoutes.reward,
    glyph: "star",
  },
  {
    id: "giveaway",
    name: "Giveaway",
    value: "Free",
    valueLabel: "delivery on gifts",
    text: "Get your classy gifts for trading — choose a gift with free delivery.",
    href: promoRoutes.giveaway,
    glyph: "gift",
  },
  {
    id: "gold-mission",
    name: "Gold Mission",
    value: "$500",
    valueLabel: "cash for 30 winners",
    text: "Deposit $1,000+ and trade 150 lots of Gold (XAUUSD) in the promotion period to enter the $500 cash draw.",
    href: promoRoutes.goldTerms,
    glyph: "gold",
  },
];

export const promoTermsLinks = [
  { label: "Scratch & Win Terms", href: promoRoutes.scratchTerms },
  { label: "Trade & Win Tour Terms", href: promoRoutes.tourTerms },
  { label: "Gold Mission Terms", href: promoRoutes.goldTerms },
];

/* ------------------------------------------------------------- Trade & Win */

export const tradeWinHero = {
  eyebrow: "Exclusive Promotion · Earn Rewards Every Lot",
  text: "Every lot you trade brings you closer to real rewards — cash credits, branded merchandise, and exclusive vouchers. The more you trade, the bigger the prize.",
  featured: [
    { name: "$50 Cash Credit", lots: "50 lots" },
    { name: "$250 Cash Credit", lots: "250 lots" },
    { name: "$1,000 Cash Credit", lots: "1,000 lots" },
    { name: "Goa Beach Tour", lots: "250 lots" },
  ],
};

export const tradeWinStats = [
  { value: "50K+", label: "Prizes shipped worldwide" },
  { value: "$2M+", label: "Cash rewards distributed" },
  { value: "120+", label: "Countries eligible" },
  { value: "99.8%", label: "Successful redemptions" },
];

export const tradeWinSteps = [
  { title: "Open a Pipze Account", text: "Sign up and complete KYC verification. Existing clients are auto-eligible." },
  { title: "Trade & Build Lots", text: "Every standard lot of FX, metals, or indices traded counts toward your milestone." },
  { title: "Hit Your Milestone", text: "Reach the lot requirement for any prize in our catalog — cash, vouchers, tours or merch." },
  { title: "Claim Your Prize", text: "Redeem from your client portal. Cash credited instantly. Physical prizes shipped with tracking." },
];

export type PrizeCategory = "tours" | "merch" | "cash";
export type Prize = { name: string; category: PrizeCategory; tag: string; value: string; lots: number; meta?: string; flag?: "Hot" | "Popular"; image?: string; href?: string };

export const prizeCategories: { id: PrizeCategory | "all"; label: string }[] = [
  { id: "all", label: "All Prizes" },
  { id: "tours", label: "Tours & Trips" },
  { id: "merch", label: "Merchandise" },
  { id: "cash", label: "Cash & Vouchers" },
];

const voucherTiers: [number, string][] = [
  [5, "~2/month"],
  [10, "~3/month"],
  [15, "~5/month"],
  [25, "~8/month"],
  [50, "~17/month"],
  [75, "~25/month"],
  [100, "~33/month"],
  [150, "~50/month"],
  [200, "~67/month"],
  [250, "~83/month"],
  [350, "~117/month"],
  [450, "~150/month"],
  [550, "~183/month"],
  [700, "~233/month"],
  [1000, "~333/month"],
  [1500, "~500/month"],
  [2000, "~667/month"],
  [2500, "~833/month"],
];

export const prizes: Prize[] = [
  { name: "Trade Gold & Win", category: "cash", tag: "Cash Voucher", value: "$500 Cash", lots: 150, flag: "Hot", href: promoRoutes.goldTerms },
  { name: "Goa Beach Resort Tour (4D · 3N)", category: "tours", tag: "Tier 1 · Tour", value: "$5,000 Deposit", lots: 250, meta: "4D · 3N", flag: "Popular", image: "/images/home/rewards/goa.webp" },
  { name: "Thailand Paradise Tour (5D · 4N)", category: "tours", tag: "Tier 2 · Tour", value: "$10,000 Deposit", lots: 450, meta: "5D · 4N", flag: "Hot", image: "/images/home/rewards/thailand.webp" },
  { name: "Pipze Premium Cap", category: "merch", tag: "Merchandise", value: "Official Merch", lots: 3, image: "/images/home/rewards/cap.webp" },
  { name: "Pipze Cotton T-Shirt", category: "merch", tag: "Merchandise", value: "Official Merch", lots: 5, image: "/images/home/rewards/polo.webp" },
  { name: "Pipze Desk Mat (Mouse Pad)", category: "merch", tag: "Merchandise", value: "Official Merch", lots: 5 },
  { name: "Pipze Printed Water Bottle", category: "merch", tag: "Merchandise", value: "Official Merch", lots: 7 },
  { name: "Pipze 10,000mAh Powerbank", category: "merch", tag: "Merchandise", value: "Official Merch", lots: 10, flag: "Popular" },
  ...voucherTiers.map(([amount, meta]): Prize => {
    const usd = `$${amount.toLocaleString("en-US")}`;
    return { name: `${usd} Cash & Voucher Credit`, category: "cash", tag: "Cash & Vouchers", value: usd, lots: amount, meta, flag: amount === 2500 ? "Hot" : undefined };
  }),
];

export const tradeWinLeaders = [
  { initials: "RK", name: "R***l K.", country: "India", place: "Mumbai · Standard A/C", lots: "2,840", prize: "$2,500 Cash & Voucher" },
  { initials: "AM", name: "A***d M.", country: "UAE", place: "Dubai · ECN A/C", lots: "2,156", prize: "$1,000 Cash & Voucher" },
  { initials: "CM", name: "C***s M.", country: "Philippines", place: "Manila · Zero Spread A/C", lots: "1,895", prize: "$1,500 Cash & Voucher" },
  { initials: "SL", name: "S***h L.", country: "Thailand", place: "Bangkok · Standard A/C", lots: "1,420", prize: "Dubai Luxury Tour" },
  { initials: "PS", name: "P***a S.", country: "India", place: "Delhi · ECN A/C", lots: "1,180", prize: "$500 Cash & Voucher" },
];

export const tradeWinRedemption = [
  { title: "Track Your Lots", text: "Live progress tracker in your client portal shows lots traded toward each prize milestone." },
  { title: "Hit the Milestone", text: "When you reach a milestone, the prize unlocks instantly. You'll get an email notification." },
  { title: "Claim from Portal", text: 'Click "Redeem Now" and submit shipping details (physical prizes) or claim instantly (cash/vouchers).' },
  { title: "Receive Your Prize", text: "Cash credits are instant. Vouchers email within 24 hours. Physical prizes ship globally with tracking." },
];

export const tradeWinStories = [
  { prize: "$2,500 Cash & Voucher", quote: "Hit 2,500 lots trading XAU/USD and claimed the top voucher reward. Instant credit to balance!", initials: "RK", name: "R***l K.", place: "Mumbai · ECN Account" },
  { prize: "$1,000 Cash Credit", quote: "The cash hit my MT5 account the same day I unlocked it. Better than any deposit bonus I've used.", initials: "AM", name: "A***d M.", place: "Dubai · Zero Spread Account" },
  { prize: "Dubai Luxury Tour", quote: "Reached 250 lots and qualified for the Dubai luxury trip. Flights, 4-star hotel & desert safari fully covered!", initials: "CM", name: "C***s M.", place: "Manila · Standard Account" },
];

export const tradeWinApp = {
  title: "Track. Trade. Claim — anywhere.",
  text: "Watch your lot counter climb in real time. Get instant notifications when you unlock a new prize. Redeem from your phone, no laptop needed.",
  points: ["Live lot tracker on home screen", "Push alerts for every milestone", "One-tap prize redemption", "Full MT5 trading on the go"],
};

export const tradeWinRules = [
  { title: "Eligibility", text: "Open to all new and existing Pipze clients with verified KYC. Multiple prizes can be claimed per cycle." },
  { title: "Lot Counting", text: "1 standard lot = 100,000 units. Mini (0.1) and micro (0.01) lots count proportionally toward the total." },
  { title: "Eligible Instruments", text: "All FX pairs, precious metals (XAU, XAG), and indices traded on any Pipze account type." },
  { title: "Closed Trades Only", text: "Only closed trades count toward lot milestones. Open positions do not contribute until closed." },
  { title: "Min Hold Time", text: "Trades held under 3 minutes will not be counted. This prevents scalping abuse and ensures fair play." },
  { title: "Cumulative Lots", text: "Lots accumulate across the campaign. Once redeemed for a prize, the lot count resets for that tier — start fresh for next prize." },
  { title: "Cash Withdrawal Rules", text: "Cash prizes credited as MT5 balance. Withdrawable after trading additional lots (see prize details for each tier)." },
  { title: "Physical Shipping", text: "Physical prizes shipped worldwide free of charge. Customs duties (if any) are the client's responsibility." },
  { title: "Substitution Right", text: "Pipze reserves the right to substitute prizes with equivalent value items if stock is unavailable." },
  { title: "Pipze Discretion", text: "Pipze reserves the right to modify, suspend, or terminate this promotion at any time. Hedging, wash trades, and multi-account abuse may result in disqualification." },
];

// Only the first answer is published on the live page; the rest answer from the live rules above.
export const tradeWinFaqs: FaqItem[] = [
  { q: "How do I track my lots?", a: "Login to your client portal at my.pipze.com and open the Trade & Win section. You'll see lots traded this month, total lots, and progress toward every prize." },
  { q: "Can I claim multiple prizes?", a: "Yes. The promotion is open to all new and existing Pipze clients with verified KYC, and multiple prizes can be claimed per cycle." },
  { q: "Are cash prizes withdrawable immediately?", a: "Cash prizes are credited as MT5 balance. They are withdrawable after trading additional lots (see prize details for each tier)." },
  { q: "What instruments count toward lots?", a: "All FX pairs, precious metals (XAU, XAG), and indices traded on any Pipze account type. Only closed trades count." },
  { q: "What about scalping or quick trades?", a: "Trades held under 3 minutes will not be counted. This prevents scalping abuse and ensures fair play." },
  { q: "How long does shipping take?", a: "Cash credits are instant and vouchers are emailed within 24 hours. Physical prizes ship globally with tracking, free of charge; customs duties (if any) are the client's responsibility." },
  { q: "How do I know my reward unlocked?", a: "When you reach a milestone, the prize unlocks instantly and you'll get an email notification." },
  { q: "Where can I read the full Terms & Conditions?", a: "The full Trade & Win, Tour Rewards and Gold Mission Terms & Conditions are linked from this page." },
];

/* ------------------------------------------------------------ Deposit Bonus */

export const depositBonusHero = {
  title: "Boost Your Balance with a 100% Deposit Bonus",
  text: "Deposit ₹10,000 and get ₹10,000 extra—instantly credited.",
};

export const depositBonusSteps = [
  { title: "Open a real trading account", text: "Choose Pipze Trader — well-rounded and intuitive, perfect for a quick start — or MetaTrader 5, technically advanced for trading CFDs on stocks." },
  { title: "Make a deposit in your account", text: "To claim your welcome bonus, add at least $20 to your trading account using any payment option you like. Get the same bonus for all consequent deposits as well." },
  { title: "Activate your bonus", text: "Activate your free 100% bonus on the amount you deposit." },
  { title: "Withdraw bonus funds", text: "To withdraw the bonus amount, you'll need to trade a certain number of lots, calculated from your deposit amount." },
];

export const depositBonusRules = {
  minDeposit: 100,
  maxBonus: 3000,
  dollarsPerLot: 2,
  exampleDeposit: 400,
};

export const depositBonusCompare = [
  {
    title: "Without Bonus",
    order: "Buy 1 lot EURUSD",
    rows: [
      ["Deposited", "$300"],
      ["Free Margin", "$300"],
      ["Required Margin", "$260"],
      ["Volume", "1 Lot"],
      ["Pip Price", "$10"],
      ["Profit", "$100"],
    ],
  },
  {
    title: "Get More Profit Using 100% Bonus",
    order: "Buy 2 lot EURUSD",
    rows: [
      ["Deposited", "$300 + $300 added as a bonus"],
      ["Free Margin", "$600"],
      ["Required Margin", "$520"],
      ["Volume", "2 Lot"],
      ["Pip Price", "$20"],
      ["Profit", "$200"],
    ],
  },
];

export const depositBonusTerms = [
  "The 100% Deposit Bonus is available for verified clients only, with a minimum deposit of $100 and a maximum bonus cap of $3,000.",
  "The bonus is both tradable and withdrawable. However, withdrawal is only possible upon fulfilling the required trading volume.",
  "The required volume is calculated as 1 standard lot for every $2 bonus received. For example, a $100 bonus requires 50 lots to be traded.",
  "The bonus is valid for 30 days from the date of deposit. If the required volume is not met within this period, the bonus will expire and be removed.",
  "Scalping trades closed in under 3 minutes will not be counted towards the withdrawal volume.",
  "If your account equity drops below the deposit amount, the bonus will be cancelled immediately.",
  "Only one account per client is eligible for this bonus. Multiple accounts or bonus abuse will result in disqualification.",
  "KYC and email verification are mandatory to claim and retain the bonus.",
  "This promotion is valid from 1st August to 15th September 2025.",
  "Pipze reserves the right to modify, pause, or terminate the bonus offer at its sole discretion without prior notice.",
];

/* ------------------------------------------------------------ Scratch & Win */

export const scratchHero = {
  eyebrow: "No Deposit Required",
  text: "Cards drop at 8:00 AM and 8:00 PM UAE time. Scratch one, get trading credit in your account, and start trading — without depositing a dollar of your own.",
  note: "Registration ~5 minutes · KYC verification required · T&C apply",
};

export const scratchWindows = [
  { time: "08:00 AM", zone: "Dubai (GST)", text: "Morning card released to your dashboard" },
  { time: "08:00 PM", zone: "Dubai (GST)", text: "Evening card released to your dashboard" },
];
export const scratchWindowsNote = "Cards expire 24 hours after release. Unscratched cards can't be reissued or carried forward to the next day.";

export const scratchTiers = [
  { value: "$5", label: "Beginner Level" },
  { value: "$10", label: "Trading Boost" },
  { value: "$25", label: "Growth Level" },
  { value: "$50+", label: "High Reward" },
];

export const scratchConditions = [
  { value: "6 lots", title: "Trading requirement", text: "Complete 6 standard lots on eligible instruments before credit converts to withdrawable balance." },
  { value: "3 min", title: "Minimum hold time", text: "Trades opened and closed in under 3 minutes don't count toward the lot requirement, whatever the size." },
  { value: "4 pairs", title: "Eligible instruments", text: "Only XAUUSD, XAGUSD, EURUSD and GBPUSD count. Other pairs, indices, energies and crypto do not." },
  { value: "$30 max", title: "Conversion cap", text: "Once the requirement is met, a maximum of USD 30.00 is retained as real, withdrawable balance." },
  { value: "24 hrs", title: "Card validity", text: "Each card expires 24 hours after it's issued. No reissue, no carry forward." },
  { value: "60 cards", title: "Promotion size", text: "Runs until all 60 scratch cards are distributed, or until the announced end date — whichever comes first." },
];

export const scratchSteps = [
  { title: "Open an account", text: "Register and complete KYC verification." },
  { title: "Log in and scratch", text: "Your card is in the dashboard, twice a day." },
  { title: "Credit lands instantly", text: "Trading credit is applied to your account." },
  { title: "Trade the credit", text: "Open positions on the eligible instruments." },
  { title: "Meet the lot requirement", text: "6 standard lots, each trade held 3 minutes or more." },
  { title: "Conversion triggers", text: "Up to USD 30.00 becomes real balance." },
  { title: "Withdraw", text: "Take your profits out through any supported method." },
];

export const scratchApp = [
  { title: "ScratchCard account", text: "Credit lands in its own account with its own balance, credit and equity, kept separate from your funded trading account." },
  { title: "Live countdown to the next card", text: "The locked tile shows exactly how long until the next release, so you know when to come back." },
  { title: "Tap to scratch", text: "When a card is live, one tap reveals it and the credit is applied straight away." },
  { title: "Full reward history", text: "Every card you've scratched, what it was worth, and the expiry date on each one." },
];

export const scratchFaqs: FaqItem[] = [
  {
    q: "Who is eligible to participate?",
    a: "The promotion is open to fully verified (KYC-approved) Pipze clients with an active live trading account, who maintain the minimum account balance stipulated by Pipze.",
    after: "Employees, agents and affiliates of Pipze — and their immediate family members — are not eligible.",
  },
  { q: "How many cards do I get, and when?", a: "Two cards a day: one released at 08:00 GST and one at 20:00 GST, up to 60 scratch cards over the full campaign. Cards not scratched within 24 hours of issuance expire automatically." },
  { q: "Do I need to deposit to take part?", a: "The official Terms & Conditions require a minimum deposit of USD 100.00 (or equivalent) in your live trading account to participate and qualify for credit conversion." },
  { q: "Can I withdraw the credit I win?", a: "Winnings are non-withdrawable trading credit until the lot requirement is met. After 6 lots, a maximum of USD 30.00 is retained as real, withdrawable balance; credit-earned equity above that is removed at conversion." },
  { q: "What exactly is the lot requirement?", a: "6 standard lots on eligible instruments. Any trade opened and closed in under 3 minutes is not counted, regardless of lot size or instrument." },
  { q: "Which instruments count toward the requirement?", a: "Only XAUUSD, XAGUSD, EURUSD and GBPUSD. Other forex pairs, indices, energies and cryptocurrencies do not count." },
  {
    q: "What counts as abuse of the promotion?",
    a: "The following result in disqualification and forfeiture of credit:",
    list: [
      "Hedging solely to lock in bonus credit without genuine market exposure",
      "Bots or automated systems built only to satisfy the lot requirement",
      "Coordinating trades across multiple accounts",
      "Opening and closing trades within 3 minutes to inflate lot count",
      "Providing false or unverified identification",
    ],
  },
  { q: "How long does the promotion run?", a: "Until all 60 scratch cards have been distributed or until the end date announced by Pipze, whichever comes first." },
];

/* ----------------------------------------------------------- Refer a Friend */

export const referHero = {
  title: "Refer a Friend and Reap Rewards Together",
  text: "Enjoying your experience with Pipze? Here's your chance to earn extra reward for yourself and your friend*.",
};

export const referEarn = {
  you: "$100",
  friend: "$50",
  title: "Earn Up To $100 When You Refer A Friend",
  lead: "Refer your friends and earn up to $100 bonus for you + $50 for your friend*.",
  paragraphs: [
    "Here's your chance to get rewarded when you bring your friends on board! Simply share your personalised link via Facebook, Twitter, email, or on a blog.",
    "When your friend signs up, funds their account, and starts live trading, you will earn a referral bonus, and they'll receive a reward too. This bonus will be promptly available in the client portal.",
  ],
  channels: ["Facebook", "Twitter", "Email", "Blog"],
};

export const referEligibility = {
  title: "Check your promotional eligibility",
  text: "Check the promotional eligibility for your country of residency to see how much bonus you can earn.",
};

export const referSteps = [
  { title: "Open Live Trading Account", text: "Open a live account and opt-in to the Pipze Refer a Friend promotion to be eligible." },
  { title: "Share Your Referral Link", text: "Sign in to the Pipze client portal to get your referral link. Share your unique link with your friends to start earning!" },
  { title: "Receive Your Referral Bonus", text: "Once your referred friend makes a successful deposit into their trading account and begins trading, both you and your friend will receive a cash reward." },
];

export const referPartner = {
  title: "Elevate Your Earnings Potential",
  text: "Discover the Pipze Partner Program and maximise your earnings through our CPA or IB referral schemes.",
};

/* ------------------------------------------------------------ Pipze Rewards */

export const rewardFeatures = [
  { title: "Collect P–Points", text: "Get P–Points with every trade you make." },
  { title: "Redeem Rewards", text: "Use accumulated P–Points to redeem rewards of your choice." },
  { title: "Complete Missions", text: "Earn additional P–Points when you complete missions." },
  { title: "Unlock New Tiers", text: "Rise to new tiers and unlock exclusive rewards." },
  { title: "Get Freebies", text: "Daily free spins and trade vouchers await." },
];

export const rewardRedeemables = [
  { name: "Wheel of Fortune Spin", glyph: "refresh" },
  { name: "Cash Redemption", glyph: "coins" },
  { name: "Profit Booster Voucher", glyph: "arrowUp" },
  { name: "Deposit Rebate Voucher", glyph: "wallet" },
  { name: "Loss Protection Voucher", glyph: "shield" },
  { name: "Lucky Draw Chance", glyph: "star" },
] as const;

export const rewardTiersText =
  "Gain access to additional benefits when you upgrade your tier and unlock tier-exclusive rewards like daily free spins and commission-free vouchers. Your status will be determined based on your national volume traded, so the more you trade, the higher your rank.";

export const rewardTierRows = [
  "Required Closed Trades in National Volume (USD$ Million)",
  "Points Rewarded Per Million Closed Trades in National Volume",
  "Daily Free Spin",
  "Commission-Free Voucher",
  "Daily Forex Signals Newsletter Subscription",
];

export const rewardTiers = [
  { name: "Tier 1", values: ["0 - 2.99", "100", "1", "Voucher x 2", "Not Available"] },
  { name: "Tier 2", values: ["3 - 14.99", "150", "1", "Voucher x 3", "Not Available"] },
  { name: "Tier 3", values: ["15 - 59.99", "200", "1", "Voucher x 5", "Not Available"] },
  { name: "Tier 4", values: [">60", "250", "2", "Voucher x 10", "Not Available"] },
];

/* ----------------------------------------------------------------- Giveaway */

export const giveawayHero = {
  title: "Get your classy gifts for trading",
  perks: ["Choose a gift", "Free delivery"],
};

export const giveawayRules = [
  "10%, 30%, and 50% deposit bonus options are always available. Limited-time events may suggest higher bonus amounts—up to 100%.",
  "The bonus cannot be added to internal transfer deposits and to deposits from contests/promotions, etc., unless stated otherwise.",
  "The client can only claim a new bonus if the sum of this bonus and the amount of all other bonus funds in the relevant trading account is less than the amount of the client's funds (excluding bonuses) in this account's free margin.",
  "It is advised to claim a bonus right after your deposit is credited to your trading account.",
  "The bonus shall be credited into your account and locked until the volume requirements are met. After the required volume is completed, the bonus will be deducted from your credit and simultaneously deposited into your balance. The operation will be processed every hour on a daily basis.",
  "The bonus for each deposit is considered a separate bonus.",
  "It is required to trade (bonus amount)/2 (bonus amount divided by two) standard lots to be able to withdraw a bonus.",
  "Volume calculation starts from the first bonus and continues consecutively. This means that you can't withdraw later bonuses before you trade the required volume for the first bonus, and so on. The volume calculation starts from the moment the bonus is requested. The volume for each deposit is calculated separately. E.g. you made a $100 deposit on Monday and started trading. On Wednesday you claimed a $50 bonus. Volume calculation for your bonus starts on Wednesday, and any volume traded before Wednesday will not be included. It is advised to claim a bonus right after your deposit is credited to your trading account.",
  "The bonus can be withdrawn only if by the moment of lots calculation the bonus is still present in the account. If a client had traded the required volume, but the bonus has already been cancelled, it would not be added or compensated.",
  "If the equity of your account becomes less than your bonus amount or equal to it, the bonus will be cancelled.",
  "If the amount of the client's personal funds in the trading account upon withdrawal/internal transfer becomes less than or equal to the bonus(es) amount, the bonus(es) will be cancelled starting from the latest one until the amount of personal funds in such account becomes higher than the bonus(es) amount.",
  "If the trader's own funds are withdrawn after the bonus has been claimed, the bonus will be cancelled. E.g. if you deposit $100 to your account, receive a $50 bonus and then withdraw $100, the bonus will be cancelled. However, if you make a profit, you can withdraw the profit made anytime, and it will not affect your bonus.",
  "A client can cancel a deposit bonus at any time. Once the deposit bonus is cancelled, it can't be reinstated.",
  "Pipze may reject a client's bonus application(s) at any time without prior notification or providing reasons for such decision.",
  "Pipze may cancel a client's bonus at any time without prior notification.",
  "Any situation not described in these rules shall be subject to the company's decision.",
  "Pipze reserves the right to change, update, or cancel this promotion with notification in the company news.",
];

// Headline numbers pulled out of the rules above for the at-a-glance cards.
export const giveawayHighlights = [
  { value: "10 / 30 / 50%", label: "Deposit bonus options always available" },
  { value: "Up to 100%", label: "In limited-time events" },
  { value: "Bonus ÷ 2", label: "Standard lots to withdraw a bonus" },
  { value: "Hourly", label: "Bonus-to-balance processing" },
];
