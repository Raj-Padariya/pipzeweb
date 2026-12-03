import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { PageHero } from "@/components/inner/PageHero";
import { InstrumentsExplorer } from "@/components/inner/InstrumentsExplorer";
import { InstrumentIcon } from "@/components/inner/InstrumentIcon";
import { ArtPanel } from "@/components/art/Art";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { links } from "@/content/site";
import { instrumentCategories, instrumentsPage } from "@/content/trading-instruments";

export const metadata: Metadata = {
  title: "Forex Trading Instruments | Pipze Global Broker",
  description: instrumentsPage.intro,
};

function HeroPanel() {
  return (
    <div className="relative rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] sm:p-8">
      <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Markets on Pipze</p>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {instrumentCategories.map((c) => (
          <li key={c.id} className="rounded-2xl bg-surface-muted p-4 ring-1 ring-brand-300/30 transition hover:-translate-y-0.5">
            <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] text-gold-400">
              <InstrumentIcon name={c.icon} className="size-5" />
            </span>
            <p className="mt-3 font-display text-2xl font-bold text-brand-700 tabular-nums">{c.instruments.length}</p>
            <p className="text-xs text-muted">{c.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TradingInstrumentsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "About Trading", href: "/forex-trading/overview" }, { label: "All Trading Instruments" }]}
          eyebrow="Trading Instruments"
          title={
            <>
              All Trading <span>Instruments</span>
            </>
          }
          text={instrumentsPage.intro}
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
          aside={<HeroPanel />}
        />

        {/* Same surface as the hero, so drop the top padding to keep the table close under it. */}
        <Section tone="muted" className="pt-0!">
          <InstrumentsExplorer categories={instrumentCategories} disclaimer={instrumentsPage.disclaimer} />
        </Section>

        <Section tone="dark" glow="top">
          <ArtPanel id="instruments-cta" glyph="rocket" className="flex flex-col items-start gap-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                {instrumentsPage.cta.title}
                <span className="text-gold-400">.</span>
              </h2>
              <p className="mt-2 text-white/80">{instrumentsPage.cta.text}</p>
            </div>
            <ButtonLink href={links.register} size="lg">
              Open Live Account Now
            </ButtonLink>
          </ArtPanel>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
