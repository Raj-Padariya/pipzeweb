// Live copy from pipze.com/about-us, /why-pipze and /contact.
import type { GlyphName } from "@/components/art/Art";
import { links } from "@/content/site";

export const company = {
  name: "Pipze Market Limited",
  registration: "2025-00182",
  phone: "+1 7195639171",
  email: "support@pipze.com",
  emailHref: links.email,
};

export const addresses = [
  { title: "Office Address", note: "Registered office location", text: "Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia" },
  { title: "Physical Address", note: "Rodney Bay, Saint Lucia", text: "1st Floor, Place Creole Building, Rodney Village, Rodney Bay, Gros Islet." },
];

/* ---------- About us ---------- */

export const aboutHero = {
  title: "Trading With Pipze",
  text: "Trade in top financial markets with Pipze today.",
};

export const aboutMarkets: { label: string; glyph: GlyphName }[] = [
  { label: "Forex", glyph: "swap" },
  { label: "Indices", glyph: "chart" },
  { label: "Precious Metals", glyph: "gold" },
  { label: "Soft Commodities", glyph: "layers" },
  { label: "Energy", glyph: "oil" },
  { label: "ETFs", glyph: "coins" },
  { label: "Share CFDs", glyph: "building" },
  { label: "Bonds", glyph: "document" },
];

export const forexPairs = [
  { pair: "EUR/USD", name: "Euro vs. US Dollar" },
  { pair: "GBP/JPY", name: "British Pound vs. Japanese Yen" },
];

export const whenToTrade = {
  title: "When Can You Trade?",
  lead: "Forex never sleeps. It's open 24 hours a day, 5 days a week, which means:",
  figures: [
    { value: "24", unit: "Hours", label: "a day" },
    { value: "5", unit: "Days", label: "a week" },
  ],
  text: "Trade in the morning, night, or whenever it fits your schedule. Join a global market that runs from London to Tokyo to New York.",
  sessions: ["London", "Tokyo", "New York"],
};

export const whoCanTrade = {
  eyebrow: "Empowering Traders Worldwide",
  title: "Who Can Trade?",
  lead: "Anyone. Literally.",
  paragraphs: [
    "You don’t need a finance degree or a Wall Street background. With the right platform, tools, and a little practice—you can do this.",
    "That’s what Pipze Market Limited is all about: bringing the market to you, in a way that’s accessible, exciting, and rewarding.",
  ],
};

export const whatYouCanTrade = {
  title: "What Can You Trade with Pipze?",
  text: "Not just currencies. With us, you can also explore:",
  items: [
    {
      title: "Oil & Commodities",
      glyph: "oil",
      text: "Pipze is a trusted name in global oil and commodities trading. We specialize in sourcing and delivering high-quality crude oil, edible oils, and raw materials. With a focus on transparency, efficiency, and reliability, we power international trade. Our network connects suppliers and buyers across borders with seamless logistics. At Pipze, we don’t just trade commodities — we build lasting partnerships.",
    },
    {
      title: "Currencies & Indices",
      glyph: "chart",
      text: "Trade major currencies & global indices with real-time precision. From EUR/USD to S&P 500, stay updated with live charts and insights. Discover market trends, volatility, and high-probability setups. Low spreads, fast execution — built for smart traders. Start your journey with Pipze — where markets meet clarity.",
    },
    {
      title: "Stocks & Bonds",
      glyph: "building",
      text: "Invest smarter with real-time access to global stocks & bonds. Track leading equities and reliable fixed-income assets in one place. Balance growth and stability with expert-curated market insights. Whether it's tech stocks or government bonds — we’ve got you covered. Join Pipze and take control of your financial future today.",
    },
  ] satisfies { title: string; glyph: GlyphName; text: string }[],
};

export const tradingTools = {
  eyebrow: "Forex Trading with Pipze",
  title: "Tools to Trade Smarter",
  text: "For a truly world-class trading experience",
  items: [
    { title: "Easy-to-use trading platforms", glyph: "desktop", text: "MT5, Pipze Web Trader — built for speed, stability, and ease of use." },
    { title: "Fast, reliable order execution", glyph: "bolt", text: "Enjoy lightning-fast execution with minimal slippage, even in volatile markets." },
    { title: "Real-time price charts and analysis tools", glyph: "candles", text: "Access advanced charting, technical indicators, and live market data — all in one place." },
    { title: "Support that actually answers your questions", glyph: "headset", text: "Get expert help, whenever you need it — via live chat, email, or phone." },
  ] satisfies { title: string; glyph: GlyphName; text: string }[],
  note: "You’ll also get news updates, market alerts, and insights from real experts—so you’re never trading in the dark.",
};

export const learnBeforeYouLeap = {
  title: "Learn Before You Leap",
  text: "Not sure where to start? No worries. We’ve built a full Trading Academy.",
};

