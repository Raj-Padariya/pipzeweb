import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Hero } from "@/components/home5/Hero";
import { Instruments } from "@/components/home5/Instruments";
import { ScratchWin } from "@/components/home5/ScratchWin";
import { TradeWin } from "@/components/home5/TradeWin";
import { LiveQuotes } from "@/components/home5/LiveQuotes";
import { StpBroker } from "@/components/home5/StpBroker";
import { Platforms } from "@/components/home5/Platforms";
import { StartSteps } from "@/components/home5/StartSteps";
import { AwardBand } from "@/components/home5/AwardBand";
import { AccountTypes } from "@/components/home5/AccountTypes";
import { WhyChoose } from "@/components/home5/WhyChoose";
import { PipzeFunded } from "@/components/home5/PipzeFunded";
import { IbProgram } from "@/components/home5/IbProgram";
import { BonusBanner } from "@/components/home5/BonusBanner";
import { FundSecurity } from "@/components/home5/FundSecurity";
import { StartTrading } from "@/components/home5/StartTrading";
import { HomeFaq } from "@/components/home5/HomeFaq";
import { BonusPopup } from "@/components/home5/BonusPopup";

export default function HomeV5Page() {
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
        <AwardBand />
        <WhyChoose />
        <PipzeFunded />
        <IbProgram />
        <FundSecurity />
        <HomeFaq />
        <StartTrading />
      </main>
      <Footer />
      <BonusPopup />
    </MarketDataProvider>
  );
}
