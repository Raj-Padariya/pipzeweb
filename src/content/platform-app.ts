import type { FaqItem } from "@/components/inner/Faq";

const img = (file: string) => `/images/platform/app/${file}`;

export type JourneyStep = { title: string; text: string; cta: string; href: string; image: string; width: number; height: number };

export const appHero = {
  eyebrow: "Mobile Trading Experience",
  text: "Trade 1,000+ instruments with lightning execution, advanced charting, and secure account management—all from a single, intuitive app.",
};

export const appWhy = [
  {
    title: "Accessibility to",
    accent: "1,000+ instruments",
    text: ["Discover a world of trading opportunities with the Pipze App. Gain instant access to 1,000+ markets including forex, commodities, indices, shares, ETFs, bonds, and more."],
    image: img("m-02.png"),
    alt: "Instruments",
    width: 617,
    height: 1300,
  },
  {
    title: "Powerful trading tools",
    accent: "and global market news",
    text: [
      "Boost your trading with powerful tools including a range of technical indicators, customizable charting tools, and 10 timeframes for precise analysis.",
      "Seamlessly manage orders, create watchlists and stay informed with alerts and a news calendar.",
    ],
    image: img("m-03.png"),
    alt: "Trading Tools",
    width: 1026,
    height: 470,
  },
];

export const appApk = {
  size: "APK Size: 36.7 MB",
  downloads: "Total: 5,439+ Downloads",
  cta: "Download Pipze Trading APP",
  chips: ["Local APK", "Direct Download", "Mobile Friendly"],
};

const demo = "/forex-trading-platforms/demo-account";

export const appJourney: JourneyStep[] = [
  {
    title: "Open a live account",
    text: "Register in minutes with our streamlined application process. Verify your identity and get ready to trade global markets.",
    cta: "Open Account",
    href: demo,
    image: img("open-account.png"),
    width: 617,
    height: 1300,
  },
  {
    title: "Browse Markets",
    text: "Explore over 1,000 instruments across Forex, Commodities, Indices, and Shares. Use our advanced search to find your favorites.",
    cta: "Explore Markets",
    href: demo,
    image: img("browes.png"),
    width: 617,
    height: 1300,
  },
  {
    title: "Trade on the go",
    text: "Access the Global Markets and execute trades in seconds. Use one-tap trading and manage risk with Stop Loss and Take Profit orders.",
    cta: "View More",
    href: demo,
    image: img("trade-01.png"),
    width: 617,
    height: 1300,
  },
  {
    title: "Discover Analysis",
    text: "Stay informed with integrated news feeds, economic calendars, and daily market analysis from our expert analysts.",
    cta: "Discover More",
    href: demo,
    image: img("discover.png"),
    width: 617,
    height: 1300,
  },
  {
    title: "Diversify Portfolio",
    text: "Build a balanced portfolio by trading multiple asset classes from a single account. Monitor performance and adjust strategy on the fly.",
    cta: "Start Trading",
    href: demo,
    image: img("dirvecy.png"),
    width: 617,
    height: 1300,
  },
];

export const appPremium = [
  { title: "Advanced Charting", text: "Analyze trends with over 80+ technical indicators and customizable drawing tools powered by TradingView." },
  { title: "Secure & Regulated", text: "Your funds are kept in segregated accounts, and we employ bank-grade encryption for all data transmission." },
  { title: "One-Tap Trading", text: "Execute trades in milliseconds. Switch between assets and manage your portfolio with a single tap." },
];

export const appModern = [
  { title: "Real-Time News Analysis", text: "Stay ahead with integrated Reuters news and economic calendars updated in real-time." },
  { title: "Full Account Management", text: "Deposit, withdraw, and transfer funds between accounts directly within the app." },
  { title: "Price Alerts", text: "Never miss a trading opportunity with customizable push notifications for price movements." },
];

export const appFaq: FaqItem[] = [
  { q: "Is the Pipze App free to download?", a: "Yes, the Pipze App is completely free to download from both the Apple App Store and Google Play Store." },
  {
    q: "Can I trade all assets on the mobile app?",
    a: "Absolutely. The app gives you full access to all our available markets, including Forex, Indices, Commodities, and Share CFDs.",
  },
  {
    q: "Is my personal data secure on the app?",
    a: "Yes, we use advanced encryption and biometric login features (FaceID/TouchID) to ensure your account and personal data remain secure.",
  },
  {
    q: "Can I deposit and withdraw funds via the app?",
    a: "Yes, the Pipze App features a fully integrated client portal allowing you to deposit, withdraw, and manage your funds seamlessly.",
  },
];
