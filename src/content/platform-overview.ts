import type { FaqItem } from "@/components/inner/Faq";
import type { PlatformFeature } from "@/content/platform-shared";

const img = (file: string) => `/images/platform/overview/${file}`;

export const overviewHero = {
  title: "Pipze Trading Platforms: Powerful Web & Mobile Apps",
  text: "Intuitive, secure and with super-fast execution, our mobile and web platforms continue to set the industry standard.",
};

export type PlatformShot = {
  id: "mobile" | "web" | "desktop";
  label: string;
  caption: string;
  image: string;
  width: number;
  height: number;
};

// Hero switcher: one live mockup per platform family.
export const platformShots: PlatformShot[] = [
  { id: "mobile", label: "Mobile", caption: "Mobile trading apps", image: img("app-phone1.webp"), width: 935, height: 1080 },
  { id: "web", label: "Web", caption: "Web trading platform", image: img("pipze-website-image.webp"), width: 658, height: 546 },
  { id: "desktop", label: "Desktop", caption: "MetaTrader 5 (MT5)", image: img("studio-desktop1.webp"), width: 550, height: 514 },
];

export const overviewWebFeatures: PlatformFeature[] = [
  {
    title: "Web trading platform",
    text: "Everything a trader needs. Trade from charts and access advanced risk management tools on this customizable and fully equipped platform. Easily accessible from all modern browsers, with no plugins or downloads required.",
  },
  {
    title: "TradingView charts",
    text: "Popular, numerous, and customizable - TradingView's charts on FOREX.com deliver a complete trading experience.",
  },
  { title: "Smart trade tickets", text: "Know your pip value and margin requirement at a glance and set orders based on P&L, price or pips." },
  { title: "Trading Central", text: "Get actionable trade opportunities and identified patterns from our Trading Central research portal." },
];

export const mt5Download = {
  title: "Download popular trading platform MetaTrader 5 (MT5) today",
  points: [
    "Utilise over 44 graphical objects such as geometric shapes, channels, Gann, Fibonacci, and Elliott tools to improve your charting.",
    "Tap on 38 built-in technical indicators and access 2,000+ free custom indicators for comprehensive market analysis and price assessment.",
    "Enhance your trading analysis with 21-time frames, allowing you to examine quote dynamics, merge indicators, and utilise objects across various periods.",
    "Unleash your trading potential by creating your very own Expert Advisor (EA) using the robust MQL5 language.",
    "Test trading strategies using multiple threads for parallel processing.",
  ],
};

export const overviewFaq: FaqItem[] = [
  {
    q: "What platforms does Pipze offer for trading?",
    a: "Pipze provides both a web-based platform and a mobile trading app for Android and iOS, built for speed, security, and ease of use.",
  },
  {
    q: "Can I use Pipze's app for full-feature trading?",
    a: "Yes! The Pipze app supports real-time trading, charts, indicators, deposits, withdrawals, and market analysis — all in one place.",
  },
  {
    q: "Is my data safe while using the Pipze platform?",
    a: "Absolutely. Pipze uses bank-level encryption, two-factor authentication (2FA), and secure servers to protect all user data and transactions.",
  },
  {
    q: "How fast is trade execution on Pipze?",
    a: "Our platforms are optimized for ultra-fast execution speeds, ensuring your trades go through instantly, even during market volatility.",
  },
  {
    q: "Do I need to download software to trade with Pipze?",
    a: "No. You can trade via our web platform without downloads, or use our mobile app for a seamless experience on the go.",
  },
];
