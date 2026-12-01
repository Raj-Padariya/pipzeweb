import type { FaqItem } from "@/components/inner/Faq";

// Copy taken verbatim from https://www.pipze.com/forex-trading/overview.

export const overviewStats = [
  { value: "2015", label: "Established" },
  { value: "10+", label: "Years of market experience" },
  { value: "1,000+", label: "CFD products" },
  { value: "0.0", label: "Pips spreads from" },
];

export const overviewPlatforms = ["MetaTrader 5", "Web Trader", "Mobile App"];

export const overviewFeatures = [
  { label: "One-click trading", icon: "M5 3l14 7-6 2-2 6-6-15Z" },
  { label: "Advanced charting", icon: "M4 19h16 M7 16V9 M12 16V5 M17 16v-4" },
  { label: "Free educational materials", icon: "M2 9l10-5 10 5-10 5L2 9Z M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" },
  { label: "Risk management tools", icon: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" },
];

export const comparisonAccounts = ["Standard", "Pro", "ECN", "CENT", "Swap-Free"] as const;
export const recommendedAccount: (typeof comparisonAccounts)[number] = "Pro";

const allFive = (value: string) => [value, value, value, value, value];

export const comparisonRows: { label: string; values: string[] }[] = [
  { label: "Minimum Deposit", values: ["$100", "$1000", "$5000", "$50", "$5000"] },
  { label: "Spreads", values: ["From 1.4 pips", "From 0.8 pips", "From 0.0 pips", "From 1.2 pips", "From 1.5 pips"] },
  { label: "Commission", values: ["No Commission", "No Commission", "From $5.00 per side per lot", "No Commission", "No Commission"] },
  { label: "Maximum Leverage", values: ["1:500", "1:400", "1:300", "1:200", "1:500"] },
  { label: "Instruments", values: allFive("Forex, Metals, Energies, Indices, Shares") },
  { label: "Minimum Lot Size", values: allFive("0.01") },
  {
    label: "Maximum Lot Size",
    values: ["200 (Day) / 60 (Night)", "200 (Day) / 60 (Night)", "200 (Day) / 60 (Night)", "200 (Day) / 60 (Night)", "100 (Day) / 30 (Night)"],
  },
  { label: "Max Open Positions", values: ["Unlimited", "Unlimited", "Unlimited", "Unlimited", "200"] },
  { label: "Hedged Margin", values: allFive("0%") },
  { label: "Margin Call", values: allFive("50%") },
  { label: "Stop Out Level", values: allFive("30% (varies by asset)") },
  { label: "Order Execution", values: allFive("Instant / Market") },
  { label: "Swap-Free Option", values: ["Available on request", "Available on request", "Available on request", "Not Available", "Available"] },
];

const overviewImg = "/images/trading/overview";

export const whyChoosePoints = [
  { title: "Fast withdrawal and deposit", text: "Deposit instantly and withdraw your profits without delay.", image: `${overviewImg}/fast-withdhrwal.webp` },
  { title: "Deep liquidity", text: "Trade confidently with institutional-grade deep liquidity.", image: `${overviewImg}/deep-liquidity.webp` },
  { title: "Fast order execution", text: "Your trades, filled instantly — no delays, no re-quotes.", image: `${overviewImg}/bitcoin.webp` },
  { title: "24/7 Customer Support", text: "Get expert help anytime with our 24/7 support team.", image: `${overviewImg}/twentyfour.webp` },
  { title: "Spread starts from 0.0 pips", text: "Trade with ultra-tight spreads starting at 0.0 pips.", image: `${overviewImg}/sprad-0.0.webp` },
];

export const spreadBrokers = ["Pipze", "Pepperstone", "Exness", "FXTM"] as const;

const majorSpreads = [1.4, 1.52, 1.85, 1.51];

export const spreadRows: { pair: string; values: number[] }[] = [
  { pair: "EUR/USD", values: majorSpreads },
  { pair: "GBP/USD", values: majorSpreads },
  { pair: "USD/JPY", values: majorSpreads },
  { pair: "AUD/USD", values: majorSpreads },
  { pair: "USD/CAD", values: majorSpreads },
  { pair: "USD/CHF", values: majorSpreads },
  { pair: "NZD/USD", values: majorSpreads },
  { pair: "XAU/USD", values: [1.9, 2.3, 2.5, 2.21] },
];

export const overviewFaqs: FaqItem[] = [
  {
    q: "What is a Forex Trading Account?",
    a: "A Forex trading account allows you to buy and sell currencies and other financial instruments. At PIPZE, we offer different account types tailored to suit both beginners and experienced traders.",
  },
  {
    q: "How do I open a trading account with PIPZE?",
    a: "To open a trading account with PIPZE, simply click on the \"Open Account\" button on our website, fill in the registration form, and verify your identity. Once your account is verified, you can start trading immediately.",
  },
  {
    q: "What is the minimum deposit required to start trading?",
    a: "The minimum deposit to start trading with PIPZE is just $100 for most account types. We believe in giving you the flexibility to start small and scale your trades as you grow.",
  },
  {
    q: "What platforms can I use to trade?",
    a: "At PIPZE, you can trade using the MetaTrader 5 (MT5) platform, WebTrader, or our Mobile App. These platforms provide powerful tools for analysis, risk management, and trade execution.",
  },
  {
    q: "Can I trade on mobile?",
    a: "Yes, with our PIPZE Mobile App, you can trade from anywhere, anytime. Get instant access to live market updates and execute trades swiftly from your smartphone or tablet.",
  },
  {
    q: "What instruments can I trade on PIPZE?",
    a: "You can trade over 1,000+ instruments, including Forex, Commodities, Indices, Cryptocurrencies, and more. Our platform provides access to a wide variety of markets to diversify your portfolio.",
  },
  {
    q: "What are spreads and how do they work?",
    a: "A spread is the difference between the buy and sell price of an instrument. PIPZE offers tight spreads starting from 0.0 pips, helping you trade at the lowest possible cost.",
  },
  {
    q: "Is my money safe with PIPZE?",
    a: "Yes, we prioritize security and use advanced encryption technology along with strict compliance measures to ensure that your funds and personal information are always protected.",
  },
  {
    q: "Do you offer educational resources for beginners?",
    a: "Yes, we offer free educational materials through our Academy. From video tutorials to webinars, we provide resources to help you improve your trading skills.",
  },
  {
    q: "What is leverage and how does it work?",
    a: "Leverage allows you to control larger positions with a smaller deposit. At PIPZE, we offer leverage up to 1:500, enabling you to maximize your potential profits while managing your risk.",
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
    a: "Yes, PIPZE provides round-the-clock customer support through live chat, email, and phone. Our dedicated team is ready to help you with any questions or concerns you may have.",
  },
  {
    q: "What are the fees for withdrawing funds?",
    a: "We offer no withdrawal fees for most payment methods. However, fees may apply depending on the payment provider or method you choose.",
  },
];
