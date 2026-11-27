import type { FaqItem } from "@/components/inner/Faq";
import { forexAccountRows } from "@/content/forex-market";

// Copy taken verbatim from https://www.pipze.com/forex-markets/indices ("Phillipines" spelling corrected).
// The why-trade points, steps, awards, MT5 stats and account intro are identical to the Forex page and come from forex-market.ts.

export const indicesHero = {
  title: "Indices Trading",
  text: "Trade indices with low cost and high leverage. Ride the market movement with Pipze.",
};

export const indicesIntro = [
  "An index tracks the performance of a group of securities or assets. Indices can be grouped based on factors such as the asset class, industry, market capitalisation, geographical location, and more.",
  "Trading in index trading through Contracts for Difference (CFDs) provides traders with the opportunity to capitalise on the rise or fall of a diverse group of assets, whether you are from India, Philippines or beyond. Trading stock market indices CFDs also offers greater diversification when compared to trading individual shares as stock market indices represent a specific section of the stock market, offering a glimpse into the performance of that sector.",
];

export const indicesIntroClosing =
  "Indices also serve as a benchmark to compare individual securities or portfolios, enabling investors to track market trends and make informed decisions for those who trade indices.";

// "symbol" is the instrument name the live quotes feed uses for that index.
export const popularIndices = [
  { name: "DJ30", symbol: "US30", text: "Top 30 U.S. industrial giants. Stable & blue-chip focused." },
  { name: "Nasdaq 100", symbol: "UT100", text: "Tech-heavy U.S. index. Fast-moving and innovation-led." },
  { name: "S&P500", symbol: "US500", text: "500 major U.S. companies. Broad and balanced market view." },
];

// The 11 indices in the live "Global Indices Specification" table, grouped by where they trade.
export const indicesByRegion = [
  { region: "Americas", symbols: ["US30", "US500", "UT100"] },
  { region: "Europe", symbols: ["DE40", "UK100", "FR40", "EU50", "ES35"] },
  { region: "Asia-Pacific", symbols: ["JP225", "HK50", "AU200"] },
];

// Same as the Forex page except the Swap-Free column (1:500 leverage, 100 / 30 lot limits).
export const indicesAccountRows = forexAccountRows.map((row) => {
  if (row.label === "Maximum Leverage") return { ...row, values: [...row.values.slice(0, 4), "1:500"] };
  if (row.label === "Maximum Lot Size") return { ...row, values: [...row.values.slice(0, 4), "100 (Day) / 30 (Night)"] };
  return row;
});

export const indicesFaqs: FaqItem[] = [
  {
    q: "What is the meaning of indices in trading?",
    a: "Indices are a collection of stocks from specific sectors or markets that represent the overall performance of that sector or market. Examples include the NASDAQ 100, DJ30, and FTSE 100.",
  },
  {
    q: "How do you trade indices?",
    a: "Indices can be traded by buying or selling contracts for difference (CFDs) that mirror the performance of the underlying index. Traders can go long (buy) or short (sell) based on market predictions.",
  },
  {
    q: "What are examples of indices in trading?",
    a: "Popular indices in trading include NASDAQ 100, Dow Jones (DJ30), S&P 500, Nikkei 225, FTSE 100, and DAX 30.",
  },
  {
    q: "How much margin is required for indices trading?",
    a: "The margin required for trading indices depends on the specific index, leverage used, and your broker's policies. Pipze offers flexible margin requirements depending on your account type and leverage level.",
  },
  {
    q: "How much money do I need to start indices trading?",
    a: "The amount of capital needed to start trading indices depends on the minimum deposit for your trading account and the leverage applied. With Pipze, you can start trading with a low minimum deposit and flexible lot sizes.",
  },
];
