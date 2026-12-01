import type { FaqItem } from "@/components/inner/Faq";


// Copy taken verbatim from https://www.pipze.com/forex-markets/currency-pairs.
// Only obvious spelling slips were corrected ("curency", "Phillipines", a stray "karvu" in a heading).

export const forexHero = {
  title: "Forex CFD Trading with a Leading Forex Broker",
  text: "Access 50+ currency pairs through CFDs with Pipze.",
};

export const forexIntro = [
  "Forex (FX) is the short form for foreign exchange which represents the global currency markets. Forex trading is the price speculation of one currency against another. Forex markets are traded as currency pairs where a trader will buy or sell one currency against a base currency. For example, a EUR/USD buy trade, represents buying EUR and selling USD.",
  "The foreign exchange market is one of the largest financial market in the world, operating five days a week. Like other financial exchanges, market participants leverage currency exchange fluctuations to potentially make a return from their trades. These participants can include individual retail traders, to financial institutions. To make forex currency trades, you will need a forex trading account registered with a licensed broker to access the global forex markets from your home country, whether you are from Philippines, Thailand or beyond.",
  "Access Pipze's extensive selection of forex pairs via CFDs and take advantage of a multitude of trading opportunities. With a forex broker like Pipze, you can trade major, minor, and exotic currency pairs, including popular options like EUR/USD, GBP/USD, and USD/JPY. Expand your forex (FX) trading potential by leveraging your positions, allowing you to control substantial positions with only a fraction of the capital required.",
  "Start forex (FX) trading now by opening a forex trading account with Pipze.",
];

export const forexQuotesNote =
  "The provided fees are indicative only and change over time. For the most up-to-date and accurate information, please refer to our trading platforms.";

// `image` is the live illustration filename; each market page has its own copy at /images/markets/<market>/<image>.webp.
export type MarketWhyPoint = { title: string; text: string; image: string };

export const forexWhyTrade: MarketWhyPoint[] = [
  {
    title: "Accessibility to Commodity Market",
    text: "Discover the potential of taking both long and short positions on various commodities such as precious metals and soft commodities.",
    image: "accessibility-to-commodity-market",
  },
  {
    title: "Tight Spreads on Pipze Zero Spread Accounts",
    text: "With tight spreads starting from 0.0 pips, trade the world's most traded commodity products at minimal cost.",
    image: "tight-spreads-on-pipze-raw-ecn-accounts",
  },
  {
    title: "Trade On The Go",
    text: "Buy and sell commodities anytime. React swiftly to market news with our trading platform and mobile app.",
    image: "trade-on-the-go",
  },
  {
    title: "Low & Transparent Costs",
    text: "Explore low costs starting from $0 per trade and transparent commission fees. Visit our \"All Instruments\" page to learn more.",
    image: "low-transparent",
  },
  {
    title: "Free Educational Materials",
    text: "Equip yourself with comprehensive commodity trading knowledge through free educational materials available in our academy.",
    image: "free-educational-materials",
  },
  {
    title: "Trade Bull & Bear Markets",
    text: "Flexibility to trade both rising and falling commodity markets, ensuring opportunities in all market conditions.",
    image: "bull-bear",
  },
  {
    title: "Risk Management Tools",
    text: "Pipze offers negative balance protection, price alerts, and stop-loss tools to help you manage your downside risk effectively.",
    image: "risk-management-tool",
  },
  {
    title: "MT5 Accounts",
    text: "Get access to the commodity markets with powerful Meta Trader 5 trading platforms, providing advanced tools and features.",
    image: "mt5",
  },
];

export const forexSteps = [
  "Open a live account with Pipze",
  "Deposit funds to your newly created account",
  "Analyse the forex markets and determine which product you wish to trade",
  "Begin trading forex by opening and monitoring your trade position",
  "When you think it’s time, close the position to finalise the trade",
];

export const forexAwards = [
  {
    title: "Best IB Platform Award 2025",
    text: "Recognized for offering a powerful, transparent, and high-performance Introducing Broker (IB) platform, enabling partners to grow and manage their business efficiently worldwide.",
  },
  {
    title: "Best Trading App & Web Platform 2025",
    text: "Awarded for delivering a seamless, secure, and user-friendly trading experience across both mobile applications and web platforms with advanced trading tools.",
  },
  {
    title: "Best MENA Region Broker 2025",
    text: "Honored for strong market presence, localized services, and trusted trading solutions tailored specifically for clients across the MENA region.",
  },
  {
    title: "Best Customer Support 2024",
    text: "Recognized for providing fast, reliable, and multilingual customer support, ensuring exceptional service and client satisfaction around the clock.",
  },
  {
    title: "Fastest Growing Broker 2024",
    text: "Awarded for rapid global growth, expanding client base, and continuous innovation in trading technology and financial services.",
  },
];

