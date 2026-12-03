import type { FaqItem } from "@/components/inner/Faq";
import type { JourneyStep } from "@/content/platform-app";
import type { PlatformFeature } from "@/content/platform-shared";
import type { GlyphName } from "@/components/platform/PlatformArt";

const demo = "/forex-trading-platforms/demo-account";

export const webTradeHero = {
  eyebrow: "Web Trader Platform",
  text: "Fast, powerful and secure – this is your gateway to the markets without any downloads. Trade directly from your browser.",
};

export const webTradePlatform = {
  title: "Pipze Web Trading Platform",
  text: "Everything a trader needs — trade directly from charts and use advanced risk management tools on a fully customizable, powerful platform. Accessible from all modern browsers with no plugins or downloads required, Pipze Web Trader lets you trade seamlessly anywhere, anytime.",
  features: [
    { title: "TradingView Integration", text: "Enjoy popular and highly customizable TradingView charts integrated into Pipze." },
    { title: "Smart Trade Tickets", text: "Easily view your pip value and margin requirements at a glance." },
    { title: "Trading Central", text: "Gain access to actionable trade ideas and pattern recognition." },
  ] satisfies PlatformFeature[],
};

export const webTradeWhy: { title: string; text: string; glyph: GlyphName }[] = [
  {
    title: "Unified Login Access",
    text: "Log in once to manage all your trading accounts securely and efficiently.",
    glyph: "lock",
  },
  {
    title: "Fast, Reliable Execution",
    text: "Execute trades securely with responsive order processing.",
    glyph: "bolt",
  },
  {
    title: "TradingView Charts",
    text: "Built-in support for a wide range of technical indicators and advanced charting tools, with smooth zooming and tracking for a desktop-level experience.",
    glyph: "candles",
  },
];

export const webTradeJourney: JourneyStep[] = [
  {
    title: "Open a live account",
    text: "Register in minutes with our streamlined application process. Verify your identity and get ready to trade global markets.",
    cta: "Open Account",
    href: demo,
    screen: "account",
  },
  {
    title: "Browse Markets",
    text: "Explore over 1,000 instruments across Forex, Commodities, Indices, and Shares. Use our advanced search to find your favorites.",
    cta: "Explore Markets",
    href: demo,
    screen: "markets",
  },
  {
    title: "Trade on the go",
    text: "Access the Global Markets and execute trades in seconds. Use one-tap trading and manage risk with Stop Loss and Take Profit orders.",
    cta: "View More",
    href: demo,
    screen: "trade",
  },
  {
    title: "Discover Analysis",
    text: "Stay informed with integrated news feeds, economic calendars, and daily market analysis from our expert analysts.",
    cta: "Discover More",
    href: demo,
    screen: "news",
  },
  {
    title: "Diversify Portfolio",
    text: "Build a balanced portfolio by trading multiple asset classes from a single account. Monitor performance and adjust strategy on the fly.",
    cta: "Start Trading",
    href: demo,
    screen: "portfolio",
  },
];

export const webTradeApp = {
  eyebrow: "Empowering Traders Worldwide",
  features: [
    {
      title: "Mobile Trading Apps",
      text: "Trade without compromise. Buy and sell with a single swipe, access exclusive Performance Analytics, build personalized watchlists.",
    },
    { title: "TradingView Charts", text: "Use over 80 technical indicators and drawing tools to create your own templates." },
    { title: "Integrated News", text: "Take advantage of Reuters news, market analysis, and our economic calendar." },
  ] satisfies PlatformFeature[],
};

export const webTradeFaq: FaqItem[] = [
  {
    q: "What is Pipze Web Trader?",
    a: "Pipze Web Trader is a browser-based trading platform that allows you to trade financial markets directly from any modern web browser — no downloads or installations needed.",
  },
  {
    q: "Which devices and browsers support the Pipze Web Trader?",
    a: "You can access Pipze Web Trader on desktop, laptop, and tablets using popular browsers like Chrome, Firefox, Edge, and Safari.",
  },
  {
    q: "Is the Pipze Web Trader platform secure?",
    a: "Yes, Pipze Web Trader uses bank-grade encryption and secure protocols to protect your data and ensure safe trading.",
  },
  {
    q: "Can I use advanced trading tools on the web platform?",
    a: "Absolutely! Pipze Web Trader offers advanced charting, risk management tools, smart trade tickets, and integrated market analysis to help you trade efficiently.",
  },
  {
    q: "Do I need a Pipze account to use Web Trader?",
    a: "Yes, you need to register and log in with your Pipze account to access and trade on the Web Trader platform.",
  },
];
