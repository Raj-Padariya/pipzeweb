import { links } from "@/content/site";

export type DesktopOs = "windows" | "mac";

export type ImageRef = { src: string; width: number; height: number; alt: string };

export type DesktopMt5Content = {
  os: DesktopOs;
  crumb: string;
  heroTitle: string;
  heroAccent: string;
  heroText: string;
  why: { title: string; intro: string[]; points: { title?: string; text: string }[]; image: ImageRef; cta: { label: string; href: string } };
  analysis: { title: string; text: string; image: ImageRef }[];
  journey: { title: string; text: string; image: ImageRef };
  downloads: { label: string; href: string; icon: ImageRef }[];
};

const img = (os: DesktopOs, file: string, width: number, height: number, alt: string): ImageRef => ({
  src: `/images/platform/${os}/${file}`,
  width,
  height,
  alt,
});

function analysis(os: DesktopOs, lastText: string) {
  return [
    { title: "Track your movements", text: "Automatically record drawing changes on chart", image: img(os, "track-your-movements.webp", 284, 284, "Track your movements") },
    { title: "Adaptive & Scalable", text: "Monitor multiple assets simultaneously via multi-window design", image: img(os, "adaptive-scalable.webp", 268, 284, "Adaptive & Scalable") },
    { title: "Analysis Oriented", text: "Capture detailed price changes through 9 time periods", image: img(os, "analysis-oriented.webp", 301, 302, "Analysis Oriented") },
    { title: "Intuitive & User Friendly", text: "Operate charts easily", image: img(os, "intuitive-user-friendly.webp", 248, 324, "Intuitive & User Friendly") },
    { title: "Advanced Charting Tools", text: lastText, image: img(os, "advanced-charting-tools.webp", 301, 251, "Advanced Charting Tools") },
  ];
}

function downloads(os: DesktopOs, android: string, mac: string) {
  return [
    { label: "iOS", href: links.mt5Ios, icon: img(os, "apple-icon.webp", 25, 30, "iOS") },
    { label: "Android", href: android, icon: img(os, "android-icon.webp", 24, 28, "Android") },
    { label: "Windows", href: links.mt5Windows, icon: img(os, "windows-icon.webp", 24, 24, "Windows") },
    { label: "Mac", href: mac, icon: img(os, "mac-icon.webp", 28, 26, "Mac") },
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
    image: img("windows", "why-choose-metatrader-5-with-pipze.webp", 739, 708, "Why Choose MetaTrader 5 with Pipze"),
    cta: { label: "Download App", href: links.mt5Windows },
  },
  analysis: analysis("windows", "Provide access to professional-grade charting platforms"),
  journey: {
    title: "Start your trading journey",
    text: "Experience the full-featured online trading platform Pipze Trading Terminal using your Windows PC. With its powerful analysis tools, a wide variety of instrument options and fully scalable and mobile compatible programs, Pipze Trading Terminal is one of the most popular Forex trading platforms in the world.",
    image: img("windows", "laptop-min.webp", 1920, 996, "Laptop Min"),
  },
  // Live points the Mac tile at the iOS link; use the real macOS installer.
  downloads: downloads("windows", links.mt5Android, links.mt5Mac),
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
    image: img("mac", "mac.webp", 1350, 1080, "Pipze Trading Terminal for Mac"),
    cta: { label: "Download MT5 MacOs", href: links.mt5Mac },
  },
  analysis: analysis("mac", "Create a more humane strategy with custom technical indicator programs"),
  journey: {
    title: "The ideal trading platform for beginners",
    text: "Pipze Trading Terminal is a beginner-friendly trading platform that features a simple and intuitive user interface despite its advanced trading functions. It allows one-click trading and offers a demo account for newcomers for practicing. Start your Pipze Trading Terminal journey with the help of our user guide.",
    image: img("mac", "chart.webp", 1920, 858, "Chart"),
  },
  downloads: downloads("mac", links.pipzeAiApp, links.mt5Mac),
};
