import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { AccountTypes } from "@/components/home/AccountTypes";

import { StartTrading } from "@/components/home/StartTrading";
import { FundSecurity } from "@/components/home/FundSecurity";
import { IntentFlow, LightHero, ShowcaseGrid } from "@/components/home2/Home2Dark";
import { Home2Bento, Home2Marquee, Home2Steps } from "@/components/home2/Home2Sections";
import { Home2Partner, Home2Platforms } from "@/components/home2/Home2More";
import { Home2Awards, Home2Bonus, Home2Instruments, Home2Stp, Home2Why } from "@/components/home2/Home2Extra";
import { Home2Faq, Home2LiveQuotes, Home2ScratchWin, Home2TradeWin } from "@/components/home2/Home2Promos";

export const metadata: Metadata = {
  title: "Pipze | Trade the World with Modern Precision",
  description: "Trade forex, indices, metals, energies, futures and crypto on MetaTrader 5 with spreads from 0.0 pips and leverage up to 1:500.",
};

export default function HomeV2Page() {
  return (
    <MarketDataProvider>
      <Header />
      <main className="flex-1 bg-white">
        <LightHero />
        <IntentFlow />
        <Home2Bento />
        <ShowcaseGrid />
        {/* From here on the order mirrors the main home page (src/app/page.tsx). */}
        <Home2Instruments />
        <Home2ScratchWin />
        <AccountTypes />
        <Home2TradeWin />
        <Home2LiveQuotes />
        <Home2Bonus />
        <Home2Platforms />
        <Home2Steps />

        <Home2Stp />
        <Home2Marquee />
        <Home2Awards />
        <Home2Why />
        <Home2Partner />
        <FundSecurity />
        <Home2Faq />
        <StartTrading />
      </main>
      <Footer />
    </MarketDataProvider>
  );
}
