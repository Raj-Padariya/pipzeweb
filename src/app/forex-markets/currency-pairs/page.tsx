import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { ForexPairAnatomy } from "@/components/inner/ForexPairAnatomy";
import { ForexLiveTable } from "@/components/inner/ForexLiveTable";
import { MarketDetailSections } from "@/components/inner/MarketDetailSections";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import {
  forexAccountRows,
  forexAccounts,
  forexFaqs,
  forexHero,
  forexIntro,
  forexQuotesNote,
  forexRecommendedAccount,
} from "@/content/forex-market";

export const metadata: Metadata = {
  title: "Forex Markets | Pipze | Currency Pairs | CFD Trading",
  description: forexHero.text,
};

export default function ForexCurrencyPairsPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Markets" }, { label: "Forex" }]}
            eyebrow="Forex Trading"
            title={
              <>
                Forex CFD Trading with a <span>Leading Forex Broker</span>
              </>
            }
            text={forexHero.text}
            actions={
              <>
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href={links.demo} variant="outline" size="lg">
                  Open Demo Account
                </ButtonLink>
              </>
            }
            aside={<ForexPairAnatomy />}
            banner="/images/markets/forex/banner.webp"
          />

          <Section tone="light">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionHeading
                  align="left"
                  eyebrow="Forex Basics"
                  title={
                    <>
                      What is <span>Forex Trading?</span>
                    </>
                  }
                />

              </div>
              <Reveal variant="right" className="space-y-5 text-base leading-relaxed text-muted">
                {forexIntro.map((paragraph, i) => (
                  <p key={paragraph} className={i === forexIntro.length - 1 ? "font-semibold text-ink" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            </div>
          </Section>

          <Section tone="muted">
            <SectionHeading
              eyebrow="Live Prices"
              title={
                <>
                  Popular Foreign <span>Exchange Markets</span>
                </>
              }
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <Reveal>
                <ForexLiveTable />
              </Reveal>
              <Reveal variant="right" className="overflow-hidden rounded-[1.75rem] lg:sticky lg:top-28 lg:self-start">
                <Image
                  src="/images/markets/forex/popular-bg.webp"
                  alt="Empowering Traders Worldwide — Globally STP Broker"
                  width={600}
                  height={376}
                  className="h-auto w-full"
                />
              </Reveal>
            </div>
            <div className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-xs leading-relaxed text-muted">{forexQuotesNote}</p>
              <ButtonLink href="/forex-trading/instruments" variant="outline">
                See all Product
              </ButtonLink>
            </div>
          </Section>

          <MarketDetailSections
            imageDir="forex"
            whyTitle={
              <>
                Why trade forex with <span>Pipze?</span>
              </>
            }
            accounts={forexAccounts}
            recommended={forexRecommendedAccount}
            accountRows={forexAccountRows}
            faqs={forexFaqs}
          />

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
