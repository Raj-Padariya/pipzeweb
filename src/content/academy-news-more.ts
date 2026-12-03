// Copy taken from https://www.pipze.com/forex-academy/news-events/view-more/daily_trading (pages 1–2).
// The bare /view-more URL returns HTTP 500 on the live site; its listing lives under /daily_trading.
const SITE = "https://www.pipze.com";

export const academyNewsArchive = `${SITE}/forex-academy/news-events/view-more/daily_trading?page=3`;

export type AcademyNewsItem = { title: string; excerpt: string; href: string; tag: "Guide" | "Patterns" | "Markets" | "Regional" };

export const academyNewsMore: AcademyNewsItem[] = [
  {
    title: "What is Forex Trading? A Complete Beginner Guide",
    excerpt: "Forex trading is an exciting and dynamic market that offers opportunities for traders worldwide. This guide will walk you through the basics.",
    href: `${SITE}/what-is-forex-trading-a-complete-beginner-guide`,
    tag: "Guide",
  },
  {
    title: "Forex Trading in Brazil: A Complete Guide for Beginners",
    excerpt: "Discover how forex trading works in Brazil, from regulations to platform choices. This guide provides insights for beginners.",
    href: `${SITE}/forex-trading-in-brazil-a-complete-guide-for-beginners`,
    tag: "Regional",
  },
  {
    title: "Top 20 Candlestick Patterns in Forex Trading to Improve Profit",
    excerpt: "Candlestick patterns are essential tools for forex traders aiming to enhance their trading strategies.",
    href: `${SITE}/top-20-candlestick-patterns-forex-trading-profit`,
    tag: "Patterns",
  },
  {
    title: "Bearish Candlestick Patterns in Forex Trading",
    excerpt: "Bearish candlestick patterns are essential tools for forex traders seeking to identify potential market reversals.",
    href: `${SITE}/bearish-candlestick-patterns-in-forex-trading`,
    tag: "Patterns",
  },
  {
    title: "Bullish Candlestick Patterns in Forex Trading",
    excerpt: "Understanding bullish candlestick patterns is crucial for forex traders looking to identify potential market reversals.",
    href: `${SITE}/bullish-candlestick-patterns-forex-trading-guide`,
    tag: "Patterns",
  },
  {
    title: "WTI Crude Oil Climbs to Four-Month Highs Amid US-Iran Tensions",
    excerpt: "WTI crude oil prices have surged above $64, driven by escalating geopolitical tensions between the US and Iran.",
    href: `${SITE}/wti-crude-oil-climbs-to-four-month-highs-amid-us-iran-tensions`,
    tag: "Markets",
  },
  {
    title: "Top Online Forex Trading Platform for Costa Rica Traders",
    excerpt: "Online forex trading in Costa Rica is growing rapidly as traders look for secure, low-cost, and globally connected platforms.",
    href: `${SITE}/top-online-forex-trading-platform-costa-rica`,
    tag: "Regional",
  },
  {
    title: "Secure Forex Trading Platform and Broker for Ecuador Traders",
    excerpt: "In 2026, Ecuadorian traders are increasingly seeking secure and reliable platforms for online forex trading.",
    href: `${SITE}/secure-forex-trading-platform-broker-ecuador-2026`,
    tag: "Regional",
  },
  {
    title: "Belize Best Forex Trading Platform in 2026",
    excerpt: "Forex trading in Belize is gaining strong momentum as traders look for secure, regulated, and global trading platforms.",
    href: `${SITE}/belize-best-forex-trading-platform-2026`,
    tag: "Regional",
  },
  {
    title: "Trusted 2026 Forex Broker Platform in Colombia",
    excerpt: "In 2026, Colombian traders are increasingly turning to global markets for growth, diversification, and hedging.",
    href: `${SITE}/trusted-forex-broker-platform-colombia-2026`,
    tag: "Regional",
  },
  {
    title: "2026 Top Forex Broker & Trading Platform in Chile",
    excerpt: "Chile's foreign exchange market interest continues to grow rapidly, driven by traders seeking global opportunities.",
    href: `${SITE}/top-forex-broker-trading-platform-chile-2026`,
    tag: "Regional",
  },
  {
    title: "Top Online Forex Trading Platform for Bolivia Beginner Traders 2026",
    excerpt: "Bolivia's online trading community is expanding fast in 2026 as more retail investors explore global markets.",
    href: `${SITE}/top-online-forex-trading-platform-bolivia-2026`,
    tag: "Regional",
  },
];
