import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { MarginCalculator } from "@/components/tools/ToolCalculators";
import { FormulaBand, FormulaScene, MoreTools } from "@/components/tools/ToolsArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { marginFaqs, marginPage } from "@/content/analysis-tools";

export const metadata: Metadata = { title: "Margin Calculator | Pipze", description: marginPage.text };

export default function MarginCalculatorPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Trading Tools" }, { label: "Margin Calculator" }]}
            eyebrow="Trading Tools"
            title={
              <>
                Margin <span>Calculator</span>
              </>
            }
            text={marginPage.text}
            actions={
              <>
                <ButtonLink href="#calculator" size="lg">
                  Calculate Margin
                </ButtonLink>
                <ButtonLink href={links.register} variant="outline" size="lg">
                  Open Live Account
                </ButtonLink>
              </>
            }
            aside={
              <FormulaScene
                id="margin-hero"
                icon="wallet"
                label="Margin ticket"
                formula="(Lots × Contract × Price) ÷ Leverage"
                rows={[
                  ["Instrument", "EUR/USD"],
                  ["Trade size", "1.00 lot"],
                  ["Price", "1.0900"],
                  ["Leverage", "1:100"],
                ]}
                result={["Required margin", "$1,090"]}
              />
            }
          />

          <Section tone="muted" id="calculator" className="scroll-mt-20">
            <SectionHeading
              eyebrow="Margin Calculator"
              title={
                <>
                  Know your margin <span>before you trade</span>
                </>
              }
              text="Pick an instrument, your account currency and leverage — the required margin updates as you type."
            />
            <Reveal className="mt-12">
              <MarginCalculator />
            </Reveal>
          </Section>

          <FormulaBand
            id="margin"
            eyebrow="How it works"
            title={
              <>
                How margin is <span>calculated</span>
              </>
            }
            lead={marginPage.lead}
            formula={marginPage.formula}
          >
            <p>{marginPage.example}</p>
          </FormulaBand>

          <Section tone="light">
            <SectionHeading
              align="center"
              eyebrow="FAQ"
              title={
                <>
                  Margin <span>questions</span>
                </>
              }
            />
            <Faq items={marginFaqs} />
          </Section>

          <MoreTools current="margin" />
          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
