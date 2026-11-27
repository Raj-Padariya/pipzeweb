import type { FaqItem } from "@/components/inner/Faq";
import { forexAccountRows } from "@/content/forex-market";

// Copy taken verbatim from https://www.pipze.com/forex-markets/shares ("andAustralia" spacing corrected).
// The why-trade points, awards, MT5 stats and account intro are identical to the Forex page and come from forex-market.ts.

export const sharesHero = {
  title: "Shares Trading",
  text: "Trade stocks of the largest companies in the US, UK, EU and Australia through CFDs with our Pipze account.",
};

export const sharesIntro = [
  "Shares are fractional portions of a company's ownership. These units comprise what is collectively referred to as 'stocks', hence the frequent interchangeability of these terms (shares and stocks) in the financial sector.",
  "The activity of buying and selling these shares is called stock trading. Engaging in stock trades allows individuals to trade some of the largest companies in the world such as Tesla, Apple, Alphabet, Meta and more.",
];

// Exchange hours from the live FAQ, in GMT minutes after midnight. ASX runs across midnight.
export const shareExchanges = [
  { market: "US stocks", venue: "NYSE/NASDAQ", hours: "14:30 – 21:00", open: 14 * 60 + 30, close: 21 * 60 },
  { market: "UK stocks", venue: "LSE", hours: "08:00 – 16:30", open: 8 * 60, close: 16 * 60 + 30 },
  { market: "EU stocks", venue: "EU", hours: "08:00 – 16:30", open: 8 * 60, close: 16 * 60 + 30 },
  { market: "Australian stocks", venue: "ASX", hours: "23:00 – 05:00", open: 23 * 60, close: 5 * 60 },
];

export const sharesSteps = [
  "Open a live account with Pipze and be verified",
  "Deposit funds to your newly created account",
  "Analyse the forex markets and determine which product you wish to trade",
  "Open and monitor your first trading position",
  "When you think it’s time, close the position to complete the trade",
];

// Same as the Forex page except the Swap-Free column's 1:500 leverage.
export const sharesAccountRows = forexAccountRows.map((row) =>
  row.label === "Maximum Leverage" ? { ...row, values: [...row.values.slice(0, 4), "1:500"] } : row,
);

export const sharesFaqs: FaqItem[] = [
  {
    q: "What is shares trading through CFDs?",
    a: "Shares trading via CFDs (Contracts for Difference) lets you speculate on the price movement of stocks without owning the actual shares. You can profit from both rising (long) and falling (short) prices.",
  },
  {
    q: "Which markets can I trade with Pipze?",
    a: "You can trade shares of the largest companies in the US, UK, EU, and Australia through your Pipze account.",
  },
  {
    q: "What are the benefits of trading shares with Pipze?",
    a: "",
    list: [
      "Access to global blue-chip stocks",
      "Leverage to control larger positions with less capital",
      "Ability to go long or short",
      "Trade on a regulated and user-friendly platform",
      "Competitive spreads and fast execution",
    ],
  },
  {
    q: "Do I actually own the shares I trade with CFDs?",
    a: "No, with CFDs you don’t own the underlying shares. Instead, you trade based on the price movements of the stock.",
  },
  {
    q: "What is leverage in shares trading?",
    a: "Leverage allows you to open larger positions with a smaller deposit. For example, a leverage of 1:5 means you can control a $5,000 position with just $1,000. Keep in mind that leverage increases both potential profits and risks.",
  },
  {
    q: "What are the trading hours for shares?",
    a: "Trading hours depend on the stock exchange:",
    list: shareExchanges.map((e) => `${e.market} (${e.venue}): ${e.hours} GMT`),
  },
  {
    q: "What are the risks of shares trading with CFDs?",
    a: "",
    list: ["Leverage can magnify losses", "Market volatility may cause rapid price swings", "Overnight holding costs (swap fees) may apply"],
    after: "We recommend using risk management tools like stop-loss and take-profit orders.",
  },
  {
    q: "How do I start trading shares with Pipze?",
    a: "",
    list: [
      "Open a Pipze trading account",
      "Verify your identity (KYC)",
      "Fund your account",
      "Choose your stock (e.g., Apple, Tesla, Shell, BHP, etc.)",
      "Place your trade – buy or sell CFDs",
    ],
  },
  {
    q: "Can I trade on mobile?",
    a: "Yes, Pipze supports web and mobile trading platforms, so you can trade shares anytime, anywhere.",
  },
  {
    q: "Is there a minimum deposit to start trading?",
    a: "Yes, Pipze has a minimum deposit requirement, depending on your account type. Check your account details page for exact funding requirements.",
  },
  {
    q: "How do I withdraw funds from my trading account?",
    a: "To withdraw funds, simply log into your account, go to the withdrawals section, and select your preferred payment method. Withdrawals are processed quickly to ensure you have access to your funds.",
  },
];