export const whyTradeWithPipze: { title: string; text: string; glyph: GlyphName }[] = [
  { title: "Fast withdrawal and deposit", text: "Deposit instantly and withdraw your profits without delay.", glyph: "wallet" },
  { title: "Deep liquidity", text: "Trade confidently with institutional-grade deep liquidity.", glyph: "layers" },
  { title: "Fast order execution", text: "Your trades, filled instantly — no delays, no re-quotes.", glyph: "bolt" },
  { title: "24/7 Customer Support", text: "Get expert help anytime with our 24/7 support team.", glyph: "headset" },
  { title: "Spread starts from 0.0 pips", text: "Trade with ultra-tight spreads starting at 0.0 pips.", glyph: "percent" },
];

export const isTradingSafe = {
  title: "Is Trading Safe?",
  lead: "All trading involves risk—but with smart strategies and risk management, you can control it.",
  listTitle: "We help you trade responsibly by offering:",
  list: ["Secure accounts", "Stop-loss and take-profit tools", "Position sizing calculators", "Lessons in trading psychology"],
  funds: "And your funds? Safe and sound in segregated accounts, protected under regulation.",
};

export const readyToTrade = {
  title: "Ready to Trade?",
  lead: "With Pipze Market Limited, you don’t just trade—you grow.",
  text: "You learn, improve, explore, and connect with a global community of people just like you: curious, driven, and ready to make their mark in the markets.",
  sign: "Welcome to Pipze. Let’s trade.",
};

/* ---------- Why Pipze ---------- */

export const whyHero = {
  text: "We are a leading CFD provider within the industry, having built a trusted community of traders who have chosen us as their preferred platform for their trading needs. In addition, Pipze is regulated in various jurisdictions including tier-1 regulatory bodies in the global financial domain.",
};

// Figures stated in the live "Trade Better With Pipze" copy.
export const whyFigures = [
  { value: "15+", label: "years of market experience" },
  { value: "1,000+", label: "CFD products" },
  { value: "6", label: "asset classes" },
];

export const tradeBetter = {
  title: "Trade Better With Pipze",
  paragraphs: [
    "One of the world's leading CFD brokers with more than 15 years of market experience. Pipze provides traders with access to 1,000+ CFD products, including forex, indices, commodities, shares, ETFs, and bonds.",
    "Trade CFDs with ease on desktop or mobile using our variety of advanced trading tools and features.",
  ],
};

export const whyProducts: { title: string; text: string; glyph: GlyphName; href: string }[] = [
  { title: "Forex", text: "Trade 40 major, minor, and exotic currency pairs with competitive trading conditions.", glyph: "swap", href: "/forex-markets/currency-pairs" },
  { title: "Indices", text: "Trade major and minor Index CFDs, Spot and Futures from around the world.", glyph: "chart", href: "/forex-markets/indices" },
  { title: "Commodities", text: "Execute trades across a diverse spectrum of both hard and soft commodity categories.", glyph: "oil", href: "/forex-markets/commodities" },
  {
    title: "ETFs",
    text: "Exchange-traded fund (ETF) is a type of investment fund that tracks underlying assets, such as stocks, metals, etc. and divides ownership of those assets into shares. Investing in an ETF offers a cost-effective way to diversify your portfolio.",
    glyph: "coins",
    href: "/forex-trading/instruments",
  },
  {
    title: "Shares",
    text: "Venture into the stock markets with shares of renowned global corporations, such as Amazon, Google, and Netflix. Trade the biggest listed companies in the US, UK, EU, and Australia via CFDs.",
    glyph: "building",
    href: "/forex-markets/shares",
  },
  { title: "Bonds", text: "Trade bonds issued by the world’s leading economies via CFDs.", glyph: "document", href: "/forex-trading/instruments" },
];

export const whyTrust: { title: string; text: string; glyph: GlyphName }[] = [
  { title: "Security of Fund", text: "Clients’ funds are held in a segregated account with a top-tier bank.", glyph: "bank" },
  {
    title: "Licensed and Regulated",
    text: "Pipze fully complies with the strict financial regulations set out by the jurisdictions in which we are regulated. Pipze strives to provide transparent and fair access to global forex markets.",
    glyph: "scale",
  },
  {
    title: "Indemnity Insurance",
    text: "Pipze has Professional Indemnity Insurance in place which covers the work done by our representatives, employees and other authorised representatives.",
    glyph: "shield",
  },
];

/* ---------- Contact ---------- */

export const contactHero = {
  eyebrow: "Get in Touch",
  text: "Have questions about trading, need account support, or want to learn more? Our expert team is ready to assist you 24/7.",
};

export const contactForm = {
  title: "Send Us a Message",
  text: "Fill out the form below and we'll get back to you within 24 hours",
  privacyHref: "https://www.pipze.com/privacy-policy",
};

export const supportHours = [
  { label: "Monday - Friday", value: "24/7 Support" },
  { label: "Saturday", value: "24/7 Support" },
  { label: "Sunday", value: "24/7 Support" },
];

export const supportChannels = [
  { label: "Phone Support", value: "Business Hours" },
  { label: "Email Support", value: "24/7" },
  { label: "Live Chat", value: "24/7" },
];
