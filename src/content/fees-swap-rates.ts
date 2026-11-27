// Copy taken verbatim from https://www.pipze.com/forex-trading-fees/swap-rates.
// Fixed: "Phillipines" and the doubled "Swap-Free (Swap-Free)" heading.

export const swapHero = {
  title: "Swap Rate (Rollover Fees)",
  text: "Unlock the potential to maximise your overnight earnings or minimise swap costs across our diverse range of trading products",
};

export const whatIsSwap = {
  title: "What is a Swap Rate?",
  paragraphs: [
    "Swap rate, also known as rollover fee, is the interest paid or earned for holding a position overnight in Forex trading. It is calculated based on the difference in interest rates between the two currencies in a pair.",
    "This fee structure ensures transparency and flexibility for traders in Thailand, Philippines, and other regions.",
  ],
  outcomes: [
    { tone: "positive", text: "If you buy a currency with a higher interest rate and sell a currency with a lower interest rate, you may earn a positive swap." },
    { tone: "negative", text: "If you buy a currency with a lower interest rate and sell one with a higher interest rate, you may pay a negative swap." },
  ],
} as const;

export const swapCalculation = {
  title: "How is the Swap Rate Calculated?",
  intro: "Swap charges depend on several factors:",
  factors: [
    "The interest rate differential between the base and quote currencies",
    "The direction of your trade (long/buy or short/sell)",
    "The size of the position (lot size)",
    "The number of nights the position is held",
    "The broker’s markup or adjustment",
  ],
  formulaLabel: "General Formula:",
  formula: "Swap = (Pip Value × Interest Rate Difference × Number of Nights × Lot Size) / 10",
  note: "Note: Exact formulas may vary by instrument and market conditions.",
};

export type SwapExample = { instrument: string; long: number; short: number };

export const swapExamples: SwapExample[] = [
  { instrument: "EUR/USD", long: -3.25, short: 1.15 },
  { instrument: "USD/JPY", long: 0.85, short: -2.1 },
  { instrument: "GBP/USD", long: -2.5, short: 0.95 },
];

export const swapExamplesNote = "Swap values are indicative and may change daily. Always check live rates in the Pipze platform.";

export const importantNotes = [
  "Swap rates are applied automatically at 00:00 server time each trading day.",
  "Wednesday night swaps are tripled to account for the weekend rollover (Saturday & Sunday).",
  "Swap rates may be positive or negative depending on the instrument and trade direction.",
  "Different asset classes (Forex, Commodities, Indices, Crypto) may have different swap rules.",
];

export const swapFreeAccounts = {
  title: "Swap-Free Accounts",
  text: "Pipze also offers Swap-Free Accounts for traders who follow Shariah principles. These accounts do not incur or earn any interest on overnight positions, and are fully compliant with Swap-Free finance guidelines.",
};

export const checkLiveSwaps = {
  title: "How to Check Live Swap Rates on Pipze",
  steps: [
    "Log in to your Pipze trading platform (desktop or mobile).",
    "Select the desired trading instrument.",
    "Click on ‘Specification’ or ‘Details’.",
    "View the current Swap Long and Swap Short values.",
  ],
};

export const formatPips = (value: number) => `${value > 0 ? "+" : ""}${value.toFixed(2)} pips`;
