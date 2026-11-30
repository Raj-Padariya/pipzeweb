import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Hero } from "@/components/home/Hero";
import { Instruments } from "@/components/home/Instruments";
import { ScratchWin } from "@/components/home/ScratchWin";
import { TradeWin } from "@/components/home/TradeWin";
import { LiveQuotes } from "@/components/home/LiveQuotes";
import { StpBroker } from "@/components/home/StpBroker";
import { Platforms } from "@/components/home/Platforms";
import { StartSteps } from "@/components/home/StartSteps";
import { AwardBand } from "@/components/home/AwardBand";
import { AccountTypes } from "@/components/home/AccountTypes";
import { WhyChoose } from "@/components/home/WhyChoose";
import { LiquidityProviders } from "@/components/home/LiquidityProviders";
import { IbProgram } from "@/components/home/IbProgram";
import { BonusBanner } from "@/components/home/BonusBanner";
import { FundSecurity } from "@/components/home/FundSecurity";
import { StartTrading } from "@/components/home/StartTrading";
import { HomeFaq } from "@/components/home/HomeFaq";

// Bands alternate light / dark like the honorpro.com reference.
export default function Home() {
  return (
    <MarketDataProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <Instruments />
        <ScratchWin />
        <LiveQuotes />
        <TradeWin />
        <AccountTypes />
        <BonusBanner />
        <Platforms />
        <StartSteps />
        <StpBroker />
        <LiquidityProviders />
        <AwardBand />
        <WhyChoose />
        <IbProgram />
        <FundSecurity />
        <HomeFaq />
        <StartTrading />
      </main>
      <Footer />
    </MarketDataProvider>
  );
}
