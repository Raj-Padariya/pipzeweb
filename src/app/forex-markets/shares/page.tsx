import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { SharesSessionPanel } from "@/components/inner/SharesSessionPanel";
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
import { sharesAccountRows, sharesFaqs, sharesHero, sharesIntro, sharesSteps } from "@/content/shares-market";

export const metadata: Metadata = {
  title: "Shares Trading | Pipze | CFD Trading",
  description: sharesHero.text,
};

export default function SharesPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Markets" }, { label: "Shares CFD" }]}
            eyebrow="Markets"
            title={
              <>
                Shares <span>Trading</span>
              </>
            }
            text={sharesHero.text}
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
            aside={<SharesSessionPanel />}
            banner="/images/markets/shares/banner.webp"
          />

          <Section tone="light">
            <div className="mx-auto max-w-3xl">
              <SectionHeading
                align="center"
                eyebrow="Shares Basics"
                title={
                  <>
                    What are <span>Shares?</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-5 text-center text-base leading-relaxed text-muted">
                {sharesIntro.map((paragraph) => (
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
                  Popular Shares <span>Specification</span>
                </>
              }
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <Reveal>
                <ForexLiveTable category="shares" title="Popular shares" maxRows={10} />
              </Reveal>
              <Reveal variant="right" className="overflow-hidden rounded-[1.75rem] lg:sticky lg:top-28 lg:self-start">
                <Image
                  src="/images/markets/shares/popular-bg.webp"
                  alt="Empowering Traders Worldwide — Globally STP Broker"
                  width={1024}
                  height={641}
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
            imageDir="shares"
            whyTitle={
              <>
                Why Trade Shares with <span>Pipze?</span>
              </>
            }
            steps={sharesSteps}
            stepsImage={{
              src: "/images/markets/shares/how-does-forex-trading-work-with-pipze.webp",
              width: 612,
              height: 537,
              alt: "How Does Forex Trading Work With Pipze",
            }}
            accounts={forexAccounts}
            recommended={forexRecommendedAccount}
            accountRows={sharesAccountRows}
            faqs={sharesFaqs}
          />

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
