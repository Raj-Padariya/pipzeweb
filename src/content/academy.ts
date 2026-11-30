// Copy taken from the live Academy pages (https://www.pipze.com/forex-academy/*).
const LIVE = "https://www.pipze.com/forex-academy";

export const academyLive = {
  ebooks: `${LIVE}/ebooks`,
  newsEvents: `${LIVE}/news-events`,
};

export type AcademyArea = { key: "courses" | "ebooks" | "webinars" | "terminology"; title: string; text: string; href: string };

export const academyAreas: AcademyArea[] = [
  {
    key: "courses",
    title: "Courses",
    text: "Kickstart your trading journey with pipze free online trading courses. Master the art of trading as you delve into our comprehensive curriculum, perfect for aspiring traders eager to learn online trading.",
    href: "/forex-academy/courses",
  },
  {
    key: "ebooks",
    title: "E-Books",
    text: "Explore the world of trading with our collection of free trading e-books, meticulously crafted to help enrich your trading knowledge. Uncover expert insights and valuable techniques to boost your trading success.",
    href: "/forex-academy/ebooks",
  },
  {
    key: "webinars",
    title: "Webinars",
    text: "Improve your trading skills with our engaging and informative trading webinars, designed to keep you ahead of the ever-evolving financial markets — from forex webinars to expert insights on the latest market news and trends.",
    href: "/forex-academy/webinars",
  },
  {
    key: "terminology",
    title: "Trading Terminology",
    text: "Breaking down complex trading jargon into easy-to-understand explanations.",
    href: "/forex-academy/terminology",
  },
];

export type AcademyArticle = { title: string; excerpt: string };

export const academyArticles: AcademyArticle[] = [
  {
    title: "What is Forex Trading? A Complete Beginner Guide",
    excerpt: "Forex trading is an exciting and dynamic market that offers opportunities for traders worldwide. This guide will walk you through the basics.",
  },
  {
    title: "Forex Trading in Brazil: A Complete Guide for Beginners",
    excerpt: "Discover how forex trading works in Brazil, from regulations to platform choices. This guide provides insights for beginners.",
  },
  {
    title: "Top 20 Candlestick Patterns in Forex Trading to Improve Profit",
    excerpt: "Candlestick patterns are essential tools for forex traders aiming to enhance their trading strategies.",
  },
  {
    title: "Bearish Candlestick Patterns in Forex Trading",
    excerpt: "Bearish candlestick patterns are essential tools for forex traders seeking to identify potential market reversals.",
  },
];

export type Ebook = { title: string; subtitle: string; points: { title: string; text: string }[] };

export const ebooks: Ebook[] = [
  {
    title: "Mastering Trading Fundamentals",
    subtitle: "What you'll uncover in our Fundamental Education Book:",
    points: [
      {
        title: "Understand the Basics of Financial Markets",
        text: "Learn what financial markets are and how they work — stocks, forex, commodities, and indices explained in a simple, beginner-friendly way so you can build a strong foundation.",
      },
      {
        title: "Dive Deep into Forex & Trading Concepts",
        text: "Explore the world's most liquid market. Understand currency pairs, pips, leverage, margin, and how market movements create trading opportunities.",
      },
      {
        title: "Learn Core Trading Strategies & Risk Management",
        text: "Discover essential trading strategies, technical and fundamental analysis, and how to manage risk and protect your capital like a professional trader.",
      },
      {
        title: "Build the Right Trading Mindset",
        text: "Understand trader psychology, discipline, and emotional control. Learn how successful traders think, plan, and stay consistent in the markets.",
      },
    ],
  },
  {
    title: "PIPZE – Trade the World",
    subtitle: "Education. Discipline. Growth.",
    points: [
      {
        title: "Understand the Foundations of Trading",
        text: "Learn what trading really is and how financial markets operate — forex, stocks, commodities, and indices in a clear and simple way.",
      },
      {
        title: "Learn How the Forex Market Works",
        text: "Understand currency pairs, pips, spreads, leverage, and how global news impacts price movements.",
      },
      {
        title: "Master Risk Management & Trading Discipline",
        text: "Understand stop losses, risk-to-reward ratios, position sizing, and why discipline is more important than strategy.",
      },
      {
        title: "Develop a Strong Trading Mindset",
        text: "Learn how to control emotions, avoid common beginner mistakes, and build consistency in your trading journey.",
      },
      {
        title: "Build Confidence Before Live Trading",
        text: "Gain the knowledge and clarity needed to move from learning to real trading with confidence.",
      },
    ],
  },
  {
    title: "Basics of Forex (Simple Guide)",
    subtitle: "What you'll learn in this eBook:",
    points: [
      { title: "Forex market fundamentals", text: "Understand what forex is, how currency pairs work, and what drives prices." },
      { title: "Pips, lots, leverage & margin", text: "Learn the key terms and calculations used in every trade." },
      { title: "Risk management for beginners", text: "Know how to size positions, use stop-loss, and protect your capital." },
    ],
  },
];

export type Course = { title: string; market: string; text: string; level: string; duration: string };

const courseText = (market: string) =>
  `New to trading? Join us on an informative journey into the world of ${market} with our comprehensive beginner's course! Whether you've just heard about ${market} or have taken a few steps but feel lost, we've crafted this course especially for you.`;

