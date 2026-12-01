import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { marketAnalysisLive, marketTools, signalFaqs, tradeSignalIntro } from "@/content/market-analysis";

export const metadata: Metadata = {
  title: "Forex Trading Signals | Pipze",
  description: "Daily forex trading signals from Trading Central — entry and exit levels, stop-loss and market direction.",
};

const signalParts = [
  { label: "Direction", value: "Buy / Sell bias" },
  { label: "Entry & exit", value: "Suggested levels" },
  { label: "Stop-loss", value: "Risk level per idea" },
  { label: "Languages", value: "English · Hindi · Arabic" },
];

const otherTools = marketTools.filter((tool) => tool.key !== "signals");

export default function TradingSignalsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Market Analysis", href: "/forex-market-analysis" }, { label: "Trading Signal" }]}
          eyebrow="Trading Signal"
          title={
            <>
              Daily trade ideas from <span>our analysts</span>
            </>
          }
          text="Stay ahead of the markets with our daily forex trading signals to spot the latest market opportunities."
          actions={
            <>
              <ButtonLink href={marketAnalysisLive.signals} size="lg">
                Get Daily Signals
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="What is a Trade Signal"
              title={
                <>
                  Know when to <span>enter and exit</span>
                </>
              }
              text={tradeSignalIntro}
            />
            <Reveal variant="right">
              <dl className="grid gap-3 sm:grid-cols-2">
                {signalParts.map((part) => (
                  <div key={part.label} className="rounded-[24px] border border-line bg-white p-6">
                    <dt className="text-xs font-semibold tracking-wider text-brand-700 uppercase">{part.label}</dt>
                    <dd className="mt-2 font-display text-lg font-bold text-ink">{part.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <SectionHeading
              align="left"
              eyebrow="Trading Central"
              title={
                <>
                  Receive daily forex signals from <span>Trading Central</span>
                </>
              }
              text="Sign up with your name, Pipze account number and email, choose English, Hindi or Arabic, and get the day's trade ideas delivered to you."
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={marketAnalysisLive.signals} size="lg">
                Subscribe Now
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Account
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Explore More Tools"
            title={
              <>
                More ways to read the <span>market</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {otherTools.map((tool, i) => (
              <Reveal key={tool.key} delay={i * 80} className="group flex flex-col rounded-[28px] border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-brand-700/30">
                <h3 className="font-display text-xl font-bold text-ink">{tool.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{tool.text}</p>
                <Link href={tool.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:gap-2.5">
                  Learn more <span aria-hidden>→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>

        <PlatformFaq items={signalFaqs} />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
