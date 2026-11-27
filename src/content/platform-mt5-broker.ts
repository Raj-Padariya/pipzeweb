import type { FaqItem } from "@/components/inner/Faq";

export const mt5BrokerHero = {
  eyebrow: "MetaTrader 5 Platform",
  text: "Experience the world's most powerful trading platform paired with Pipze's ultra-competitive spreads and lightning-fast execution infrastructure.",
};

export const mt5Stats = [
  { value: "5.4M+", label: "Global MT5 Active Users (2025)", note: "Up 34% since 2023" },
  { value: "8.1M+", label: "Projected Users by 2032", note: "CAGR of ~7.2%" },
  { value: "$8.1 Trillion", label: "Global Forex Daily Volume (2026)", note: "BIS estimate" },
  { value: "38%", label: "EA-Powered Trades on MT5", note: "Of all trades (2025)" },
];

export const mt5BuiltFor = {
  text: "MetaTrader 5 is built for serious professional traders who demand depth, speed, and flexibility in the 21st century. Here are its core capabilities on Pipze:",
  points: [
    "21 timeframes (M1 to Monthly)",
    "38 built-in indicators",
    "Full Depth of Market (DOM)",
    "6 pending order types",
    "Integrated Economic Calendar",
    "Multi-asset (Forex, Crypto, CFD)",
    "Strategy Tester (Multi-threaded)",
    "1,800+ Trading Signals",
  ],
};

export type PlatformCompareRow = { feature: string; mt4: string; mt5: string };

export const mt4VsMt5: PlatformCompareRow[] = [
  { feature: "Timeframes", mt4: "9", mt5: "21" },
  { feature: "Technical Indicators", mt4: "30", mt5: "38" },
  { feature: "Order Types", mt4: "4 types", mt5: "6 types" },
  { feature: "Asset Classes", mt4: "Forex only", mt5: "Multi-asset" },
  { feature: "Depth of Market", mt4: "Not available", mt5: "Full DOM" },
  { feature: "Backtesting", mt4: "Single-threaded", mt5: "Multi-threaded" },
  { feature: "Economic Calendar", mt4: "No", mt5: "Yes (Built-in)" },
];

export const whyMt5 = {
  lead: "Faster execution means better entries, better exits, and better trades.",
  text: "Traders in India, China, Latin America, and the Gulf trust Pipze. In 2026, Pipze clients on MT5 saw their strategies execute 22% faster than on other platforms.",
  points: [
    { title: "Speed & Reliability", text: "Multi-threaded architecture processes orders and backtests significantly faster." },
    { title: "Superior Analytics", text: "21 timeframes and 38 indicators give you every analytical edge you need." },
    { title: "EA Support", text: "Advanced MQL5 language for sophisticated automated trading bots." },
  ],
};

export const mt5Devices = {
  desktop: {
    title: "Desktop (Windows & Mac)",
    text: "Full access to 38 indicators, complete charting suite, MQL5 IDE, and Strategy Tester. Pre-configured for Windows and macOS.",
    cta: "Download MT5 for PC",
  },
  web: {
    title: "Web Browser",
    text: "Zero downloads. Log in and trade instantly from any modern browser (Chrome, Safari, Edge). Full order management.",
    cta: "Access Web Trader",
  },
  mobile: {
    title: "Mobile (iOS & Android)",
    text: "One-tap order placement, push notifications, and full charting with pinch-to-zoom. Biometric login (Face ID / Touch ID).",
  },
};

export const mt5Vps = {
  eyebrow: "VPS Hosting",
  badge: "Round-trip execution time under 1 ms",
  text: "For traders running EAs 24 hours a day, a VPS is essential. Pipze offers fully managed MT5 VPS hosting co-located with our primary liquidity providers.",
  points: ["99.9% Uptime Guarantee", "Low latency execution", "Free for accounts with $5,000+ balance"],
};

export const mt5Transfer = {
  text: "Switching is straightforward and typically completed within one business day.",
  steps: [
    { title: "Register", text: "Complete online registration and KYC verification." },
    { title: "Open Account", text: "Select MT5 Account type in your client portal." },
    { title: "Fund", text: "15+ deposit methods with zero fees." },
    { title: "Download", text: "Log in to platforms with your credentials." },
    { title: "Transfer Assets", text: "Copy your EAs and templates into Pipze folder." },
  ],
};

export const mt5BrokerFaq: FaqItem[] = [
  {
    q: "Is MetaTrader 5 free to use?",
    a: "Yes. MT5 is completely free to download and use. There are no platform fees when trading with Pipze. You only pay the spread or commission on trades.",
  },
  {
    q: "Can I use MT4 EAs on MT5?",
    a: "No. MT4 EAs are written in MQL4 and are not directly compatible with MT5 (MQL5). However, many developers offer MQL5 versions of popular EAs, and migration services are available via the MQL5 community.",
  },
  {
    q: "How many assets can I trade on with Pipze's MT5 Forex broker?",
    a: "Pipze offers 300+ instruments on MT5 including 60+ Forex pairs, 20+ indices, commodities (gold, silver, oil), global equities, and major cryptocurrencies.",
  },
  {
    q: "What is the minimum deposit to open an MT5 account with Pipze?",
    a: "Pipze's minimum deposit is $50 for Standard accounts and $200 for Pro/Raw Spread accounts. Demo accounts are available with no deposit required.",
  },
  {
    q: "How do I get free VPS hosting from Pipze?",
    a: "Pipze clients maintaining an account balance of $5,000 or more qualify for complimentary MT5 VPS hosting. Contact Pipze support or apply directly through your client portal.",
  },
];