export const courses: Course[] = [
  { title: "Forex Beginner Course", market: "Forex", text: courseText("forex"), level: "Beginner", duration: "90 mins" },
  { title: "Indices Beginner Course", market: "Indices", text: courseText("indices"), level: "Beginner", duration: "90 mins" },
  { title: "Stock Beginner Course", market: "Stocks", text: courseText("stocks"), level: "Beginner", duration: "90 mins" },
];

export type Term = { term: string; definition: string; example?: string };

export const terms: Term[] = [
  {
    term: "Account Balance",
    definition:
      "The total amount of money in your trading account, including your initial deposit and the net profit or loss from all closed positions. It does not include the floating profit or loss from open positions – those are reflected in your equity.",
    example: "If you deposited $5,000 and closed a trade with a $300 profit, your account balance would be $5,300.",
  },
  {
    term: "Accumulation/Distribution Indicator",
    definition:
      "A volume-based indicator that gauges the cumulative flow of money into and out of a security. It measures the strength of a trend by analysing whether more money is flowing into or out of the asset.",
  },
  {
    term: "After-Hours Trading",
    definition:
      "Trading that takes place outside of regular trading hours. In the US, after-hours trading typically happens between 16:00 and 20:00 ET, giving investors an opportunity to react to news and events that occur after the market closes.",
  },
  {
    term: "Anchored VWAP",
    definition:
      "A variation of the Volume Weighted Average Price (VWAP). It calculates the average price of an asset starting from a specific point in time, helping traders identify important price levels.",
  },
  {
    term: "Arbitrage",
    definition:
      "A trading strategy that exploits price differences of the same currency pair across different markets or brokers. In modern forex markets, arbitrage opportunities are rare and short-lived due to technology and high-frequency trading.",
    example: "If EUR/USD is quoted at 1.1200 by one broker and 1.1205 by another, an arbitrage trader would buy from the first and sell to the second, capturing the 5-pip difference.",
  },
  {
    term: "Asian Session",
    definition:
      "The period when Asian financial markets are active, primarily Tokyo and Sydney — generally 23:00 GMT to 08:00 GMT. It typically sees lower volatility than the London and New York sessions, though it's the most active time for JPY and AUD pairs.",
    example: "USD/JPY and AUD/USD often show their most significant movements during the Asian trading session.",
  },
  {
    term: "Ask Price (Offer Price)",
    definition:
      "The price at which the market is willing to sell a currency pair — the price you pay when opening a long (buy) position. The ask is always slightly higher than the bid; the difference is the spread.",
    example: "If EUR/USD is quoted as 1.1200/1.1202, the ask price is 1.1202 – the price you'll pay to buy euros.",
  },
  {
    term: "Aussie (AUD)",
    definition:
      "Market slang for the Australian Dollar. Australia's economy depends heavily on commodity exports, so the AUD often correlates with commodity prices such as gold and iron ore. It's considered a \"risk-on\" currency.",
    example: "\"The Aussie is rallying today\" means the Australian Dollar is strengthening against other currencies.",
  },
  {
    term: "Automated Trading (Algorithmic Trading)",
    definition:
      "Using computer programs or trading robots (Expert Advisors) to automatically execute trades based on predetermined criteria. These systems can monitor markets 24/5, execute faster than humans, and remove emotion from trading.",
    example: "An EA might be programmed to buy EUR/USD when the 50-period moving average crosses above the 200-period moving average.",
  },
  {
    term: "Balance of Trade",
    definition:
      "The difference between a country's exports and imports. A trade surplus generally strengthens a currency, while a trade deficit can weaken it — a key fundamental indicator watched by forex traders.",
    example: "If the US reports a larger-than-expected trade deficit, the USD may weaken as more dollars flow out of the country.",
  },
  {
    term: "Bar Chart",
    definition:
      "A price chart where each bar represents a time period and shows four prices: open, high, low, and close (OHLC). The vertical line shows the high and low; small horizontal ticks mark the open (left) and close (right).",
    example: "A daily bar chart shows each day's price action with one bar, helping traders identify trends and patterns.",
  },
  {
    term: "Base Currency",
    definition:
      "The first currency in a currency pair. It indicates the value of one unit of that currency relative to the second currency, called the quote currency.",
  },
  {
    term: "Bear Market",
    definition:
      "A market condition characterised by falling prices and pessimistic sentiment, typically a decline of 20% or more from recent highs. Traders often use short-selling strategies to profit from falling prices.",
    example: "During the 2008 financial crisis, global currency and equity markets entered a prolonged bear phase.",
  },
  { term: "Bearish", definition: "A market sentiment indicating a decline in asset prices." },
  { term: "Bid", definition: "The highest price a buyer is willing to pay for an asset." },
  {
    term: "Bid Price",
    definition:
      "The price at which the market is willing to buy a currency pair — the price you receive when closing a long position or opening a short (sell) position. The bid is always lower than the ask.",
    example: "If EUR/USD is quoted as 1.1200/1.1202, the bid price is 1.1200 – the price you'll receive when selling euros.",
  },
  {
    term: "Bid/Ask Spread",
    definition: "The difference between the bid and ask prices. The spread is a key cost of trading; major currency pairs typically have tighter spreads.",
  },
];

export const termLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
