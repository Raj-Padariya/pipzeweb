import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { ProfitCalculator } from "@/components/tools/ToolCalculators";
import { FormulaBand, FormulaScene, MoreTools } from "@/components/tools/ToolsArt";
import { goldBadge, lightCard } from "@/components/academy/AcademyArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { pipSizes, profitFaqs, profitPage } from "@/content/analysis-tools";

export const metadata: Metadata = { title: "Profit Calculator | Pipze", description: profitPage.text };

export default function ProfitCalculatorPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Market Analysis", href: "/forex-market-analysis" }, { label: "Profit Calculator" }]}
            eyebrow="Market Analysis"
            title={
              <>
                Profit <span>Calculator</span>
              </>
            }
            text={profitPage.text}
            actions={
              <>
                <ButtonLink href="#calculator" size="lg">
                  Calculate Profit
                </ButtonLink>
                <ButtonLink href={links.register} variant="outline" size="lg">
                  Open Live Account
                </ButtonLink>
              </>
            }
            aside={
              <FormulaScene
                id="profit-hero"
                icon="dollar"
                label="Buy EUR/USD"
                formula="(Close − Open) × Contract Size × Lots"
                rows={[
                  ["Open price", "1.0900"],
                  ["Close price", "1.0950"],
                  ["Volume", "1.00 lot"],
                  ["Move", "+50.0 pips"],
                ]}
                result={["Profit", "+$500.00"]}
              />
            }
          />

          <Section tone="muted" id="calculator" className="scroll-mt-20">
            <SectionHeading
              eyebrow="Pipze MT5"
              title={
                <>
                  Calculate your <span>profit or loss</span>
                </>
              }
              text="Prices are pre-filled from the live feed — change the open and close levels to test different outcomes."
            />
            <Reveal className="mt-12">
              <ProfitCalculator />
            </Reveal>
          </Section>

          <Section tone="light">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <SectionHeading
                  align="left"
                  eyebrow="Order details"
                  title={
                    <>
                      What each field <span>means</span>
                    </>
                  }
                />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                  {profitPage.howToUse.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Reveal>
              <ol className="grid gap-3 sm:grid-cols-2">
                {profitPage.orderDetails.map((d, i) => (
                  <li key={d.term}>
                    <Reveal delay={(i % 2) * 70} className={`h-full p-6 ${lightCard}`}>
                      <span className={`${goldBadge} size-9 text-sm`}>{i + 1}</span>
                      <p className="mt-4 font-display text-lg font-bold text-ink">{d.term}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          <FormulaBand
            id="profit"
            eyebrow="Stop Loss & Take Profit"
            title={
              <>
                Plan your exits <span>in advance</span>
              </>
            }
            lead={profitPage.stopLoss}
            formula={profitPage.formula}
          >
            <p>For a Sell order the direction is reversed, so you profit when the close price is below the open price. A pip is the smallest unit of price change:</p>
            <ul className="space-y-1.5">
              {pipSizes.map((p) => (
                <li key={p.group} className="flex gap-2">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-400" />
                  <span>
                    {p.group} — <span className="font-mono text-ink">{p.size}</span>
                  </span>
                </li>
              ))}
            </ul>
          </FormulaBand>

          <Section tone="light">
            <SectionHeading
              align="center"
              eyebrow="FAQ"
              title={
                <>
                  Profit calculator <span>questions</span>
                </>
              }
            />
            <Faq items={profitFaqs} />
          </Section>

          <MoreTools current="profit" />
          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
