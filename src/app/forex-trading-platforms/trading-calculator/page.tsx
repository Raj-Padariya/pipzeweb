import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { CalculatorShortcutsPanel } from "@/components/inner/CalculatorShortcutsPanel";
import { TradingCalculator } from "@/components/inner/TradingCalculator";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { MoreTools } from "@/components/tools/ToolsArt";
import { IconTile, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { tradingCalcFaqs, tradingCalcPage } from "@/content/analysis-tools";

export const metadata: Metadata = { title: "Trading Calculator | Pipze", description: tradingCalcPage.text };

// Matches tradingCalcPage.formulas order: margin, pip value, profit, swaps.
const formulaIcons: IconName[] = ["wallet", "target", "dollar", "swap"];

export default function TradingCalculatorPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Trading Tools" }, { label: "Trading Calculator" }]}
            eyebrow="Trading Tools"
            title={
              <>
                Trading <span>Calculator</span>
              </>
            }
            text={tradingCalcPage.text}
            actions={
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
            }
            aside={<CalculatorShortcutsPanel />}
          />

          <Section tone="muted" id="calculator" className="scroll-mt-20">
            <SectionHeading
              eyebrow="Live prices"
              title={
                <>
                  Enter your <span>trade</span>
                </>
              }
              text="Plug in your trade once and switch between tools — every result is recalculated from live market prices."
            />
            <div className="mt-12">
              <TradingCalculator />
            </div>
            <p className="mt-4 text-xs text-muted">Contract size: 100,000 units per lot for forex and 100 oz for gold (XAUUSD). Results are reference values only.</p>
          </Section>

          <Section tone="dark" glow="top">
            <SectionHeading
              align="center"
              eyebrow="How it works"
              title={
                <>
                  One calculator, <span>four answers</span>
                </>
              }
              text={tradingCalcPage.note}
            />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tradingCalcPage.formulas.map((f, i) => (
                <li key={f.label}>
                  <Reveal delay={i * 70} className="group band-card relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7">
                    <Ribbons id={`tc-formula-${i}`} tone="dark" className="inset-0 h-full w-full opacity-60" />
                    <IconTile name={formulaIcons[i]} tone="dark" />
                    <p className="mt-6 font-display text-xl font-bold text-ink">{f.label}</p>
                    <p className="mt-3 rounded-xl bg-white/5 px-3 py-2.5 font-mono text-sm leading-relaxed text-gold-400 ring-1 ring-white/10">{f.formula}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Section>

          <Section tone="light">
            <SectionHeading
              align="center"
              eyebrow="FAQ"
              title={
                <>
                  Trading calculator <span>questions</span>
                </>
              }
            />
            <Faq items={tradingCalcFaqs} />
          </Section>

          <MoreTools current="trading" />
          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
