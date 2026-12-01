import type { Metadata } from "next";
import { TradingOverviewView } from "@/components/inner/TradingOverviewView";
import { MarketPulsePanel } from "@/components/inner/MarketPulsePanel";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { marketsAccounts, marketsComparisonRows, marketsComparisonText, marketsFaqs, marketsWhyChoose } from "@/content/trading-markets";

export const metadata: Metadata = {
  title: "Forex Markets | Pipze | CFD Trading | Forex Trading",
  description: "Trade in top financial markets with Pipze today. Access 1,000+ CFD products on MetaTrader 5, Web Trader and the Pipze mobile app.",
};

export default function ForexMarketsPage() {
  return (
    <TradingOverviewView
      pageLabel="Market"
      banner="/images/markets/market/banner.webp"
      introImage="/images/markets/market/trading-with-pipze.webp"
      comparisonCta={{ background: "/images/markets/market/chart.webp", person: "/images/markets/market/person.webp" }}
      heroAside={
        <MarketDataProvider>
          <MarketPulsePanel />
        </MarketDataProvider>
      }
      comparison={{ eyebrow: "Empowering Traders Worldwide", text: marketsComparisonText, accounts: marketsAccounts, rows: marketsComparisonRows }}
      whyChoose={marketsWhyChoose}
      faqs={marketsFaqs}
    />
  );
}
