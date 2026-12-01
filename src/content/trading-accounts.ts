// Copy taken verbatim from https://www.pipze.com/forex-trading-accounts/overview.

export const accountsHero = {
  text: "A trading account for traders of all experience levels.",
};

export const accountTiers = [
  { name: "Standard", tags: ["ECN"], level: "Novice Traders", text: "For beginner traders looking for direct market access with no commissions." },
  { name: "Pro", tags: ["ECN"], level: "Professional Traders", text: "For professional traders and money managers who trade large volumes." },
  { name: "ECN", tags: ["STP"], level: "Experienced Traders", text: "Offering seasoned traders razor-sharp spreads, low commissions, and deep liquidity." },
  { name: "Cent", tags: ["STP"], level: "Any Level", text: "Experience the power of trading in the thousands with this trading account." },
  { name: "Swap-Free", tags: ["STP"], level: "Any Level", text: "Ideal for traders with religious beliefs that prohibit receiving or paying swaps" },
] as const;

export const accountFeatures = [
  { title: "Minimum Trading Size", text: "Start trading from just 0.01 lot per trade.", image: "pipze-icon" },
  {
    title: "Variety of Currencies Available",
    text: "Conveniently fund your trading account with a range of base currencies including USD, EUR, and more.",
    image: "variety-of-currencies-available",
  },
  {
    title: "1,000+ Tradable Instruments",
    text: "Access over 1,000+ CFD assets including forex, stocks, indices, commodities, and more.",
    image: "tradeble-instruments",
  },
  { title: "Low Spreads & Commissions", text: "Trade all the products at minimal cost with tight spreads starting from 0.0.", image: "low-spreads-commissions" },
  { title: "Transparency", text: "Stay in control with transparent pricing and commissions on all trading accounts.", image: "transperncy" },
  { title: "Leverage", text: "Open larger trading positions using leverage for more flexible trading opportunities.", image: "leverage" },
  {
    title: "Desktop & Mobile Platforms",
    text: "Respond instantly to market news and trade anywhere, anytime using our diverse platforms (MT5).",
    image: "desktop-mobile-platforms",
  },
  {
    title: "Expert Advisors (EA)",
    text: "Effortlessly integrate your expert advisors with our MT5 platforms for automated trading.",
    image: "expert-advisors-ea-",
  },
  {
    title: "Low Latency Trading",
    text: "Optimise your trading performance and reduce slippage with Pipze's cutting-edge technology.",
    image: "low-latency-trading",
  },
  {
    title: "24/7 Customer Support",
    text: "Our dedicated customer support team is available 24/7 to provide assistance for all your account queries.",
    image: "24-7-customer-support",
  },
];

export const comparisonIntro =
  "Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading with powerful features, swift execution and excellent customer support. Get started in less than 5 minutes!";

// Column order and values exactly as the live overview comparison table (it differs from the market pages' plans).
export const comparisonAccounts = ["Standard", "Pro", "ECN", "Swap-Free", "CENT"] as const;

export const comparisonRows = [
  { label: "Minimum Deposit", values: ["$100", "$1000", "$5000", "$1000", "$50"] },
  { label: "Spreads", values: ["From 1.4 pips", "From 0.8 pips", "From 0.0 pips", "From 1.2 pips", "From 1.5 pips"] },
  { label: "Commission", values: ["No Commission", "No Commission", "From $5.00 per side per lot", "No Commission", "No Commission"] },
  { label: "Maximum Leverage", values: ["1:500", "1:400", "1:300", "1:200", "1:500"] },
  {
    label: "Instruments",
    values: ["Forex, Metals, Energies, Indices, Shares", "Same as Standard", "Same as Standard", "Same as Standard", "Forex, Metals"],
  },
  { label: "Minimum Lot Size", values: ["0.01", "0.01", "0.01", "0.01", "0.01 (1,000 units)"] },
  {
    label: "Maximum Lot Size",
    values: ["200 (Day) / 60 (Night)", "Same as Standard", "Same as Standard", "Same as Standard", "100 (Day) / 30 (Night)"],
  },
  { label: "Max Open Positions", values: ["Unlimited", "Unlimited", "Unlimited", "Unlimited", "200"] },
  { label: "Hedged Margin", values: ["0%", "0%", "0%", "0%", "0%"] },
  { label: "Margin Call", values: ["30%", "30%", "30%", "30%", "30%"] },
  { label: "Stop Out Level", values: ["0% (varies by asset)", "Same as Standard", "Same as Standard", "Same as Standard", "Same as Standard"] },
  { label: "Order Execution", values: ["Market", "Instant / Market", "Market", "Market", "Market"] },
  { label: "Swap-Free Option", values: ["Available on request", "Available on request", "Available on request", "Fully Swap-Free", "Not available"] },
];
