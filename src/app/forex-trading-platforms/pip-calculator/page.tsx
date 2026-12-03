import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { PipCalculator } from "@/components/tools/ToolCalculators";
import { FormulaBand, FormulaScene, MoreTools } from "@/components/tools/ToolsArt";
import { IconTile, lightCard } from "@/components/academy/AcademyArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { pipFaqs, pipPage, pipSizes } from "@/content/analysis-tools";

export const metadata: Metadata = { title: "Pip Calculator | Pipze", description: pipPage.text };

export default function PipCalculatorPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Trading Tools" }, { label: "Pip Calculator" }]}
            eyebrow="Trading Tools"
            title={
              <>
                Pip <span>Calculator</span>
              </>
            }
            text={pipPage.text}
            actions={
              <>
                <ButtonLink href="#calculator" size="lg">
                  Calculate Pip Value
                </ButtonLink>
                <ButtonLink href={links.register} variant="outline" size="lg">
                  Open Live Account
                </ButtonLink>
              </>
            }
            aside={
              <FormulaScene
                id="pip-hero"
                icon="target"
                label="Pip value"
                formula="Pip Size × Contract Size × Lots"
                rows={[
                  ["Instrument", "EUR/USD"],
                  ["Pip size", "0.0001"],
                  ["Contract size", "100,000"],
                  ["Trade size", "1.00 lot"],
                ]}
                result={["Value per pip", "$10.00"]}
              />
            }
          />

          <Section tone="muted" id="calculator" className="scroll-mt-20">
            <SectionHeading
              eyebrow="Pip Calculator"
              title={
                <>
                  Measure every pip <span>in your currency</span>
                </>
              }
              text="Choose a pair, your account currency, lot size and the number of pips to see what each move is worth."
            />
            <Reveal className="mt-12">
              <PipCalculator />
            </Reveal>
          </Section>

          <FormulaBand
            id="pip"
            eyebrow="How it works"
            title={
              <>
                How pip value is <span>calculated</span>
              </>
            }
            lead={pipPage.lead}
            formula={pipPage.formula}
          >
            <p>{pipPage.example}</p>
          </FormulaBand>

          <Section tone="light">
            <SectionHeading
              eyebrow="Pip sizes"
              title={
                <>
                  The smallest move, <span>by instrument</span>
                </>
              }
              text="A pip is the smallest unit of price change. Its size varies across trading instruments:"
            />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {pipSizes.map((p, i) => (
                <li key={p.group}>
                  <Reveal delay={i * 60} className={`group flex h-full flex-col p-6 ${lightCard}`}>
                    <IconTile name="target" size="sm" />
                    <p className="mt-5 font-mono text-2xl font-bold text-brand-700">{p.size}</p>
                    <p className="mt-1 text-xs font-bold tracking-wider text-muted uppercase">{p.note}</p>
                    <p className="mt-3 text-sm font-semibold text-ink">{p.group}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Section>

          <Section tone="muted">
            <SectionHeading
              align="center"
              eyebrow="FAQ"
              title={
                <>
                  Pip <span>questions</span>
                </>
              }
            />
            <Faq items={pipFaqs} />
          </Section>

          <MoreTools current="pip" />
          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
