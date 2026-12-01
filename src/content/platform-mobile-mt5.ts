import type { JourneyStep } from "@/content/platform-app";
import { links } from "@/content/site";

export type MobileOs = "android" | "ios";

const img = (os: MobileOs, file: string) => `/images/platform/${os}/${file}`;

// Copy that both pipze.com pages repeat word for word.
export const mobileGuideIntro = {
  title: "Get the most out of app trading",
  text: "Let us guide you through our newest addition to the FOREX.com platform suite with a series of video guides.",
};

export const mobileWhy = [
  {
    title: "Accessibility to 1,000+ instruments",
    text: [
      "Unlock endless trading opportunities with the Pipze App. Instantly access 1,000+ global markets including forex, commodities, indices, stocks, ETFs, bonds, and more — all from one powerful platform. Whether you're a beginner or pro, Pipze gives you the tools and access to trade the assets you know and explore the ones you don’t.",
    ],
  },
  {
    title: "Powerful trading tools and global market news",
    text: [
      "Enhance your trading with Pipze’s powerful suite of tools, including advanced technical indicators, customizable charting options, and 10+ timeframes for precise market analysis.",
      "Easily manage your trades, build personalized watchlists, and stay informed with real-time alerts and an integrated economic calendar. The Pipze app also gives you instant access to daily market commentary, global financial news, and expert-level analysis — all in one place.",
    ],
  },
  {
    title: "Copy trading",
    text: [
      "Replicate the strategies and trades of experienced market professionals with Pipze’s Copy Trading feature. Watch, learn, and follow expert traders to gain real-world insights and sharpen your own trading skills.",
      "It’s a smart, time-saving way to participate in the markets — simply choose a signal provider and automate your trades based on their strategies. Whether you're new to trading or looking to diversify your approach, Copy Trading helps you stay active without constant monitoring.",
    ],
  },
];

const guideSteps = [
  {
    title: "Quotes",
    text: "The Quotes section in MT5 displays real-time bid and ask prices, spreads, highs, lows, and time updates for each trading instrument.",
  },
  {
    title: "Charts",
    text: "The Charts section in MT5 provides real-time visual representation of price movements using candlesticks, bars, or lines for technical analysis.",
  },
  { title: "Trade", text: "Track and manage your open trades instantly." },
  { title: "History", text: "Review all your past trades and orders." },
  { title: "Setting", text: "Customize your platform preferences easily." },
];

function guide(os: MobileOs): JourneyStep[] {
  const size = os === "android" ? { width: 659, height: 1080 } : { width: 563, height: 1080 };
  return guideSteps.map((step, i) => ({
    ...step,
    cta: "Trade Now",
    href: links.register,
    image: img(os, os === "android" ? `android-${i + 1}.webp` : `iphone${i + 1}.webp`),
    ...size,
  }));
}

export type MobileMt5Content = {
  os: MobileOs;
  crumb: string;
  title: string;
  accent: string;
  heroText: string;
  aboutEyebrow: string;
  aboutTitle: string;
  about: string[];
  /** Extra iOS-only block ("Master the Markets with One Powerful App"). */
  master?: { title: string; text: string[] };
  instrument: { src: string; width: number; height: number };
  guideImage: string;
  guide: JourneyStep[];
};

export const androidMt5: MobileMt5Content = {
  os: "android",
  crumb: "MT5 Android",
  title: "Mobile",
  accent: "Trading app",
  heroText:
    "Seize opportunity wherever you are with our mobile app, complete with one-swipe trading, advanced TradingView charts and real-time trade and order alerts.",
  aboutEyebrow: "Mobile trading apps",
  aboutTitle: "Mobile trading apps",
  about: [
    "The Pipze App, available for both iOS and Android, gives traders fast, reliable mobile access to a wide range of top global assets. Experience powerful trading tools combined with an intuitive, easy-to-use charting interface — all from your smartphone.",
    "With Pipze, you can enjoy a quick account setup and manage your funds effortlessly through a secure, built-in deposit and withdrawal system. Stay ahead with real-time market commentary, live financial news, and expert-driven analysis right inside the app.",
    "Harness the freedom of mobile trading with the Pipze App — trade anytime, anywhere with confidence.",
  ],
  instrument: { src: img("android", "instrument.webp"), width: 691, height: 461 },
  guideImage: img("android", "platforms-android.webp"),
  guide: guide("android"),
};

export const iosMt5: MobileMt5Content = {
  os: "ios",
  crumb: "MT5 iOS",
  title: "MT5",
  accent: "iOS",
  heroText: "Access global markets anywhere, anytime with the Pipze App on mobile.",
  aboutEyebrow: "Pipze App",
  aboutTitle: "What is Pipze App?",
  about: [
    "The Pipze App, designed for both iOS and Android devices, offers traders seamless mobile access to a broad selection of their favourite assets for trading. Experience the power of advanced trading tools integrated into an intuitive, user-friendly charting interface right on your mobile device.",
    "With the Pipze app, you can enjoy a seamless account setup process and an integrated funds management system that supports secure deposits and withdrawals. Pipze App users also gain easy access to daily market commentary, global financial news, and in-depth market analysis.",
    "Harness the power of mobile trading with the Pipze App and trade anytime, anywhere.",
  ],
  master: {
    title: "Master the Markets with One Powerful App",
    text: [
      "Trade Forex, track real-time charts, set alerts, analyze news, and manage your portfolio — all in one seamless app designed for your iPhone or iPad.",
      "Experience the full power of the MetaTrader 5 platform in the palm of your hand. Execute trades with precision, access comprehensive analytical tools, and stay ahead of market trends with breaking news and economic calendars.",
      "Whether you are a beginner or a seasoned pro, the Pipze iOS app ensures you never miss a trading opportunity, offering secure and reliable trading on the go.",
    ],
  },
  instrument: { src: img("ios", "instrument.webp"), width: 380, height: 257 },
  guideImage: img("ios", "platforms-android.webp"),
  guide: guide("ios"),
};
