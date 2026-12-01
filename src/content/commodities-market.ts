import type { FaqItem } from "@/components/inner/Faq";

// Copy taken verbatim from https://www.pipze.com/forex-markets/commodities ("Phillipines" and "crude oil,natural gas" spacing corrected).
// The why-trade points, awards, MT5 stats and account intro are identical to the Forex page and come from forex-market.ts.

export const commoditiesHero = {
  title: "Commodities Trading",
  text: "Start trading commodities like gold, silver, crude oil, natural gas, coffee, sugar, and cotton from as little as 0.1 Lot.",
};

export const commoditiesIntro = [
  "Commodities are valuable raw materials traded in global markets. They fall into two broad categories: hard and soft commodities. Hard commodities are natural resources, such as gold, silver, oil, or natural gas that are mined or extracted. Soft commodities, on the other hand, are agricultural products or livestock, like coffee, soybeans, cotton, or sugar.",
  "With a Pipze live trading account, traders from regions such as Philippines, Thailand, and other global locations can try trading commodities via Contract for Differences (CFDs).",
];

// Hero card: the two families named in the intro. `symbol` is the live feed name where Pipze streams a price.
export const commodityFamilies = [
  {
    name: "Hard commodities",
    note: "Mined or extracted",
    items: [
      { label: "Gold", symbol: "XAUUSD" },
      { label: "Silver", symbol: "XAGUSD" },
      { label: "Crude Oil" },
      { label: "Natural Gas" },
    ],
  },
  {
    name: "Soft commodities",
    note: "Agricultural products",
    items: [{ label: "Coffee" }, { label: "Soybeans" }, { label: "Cotton" }, { label: "Sugar" }],
  },
] as const;

export const commodityTypesIntro =
  "Pipze provides you the opportunity to diversify your trading portfolio with access to precious metals, various forms of energy and soft commodities.";

export const commodityTypes = [
  {
    title: "Oil & Commodities",
    text: "Trade global markets with confidence through Pipze’s Oil & Commodities trading platform. Access top instruments like Crude Oil, Natural Gas, Gold, and Silver with tight spreads and fast execution. Whether you're hedging against inflation or speculating on price movements, our platform provides real-time data and powerful tools to help you make informed decisions. Enjoy leverage, market insights, and zero commission trading on select assets. Pipze ensures a seamless experience across web and mobile. All trades are secured with advanced encryption and instant execution. Start trading commodities with confidence — anytime, anywhere. Discover the power of Pipze in global commodity markets.",
    image: { src: "/images/markets/commodities/explore-second.webp", width: 1121, height: 768, alt: "Oil & Commodities" },
  },
  {
    title: "Currencies & Indices",
    text: "Explore global opportunities with Pipze’s Currencies & Indices trading. Access all major forex pairs like EUR/USD, GBP/JPY, and more with tight spreads and real-time execution. Trade global stock indices including the S&P 500, NASDAQ, DAX, and FTSE with powerful insights and tools. Whether you're a beginner or pro, Pipze offers a fast, intuitive platform for strategic trading. Get market updates, leverage options, and risk control features at your fingertips. All trades are protected with secure technology and zero hidden charges. Stay ahead with deep liquidity and accurate pricing. Start trading global currencies and indices confidently on Pipze.",
    image: { src: "/images/markets/commodities/currency-indicies.webp", width: 1024, height: 1024, alt: "Currencies & Indices" },
  },
  {
    title: "Stocks & Bonds",
    text: "Take control of your investments with Pipze’s Stocks & Bonds trading platform. Access a wide range of global stocks — from tech giants to emerging market leaders — all in one place. Invest in bonds for more stable, long-term returns and diversify your portfolio with confidence. Pipze offers real-time market data, seamless execution, and advanced charting tools to support smarter decisions. Enjoy zero commission on selected assets, and flexible investment options tailored to your goals. Our secure platform ensures full transparency and protection for your funds. Whether you're trading for growth or stability, Pipze gives you the edge. Start investing in the world’s top companies and bonds today.",
    image: { src: "/images/markets/commodities/stocks-bonds.webp", width: 900, height: 590, alt: "Stocks & Bonds" },
  },
];

export const commoditiesSteps = [
  "Open a live account with Pipze",
  "Deposit funds to your newly created account",
  "Analyse the forex markets and determine which product you wish to trade",
  "Open and monitor your first trading position",
  "When you think it’s time, close the position to complete the trade",
];

export const commoditiesFaqs: FaqItem[] = [
  {
    q: "What are commodities in trading?",
    a: "Commodities in trading refer to raw materials or primary agricultural products that can be bought and sold. These include precious metals (like gold and silver), energy products (like oil), and soft commodities (like coffee and wheat).",
  },
  {
    q: "How do I start trading commodities?",
    a: "To start trading commodities, open a trading account with Pipze, deposit funds, select the commodities you wish to trade, and open positions based on market analysis.",
  },
  {
    q: "Are commodities better than forex?",
    a: "Whether commodities are better than forex depends on your trading goals and strategy. Commodities can offer diversification and stability, whereas forex provides high liquidity and more trading pairs. It’s best to explore both for a balanced portfolio.",
  },
  {
    q: "What are the top 3 commodities?",
    a: "The top 3 commodities in trading are typically Gold, Crude Oil, and Silver due to their high liquidity, volatility, and demand in the global markets.",
  },
  {
    q: "How much money do I need to start commodity trading?",
    a: "The amount of money needed to start commodity trading depends on the minimum deposit requirement of your broker, leverage, and the size of your positions. With Pipze, you can start with a small deposit and flexible lot sizes.",
  },
];
