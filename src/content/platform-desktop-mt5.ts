import { links } from "@/content/site";
import type { GlyphName, OsName } from "@/components/platform/PlatformArt";

export type DesktopOs = "windows" | "mac";

export type DesktopMt5Content = {
  os: DesktopOs;
  crumb: string;
  heroTitle: string;
  heroAccent: string;
  heroText: string;
  why: { title: string; intro: string[]; points: { title?: string; text: string }[]; cta: { label: string; href: string } };
  analysis: { title: string; text: string; glyph: GlyphName }[];
  journey: { title: string; text: string };
  downloads: { label: string; href: string; os: OsName }[];
};

function analysis(lastText: string) {
  return [
    { title: "Track your movements", text: "Automatically record drawing changes on chart", glyph: "move" as const },
    { title: "Adaptive & Scalable", text: "Monitor multiple assets simultaneously via multi-window design", glyph: "windows" as const },
    { title: "Analysis Oriented", text: "Capture detailed price changes through 9 time periods", glyph: "target" as const },
    { title: "Intuitive & User Friendly", text: "Operate charts easily", glyph: "tap" as const },
    { title: "Advanced Charting Tools", text: lastText, glyph: "candles" as const },
  ];
}

function downloads(android: string, mac: string) {
  return [
    { label: "iOS", href: links.mt5Ios, os: "apple" as const },
    { label: "Android", href: android, os: "android" as const },
    { label: "Windows", href: links.mt5Windows, os: "windows" as const },
    { label: "Mac", href: mac, os: "apple" as const },
  ];
}

export const windowsMt5: DesktopMt5Content = {
  os: "windows",
  crumb: "MT5 Windows",
  heroTitle: "Trading Terminal for",
  heroAccent: "Windows",
  heroText:
    "Experience professional-grade trading with the Pipze MetaTrader 5 (MT5) platform, designed to give you full control over your trades and strategies for a superior trading experience.",
  why: {
    title: "Why Choose MetaTrader 5 with Pipze?",
    intro: [
      "Experience professional-grade trading with the Pipze MetaTrader 5 (MT5) platform, designed to give you full control over your trades and strategies for a superior trading experience.",
    ],
    points: [
      { title: "World’s Most Popular Platform", text: "Trusted by millions of traders globally for its reliability and advanced features." },
      { title: "Multi-Award-Winning Technology", text: "Recognized for innovation and excellence in trading software." },
      { title: "Powerful Charting Tools", text: "Choose from 3 chart types, 9 timeframes, and over 50 preset technical indicators for precise market analysis." },
      { title: "Global Reach", text: "Available in 39 languages to support traders worldwide." },
      { title: "Fully Customizable Interface", text: "Tailor the workspace to fit your personal trading style and preferences." },
      { title: "Multi-Asset Trading", text: "Diversify your portfolio by trading forex, stocks, indices, commodities, and more — all on one platform." },
      { title: "Supports Expert Advisors (EAs)", text: "Automate your strategies with EAs and custom indicators for enhanced trading efficiency." },
      { title: "Mobile Access", text: "Trade on the go via MT5 apps for iOS and Android, ensuring your portfolio is always within reach." },
      { title: "Advanced Notification System", text: "Stay ahead with customizable alerts and signals that keep you informed about market movements." },
    ],
    cta: { label: "Download App", href: links.mt5Windows },
  },
  analysis: analysis("Provide access to professional-grade charting platforms"),
  journey: {
    title: "Start your trading journey",
    text: "Experience the full-featured online trading platform Pipze Trading Terminal using your Windows PC. With its powerful analysis tools, a wide variety of instrument options and fully scalable and mobile compatible programs, Pipze Trading Terminal is one of the most popular Forex trading platforms in the world.",
  },
  // Live points the Mac tile at the iOS link; use the real macOS installer.
  downloads: downloads(links.mt5Android, links.mt5Mac),
};

export const macMt5: DesktopMt5Content = {
  os: "mac",
  crumb: "MT5 Mac",
  heroTitle: "Trading Terminal for",
  heroAccent: "Mac",
  heroText:
    "Pipze Trading Terminal combines advanced features with a beginner-friendly, intuitive interface that’s easy to navigate.",
  why: {
    title: "Why Choose Pipze Trading Terminal for Mac?",
    intro: [
      "Pipze Trading Terminal combines advanced features with a beginner-friendly, intuitive interface that’s easy to navigate.",
      "Enjoy effortless one-click trading and practice confidently using a demo account before investing real money.",
    ],
    points: [
      { text: "The world’s most popular and multi-award-winning trading platform" },
      { text: "Offers 3 chart types, 9 timeframes, and 50+ preset technical indicators" },
      { text: "Available in 39 languages with a fully customizable interface" },
      { text: "Trade multiple assets including forex, stocks, indices, and commodities on one platform" },
      { text: "Compatible with Expert Advisors (EAs) and custom indicators" },
      { text: "Accessible on Mac, PC, iOS, and Android devices" },
      { text: "Features an advanced notification and signal system" },
    ],
    cta: { label: "Download MT5 MacOs", href: links.mt5Mac },
  },
  analysis: analysis("Create a more humane strategy with custom technical indicator programs"),
  journey: {
    title: "The ideal trading platform for beginners",
    text: "Pipze Trading Terminal is a beginner-friendly trading platform that features a simple and intuitive user interface despite its advanced trading functions. It allows one-click trading and offers a demo account for newcomers for practicing. Start your Pipze Trading Terminal journey with the help of our user guide.",
  },
  downloads: downloads(links.pipzeAiApp, links.mt5Mac),
};
