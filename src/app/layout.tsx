import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Pipze – Best Forex Trading Platform 2026 | Top Global Broker",
  description:
    "Experience stress-free and profitable forex trading with Pipze. True STP trading with 0.0 pip spreads, fast execution and 1,000+ CFDs on MT5.",
  icons: { icon: "/images/favicon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${sora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col overflow-x-clip">{children}</body>
    </html>
  );
}