export const forexMt5Stats = [
  { value: "38", label: "built-in technical indicators" },
  { value: "44", label: "analytical charting tools" },
  { value: "21", label: "time-frames" },
  { value: "6", label: "types of trading orders" },
];

export const forexAccountsText =
  "Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading with powerful features, swift execution and excellent customer support. Get started in less than 5 minutes!";

export const forexAccounts = ["Standard", "Pro", "ECN", "CENT", "Swap-Free"] as const;
export const forexRecommendedAccount = "Pro";

const allFive = (value: string) => [value, value, value, value, value];

export const forexAccountRows: { label: string; values: string[] }[] = [
  { label: "Minimum Deposits", values: ["$100", "$1000", "$5000", "$50", "$50"] },
  { label: "Spread", values: ["From 1.4", "0.8", "From 0.0", "From 1.2", "From 1.5"] },
  { label: "Commission", values: ["No Commission", "No Commission", "From $5.00 per side per lot", "No Commission", "No Commission"] },
  { label: "Maximum Leverage", values: ["1:500", "1:400", "1:300", "1:200", "1:300"] },
  { label: "Instruments", values: allFive("Forex, Metals, Energies, Indices, Shares") },
  { label: "Minimum Lot Size", values: allFive("0.01") },
  {
    label: "Maximum Lot Size",
    values: ["200 (Day) / 60 (Night)", "200 (Day) / 60 (Night)", "200 (Day) / 60 (Night)", "200 (Day) / 60 (Night)", "100 (Day) / 60 (Night)"],
  },
  { label: "Max Open Positions", values: ["Unlimited", "Unlimited", "Unlimited", "Unlimited", "200"] },
  { label: "Hedged Margin", values: allFive("0%") },
  { label: "Margin Call", values: allFive("50%") },
  { label: "Stop Out Level", values: allFive("30% (varies by asset)") },
  { label: "Order Execution", values: ["Market", "Instant / Market", "Instant / Market", "Market", "Market"] },
  { label: "Swap-Free Option", values: ["Available on request", "Available on request", "Available on request", "Not Available", "Available"] },
];

export const forexFaqs: FaqItem[] = [
  {
    q: "Is forex trading an option for beginners?",
    a: "Yes, forex trading can be an option for beginners, but it requires a good understanding of market analysis, risk management, and trading strategies. Starting with a demo account is highly recommended.",
  },
  {
    q: "How do I start trading forex as a beginner?",
    a: "To start trading forex as a beginner, open a trading account with Pipze, deposit funds, and practice with a demo account. Use educational resources and focus on learning the basics of currency pairs, market analysis, and risk management.",
  },
  {
    q: "Can I start forex trading with a small amount like $100?",
    a: "Yes, you can start forex trading with a small balance like $100, thanks to leverage. However, it’s crucial to manage risk and start with small positions to avoid potential losses.",
  },
  {
    q: "What are the pros and cons of forex trading?",
    a: "Pros: High liquidity, 24/5 market access, and potential for high profits. Cons: High volatility, leverage risks, and market unpredictability can lead to significant losses.",
  },
  {
    q: "What is leverage in forex trading and how does it work?",
    a: "Leverage allows you to control a larger position with a smaller amount of capital. For example, with 100:1 leverage, you can control a $10,000 position with just $100. While it increases potential profits, it also magnifies losses.",
  },
  {
    q: "Which is better for beginners? Forex or Stocks?",
    a: "Both markets have their pros. Forex offers 24/5 trading and high liquidity, while stock markets may offer more stable and familiar assets. Beginners should choose based on their risk tolerance, time commitment, and learning preferences.",
  },
  {
    q: "How many hours a day can you trade forex on Pipze?",
    a: "Forex trading is available 24 hours a day, 5 days a week, as the forex market is decentralized and operates across different global time zones.",
  },
  {
    q: "When not to trade forex?",
    a: "It’s best not to trade during periods of high volatility or when you lack a solid strategy or market understanding. Avoid trading during major news events or when you’re unsure about market conditions.",
  },
  {
    q: "Which currency pairs are best to trade?",
    a: "The best currency pairs for beginners are usually the major pairs, such as EUR/USD, GBP/USD, and USD/JPY. These pairs tend to be more liquid and less volatile than exotic pairs, making them easier to trade with lower risk.",
  },
];
