// Blocks that pipze.com repeats verbatim across several Platform pages.
export type PlatformFeature = { title: string; text: string };
export type PlatformImageFeature = PlatformFeature & { image: string; width: number; height: number };

const shared = (file: string) => `/images/platform/web-trading/${file}`;

export const tradingViewIntro = {
  eyebrow: "Empowering Traders Worldwide",
  title: "Advanced charts from TradingView",
  text: "Here are the perks a Pipze trading account has to offer.",
};

export const tradingViewFeatures: PlatformImageFeature[] = [
  {
    title: "Trade from charts",
    text: "Create new orders directly from the charts and click and drag to edit existing orders.",
    image: shared("trade-from-charts.webp"),
    width: 300,
    height: 300,
  },
  {
    title: "Over 80 technical indicators",
    text: "Use a wealth of customizable indicators that can be saved to templates to match your trading styles or needs.",
    image: shared("over-80-technical-indicators.webp"),
    width: 301,
    height: 301,
  },
  {
    title: "14 time intervals",
    text: "Home in on trading patterns with time frames ranging from one-minute to monthly.",
    image: shared("14-time-intervals.webp"),
    width: 300,
    height: 301,
  },
  {
    title: "Multiple chart types",
    text: "Choose from a variety of chart styles and select what information you see.",
    image: shared("multiple-chart-types.webp"),
    width: 301,
    height: 300,
  },
  {
    title: "Over 50 drawing tools",
    text: "Plan your next trade with customizable charting and drawing tools.",
    image: shared("over-50-drawing-tools.webp"),
    width: 301,
    height: 300,
  },
  {
    title: "Personalize your workspace",
    text: "Tailor everything from the indicators to the drawing tools and save it as a template.",
    image: shared("personalize-your-workspace.webp"),
    width: 300,
    height: 302,
  },
];

export const supportGuidanceTitle = "Trade with support & guidance";

export const supportGuidance: PlatformImageFeature[] = [
  {
    title: "FX Trade Signals",
    text: "Amp up your trading with real-time trade signals and analysis tools.",
    image: shared("bell.webp"),
    width: 28,
    height: 32,
  },
  {
    title: "Relationship Manager",
    text: "Trained relationship managers are well-equipped to educate and bolster your trading acumen.",
    image: shared("headphone.webp"),
    width: 30,
    height: 32,
  },
  {
    title: "Market Analysis",
    text: "Stay informed with real-time market insights from our research team.",
    image: shared("sheet.webp"),
    width: 32,
    height: 32,
  },
];

// "Trade on the go with our award-winning app" block (Overview + Web Trader).
export const mobileAppIntro = {
  eyebrow: "Empowering Traders Worldwide",
  title: "Trade on the go with our award-winning app",
};

export const mobileAppFeatures: PlatformFeature[] = [
  {
    title: "Mobile trading apps",
    text: "Trade without compromise. Buy and sell with a single swipe, access our exclusive Performance Analytics, build personalized watchlists, and customize your layouts to suit your trading style.",
  },
  { title: "TradingView charts", text: "Use over 80 technical indicators and drawing tools to create your own templates." },
  { title: "Integrated news and analysis", text: "Take advantage of Reuters news, market analysis, and our economic calendar." },
  { title: "Make the app your own", text: "Set up alerts, create custom watchlists, and choose light or dark mode for your comfort." },
];

export const webTraderFeatures: PlatformFeature[] = [
  {
    title: "Pipze Web Trading Platform",
    text: "Everything a trader needs — trade directly from charts and use advanced risk management tools on a fully customizable, powerful platform. Accessible from all modern browsers with no plugins or downloads required, Pipze Web Trader lets you trade seamlessly anywhere, anytime.",
  },
  {
    title: "TradingView Charts",
    text: "Enjoy popular and highly customizable TradingView charts integrated into Pipze, offering a rich visual trading experience with multiple indicators, timeframes, and drawing tools.",
  },
  {
    title: "Smart trade tickets",
    text: "Easily view your pip value and margin requirements at a glance. Set precise orders based on profit & loss targets, price levels, or pips for better control of your trades.",
  },
  {
    title: "Trading Central",
    text: "Gain access to actionable trade ideas and pattern recognition through our partnership with Trading Central, helping you identify potential market opportunities backed by expert analysis.",
  },
];
