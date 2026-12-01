import type { FaqItem } from "@/components/inner/Faq";
import type { WhyChoosePoint } from "@/components/inner/TradingOverviewView";

// Copy taken verbatim from https://www.pipze.com/forex-markets — only the parts that differ from the overview page.

export const marketsComparisonText =
  "Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading with powerful features, swift execution and excellent customer support. Get started in less than 5 minutes!";

export const marketsAccounts = ["Standard", "Pro", "ECN", "Swap-Free"] as const;

const allFour = (value: string) => [value, value, value, value];

export const marketsComparisonRows: { label: string; values: string[] }[] = [
  { label: "Minimum Deposit", values: ["$100", "$1000", "$5000", "$50"] },
  { label: "Spreads", values: ["From 1.4 pips", "From 0.8 pips", "From 0.0 pips", "From 1.5 pips"] },
  { label: "Commission", values: ["No Commission", "No Commission", "From $5.00 per lot", "No Commission"] },
  { label: "Maximum Leverage", values: ["1:500", "1:400", "1:300", "1:500"] },
  { label: "Instruments", values: allFour("Forex, Metals, Energies, Indices, Shares") },
  { label: "Minimum Lot Size", values: allFour("0.01") },
  { label: "Maximum Lot Size", values: ["100 (Day)", "100 (Day)", "100 (Day)", "100 (Day) / 30 (Night)"] },
  { label: "Max Open Positions", values: ["Unlimited", "Unlimited", "Unlimited", "200"] },
  { label: "Hedged Margin", values: allFour("0%") },
  { label: "Margin Call", values: allFour("50%") },
  { label: "Stop Out Level", values: allFour("30%") },
  { label: "Order Execution", values: ["Instant / Market", "Instant / Market", "Instant / Market", "Market"] },
  { label: "Swap-Free Option", values: ["Available on request", "Available on request", "Available on request", "Available"] },
];

const marketImg = "/images/markets/market";

// Live reuses instrument.webp for the last point too.
export const marketsWhyChoose: WhyChoosePoint[] = [
  { title: "Accessibility to Popular Instruments", text: "Trade 1,000+ instruments across a wide range of asset classes.", image: `${marketImg}/instrument.webp` },
  { title: "Tight, Competitive Spreads", text: "Trade popular products at minimal cost with tight spreads from 0.0.", image: `${marketImg}/spread.webp` },
  { title: "Trade Wherever, Whenever", text: "Buy and sell anytime. React swiftly to market news on our platform & mobile app.", image: `${marketImg}/trade-anywhere.webp` },
  { title: "Free Educational Materials", text: "Enhance your trading skills with free educational resources from our academy.", image: `${marketImg}/education-material.webp` },
  { title: "Fair and Transparent Fees", text: "Start trading with $0 deposit fees and no hidden charges.", image: `${marketImg}/fare-price.webp` },
  {
    title: "Risk Mitigation Tools",
    text: "Negative balance protection, price alerts, and stop-loss to trade safely. Access global markets using powerful MetaTrader 5 accounts.",
    image: `${marketImg}/instrument.webp`,
  },
];

export const marketsFaqs: FaqItem[] = [
  {
    q: "How do you trade with Pipze?",
    a: "You can trade by opening a trading account, depositing funds, and using Pipze's platform to trade 1,000+ instruments.",
  },
  {
    q: "What is the use of the Pipze app?",
    a: "The Pipze app allows you to trade anywhere, anytime on the go. Stay connected to the market with real-time updates and fast execution.",
  },
  {
    q: "What is the minimum deposit for Pipze trade?",
    a: "The minimum deposit for trading with Pipze is $0, but be sure to check specific account requirements for your region.",
  },
  {
    q: "How do I withdraw from Pipze?",
    a: "Withdrawals are simple. Log into your account, go to the withdrawal section, and choose your preferred method (bank transfer, e-wallets, etc.).",
  },
];
