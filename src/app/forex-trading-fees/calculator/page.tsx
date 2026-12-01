import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { CalculatorShortcutsPanel } from "@/components/inner/CalculatorShortcutsPanel";
import { TradingCalculator } from "@/components/inner/TradingCalculator";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { links } from "@/content/site";

// Hero copy is verbatim from pipze.com/forex-trading-fees/calculator (it repeats the Swap Rates intro there too).
const heroText = "Unlock the potential to maximise your overnight earnings or minimise swap costs across our diverse range of trading products";

export const metadata: Metadata = {
  title: "Trading Calculator | Pipze",
  description: "Use our comprehensive forex calculator to measure your potential profits, losses, and more.",
};

export default function CalculatorPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Trading Fees" }, { label: "Trading Calculator" }]}
            eyebrow="Trading Fees"
            title={
              <>
                Trading <span>Calculator</span>
              </>
            }
            text={heroText}
            actions={
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
            }
            aside={<CalculatorShortcutsPanel />}
            banner="/images/fees/calculator/banner.webp"
          />

          <Section tone="muted" id="calculator" className="scroll-mt-20">
            <SectionHeading
              eyebrow="Live prices"
              title={
                <>
                  Forex <span>Calculator</span>
                </>
              }
              text="Use our comprehensive forex calculator to measure your potential profits, losses, and more."
            />
            <div className="mt-12">
              <TradingCalculator />
            </div>
            <p className="mt-4 text-xs text-muted">
              Contract size: 100,000 units per lot for forex and 100 oz for gold (XAUUSD). Swap figures use the indicative rates from our Swap Rates page.
            </p>
          </Section>

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
