import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { CommodityFamiliesPanel } from "@/components/inner/CommodityFamiliesPanel";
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
import { indicesAccountRows } from "@/content/indices-market";
import {
  commoditiesFaqs,
  commoditiesHero,
  commoditiesIntro,
  commoditiesSteps,
  commodityTypes,
  commodityTypesIntro,
} from "@/content/commodities-market";

export const metadata: Metadata = {
  title: "Commodities Trading | Pipze | CFD Trading",
  description: commoditiesHero.text,
};

export default function CommoditiesPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Markets" }, { label: "Commodities" }]}
            eyebrow="Markets"
            title={
              <>
                Commodities <span>Trading</span>
              </>
            }
            text={commoditiesHero.text}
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
            aside={<CommodityFamiliesPanel />}
            banner="/images/markets/commodities/banner.webp"
          />

          <Section tone="light">
            <div className="mx-auto max-w-3xl">
              <SectionHeading
                align="center"
                eyebrow="Commodities Basics"
                title={
                  <>
                    What are commodities <span>in trading?</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-5 text-center text-base leading-relaxed text-muted">
                {commoditiesIntro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
            </div>
          </Section>

          <Section tone="muted">
            <SectionHeading
              eyebrow="Live Prices"
              title={
                <>
                  Global Commodities <span>Specification</span>
                </>
              }
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <Reveal>
                <ForexLiveTable category={["metals", "energies"]} title="Commodities" maxRows={10} />
              </Reveal>
              <Reveal variant="right" className="overflow-hidden rounded-[1.75rem] lg:sticky lg:top-28 lg:self-start">
                <Image
                  src="/images/markets/commodities/popular-bg.webp"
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
            imageDir="commodities"
            whyTitle={
              <>
                Why Trade Commodities with <span>Pipze?</span>
              </>
            }
            steps={commoditiesSteps}
            accounts={forexAccounts}
            recommended={forexRecommendedAccount}
            accountRows={indicesAccountRows}
            faqs={commoditiesFaqs}
            beforeSteps={
              <Section tone="light" className="border-t border-line">
                <SectionHeading
                  eyebrow="Diversify"
                  title={
                    <>
                      Types of <span>Commodities</span>
                    </>
                  }
                  text={commodityTypesIntro}
                />
                <div className="mt-14 space-y-16 lg:space-y-24">
                  {commodityTypes.map((type, i) => (
                    <div key={type.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                      <Reveal variant={i % 2 ? "right" : undefined} className={i % 2 ? "lg:order-2" : undefined}>
                        <div className="group relative">
                          <div aria-hidden className="absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-br from-brand-700/10 to-gold-400/20 transition group-hover:-inset-4" />
                          <div className="overflow-hidden rounded-[28px]">
                            <Image
                              src={type.image.src}
                              alt={type.image.alt}
                              width={type.image.width}
                              height={type.image.height}
                              className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                          <span className="absolute -top-5 left-6 grid size-14 place-items-center rounded-2xl bg-gold-400 font-display text-xl font-bold text-brand-950 shadow-lg">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </Reveal>
                      <Reveal variant={i % 2 ? undefined : "right"}>
                        <h3 className="font-display text-3xl font-bold text-ink">{type.title}</h3>
                        <p className="mt-4 text-base leading-relaxed text-muted">{type.text}</p>
                        <ButtonLink href={links.register} className="mt-6">
                          Open Live Account
                        </ButtonLink>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </Section>
            }
          />

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
