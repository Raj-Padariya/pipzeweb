import type { Metadata } from "next";
import { TradingOverviewView } from "@/components/inner/TradingOverviewView";
import { comparisonAccounts, comparisonRows, overviewFaqs, recommendedAccount, whyChoosePoints } from "@/content/trading-overview";

export const metadata: Metadata = {
  title: "Forex Trading Overview | Pipze Low Spread Broker",
  description:
    "Trade in top financial markets with Pipze. Access 1,000+ CFD products on MetaTrader 5, Web Trader and the Pipze mobile app with spreads from 0.0 pips.",
};

export default function TradingOverviewPage() {
  return (
    <TradingOverviewView
      pageLabel="Overview"
      banner="/images/trading/overview/banner.webp"
      introImage="/images/trading/overview/tradingbrokerplatform.webp"
      comparison={{ eyebrow: "Accounts", accounts: comparisonAccounts, recommended: recommendedAccount, rows: comparisonRows }}
      whyChoose={whyChoosePoints}
      faqs={overviewFaqs}
    />
  );
}
