import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { IndicesWorldPanel } from "@/components/inner/IndicesWorldPanel";
import { PopularIndicesCards } from "@/components/inner/PopularIndicesCards";
import { ForexLiveTable } from "@/components/inner/ForexLiveTable";
import { MarketDetailSections } from "@/components/inner/MarketDetailSections";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { forexAccounts, forexQuotesNote, forexRecommendedAccount } from "@/content/forex-market";
import { indicesAccountRows, indicesFaqs, indicesHero, indicesIntro, indicesIntroClosing } from "@/content/indices-market";

export const metadata: Metadata = {
  title: "Indices Trading | Pipze | CFD Trading",
  description: indicesHero.text,
};

export default function IndicesPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Markets" }, { label: "Indices" }]}
            eyebrow="Markets"
            title={
              <>
                Indices <span>Trading</span>
              </>
            }
            text={indicesHero.text}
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
            aside={<IndicesWorldPanel />}
            banner="/images/markets/indices/banner.webp"
          />

          <Section tone="light">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <SectionHeading
                  align="left"
                  eyebrow="Indices Basics"
                  title={
                    <>
                      What are indices <span>in trading?</span>
                    </>
                  }
                />
                <Reveal className="mt-6 space-y-5 text-base leading-relaxed text-muted">
                  {indicesIntro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Reveal>

              </div>
              <Reveal variant="right" className="rounded-[28px] border border-line bg-surface-muted p-5 sm:p-7 lg:self-center">
                <p className="text-sm font-semibold text-ink">Some of the most traded stock market indices include:</p>
                <div className="mt-4">
                  <PopularIndicesCards />
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted">{indicesIntroClosing}</p>
              </Reveal>
            </div>
          </Section>

          <Section tone="muted">
            <SectionHeading
              eyebrow="Live Prices"
              title={
                <>
                  Global Indices <span>Specification</span>
                </>
              }
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <Reveal>
                <ForexLiveTable category="indices" title="Global indices" maxRows={11} />
              </Reveal>
              <Reveal variant="right" className="overflow-hidden rounded-[1.75rem] lg:sticky lg:top-28 lg:self-start">
                <Image
                  src="/images/markets/indices/popular-bg.webp"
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
            imageDir="indices"
            whyTitle={
              <>
                Why Trade Indices with <span>Pipze?</span>
              </>
            }
            accounts={forexAccounts}
            recommended={forexRecommendedAccount}
            accountRows={indicesAccountRows}
            faqs={indicesFaqs}
          />

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
