import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { SpreadFormulaPanel } from "@/components/inner/SpreadFormulaPanel";
import { AccountSpreadsTabs } from "@/components/inner/AccountSpreadsTabs";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { lowSpreads, openAccount, spreadCalculation, spreadPointNotes, spreadsHero, whatAreSpreads } from "@/content/fees-spreads";

export const metadata: Metadata = { title: "Spreads | Pipze", description: spreadsHero.text };

const img = (file: string) => `/images/fees/spreads/${file}`;

const spreadTabs = [
  { label: "Currency", category: "currency" as const },
  { label: "Metals", category: "metals" as const },
  { label: "Global Indices", category: "indices" as const },
  { label: "Shares", category: "shares" as const },
];

export default function SpreadsPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Trading Fees" }, { label: "Spreads" }]}
            eyebrow="Trading Fees"
            title={
              <>
                <span>Spreads</span>
              </>
            }
            text={spreadsHero.text}
            actions={
              <>
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href="#live-spreads" variant="outline" size="lg">
                  View live spreads
                </ButtonLink>
              </>
            }
            aside={<SpreadFormulaPanel />}
            banner={img("banner.webp")}
          />

          <Section tone="light">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <SectionHeading
                  align="left"
                  eyebrow="Trading costs"
                  title={
                    <>
                      What are <span>Spreads?</span>
                    </>
                  }
                />
                <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                  {whatAreSpreads.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </Reveal>
              </div>
              <Reveal variant="right" className="relative mx-auto w-full max-w-sm">
                <div aria-hidden className="absolute inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-brand-700/15 to-gold-400/25 blur-2xl" />
                <Image src={img("how-are-spreads-calculated.webp")} alt="How Are Spreads Calculated" width={358} height={426} className="h-auto w-full" />
              </Reveal>
            </div>
          </Section>

          <Section tone="dark" glow="top">
            <div className="grid gap-6 lg:grid-cols-2">
              <Reveal className="band-card rounded-[28px] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white">
                    <Image src={img("spread-calculate.webp")} alt="Spread Calculate" width={25} height={24} />
                  </span>
                  <h2 className="font-display text-2xl font-bold text-ink">{spreadCalculation.title}</h2>
                </div>
                <p className="mt-4 text-base leading-relaxed text-muted">{spreadCalculation.intro}</p>
                <p className="mt-5 rounded-2xl bg-brand-700 px-5 py-4 font-mono text-sm font-semibold text-gold-400 sm:text-base">
                  {spreadCalculation.formula}
                </p>
                <p className="mt-5 text-sm font-semibold text-ink">Where:</p>
                <dl className="mt-3 space-y-3">
                  {spreadCalculation.where.map((w) => (
                    <div key={w.term} className="rounded-2xl bg-surface-muted p-4">
                      <dt className="text-sm font-semibold text-accent">{w.term}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted">{w.text}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={100} className="band-card flex flex-col rounded-[28px] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white">
                    <Image src={img("spread-calculate.webp")} alt="" width={25} height={24} />
                  </span>
                  <h2 className="font-display text-2xl font-bold text-ink">{lowSpreads.title}</h2>
                </div>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                  {lowSpreads.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <Image
                  src={img("low-industry-leading-forex-spreads.webp")}
                  alt="Low Industry Leading Forex Spreads"
                  width={469}
                  height={438}
                  className="mx-auto mt-auto h-auto w-full max-w-xs pt-6"
                />
              </Reveal>
            </div>
          </Section>

          <section id="live-spreads" className="relative isolate overflow-hidden bg-surface py-20 sm:py-24">
            <Image src={img("market-table-bg.webp")} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
            <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[26rem]">
              <Image src={img("forex-acc-bg.webp")} alt="" fill sizes="100vw" className="object-cover opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
            </div>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <SectionHeading
                  align="left"
                  eyebrow="Live spreads"
                  title={
                    <>
                      Open Your Forex Trading Account <span>Today</span>
                    </>
                  }
                  text={openAccount.text}
                />
                <ButtonLink href={links.register} size="lg" className="shrink-0">
                  {openAccount.cta}
                </ButtonLink>
              </div>
              <AccountSpreadsTabs tabs={spreadTabs} />
              <Reveal className="mt-8 rounded-[24px] border border-line bg-white/90 p-6">
                <p className="text-sm font-semibold text-ink">Spread points are measured:</p>
                <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
                  {spreadPointNotes.map((note) => (
                    <li key={note} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-400" />
                      {note}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
