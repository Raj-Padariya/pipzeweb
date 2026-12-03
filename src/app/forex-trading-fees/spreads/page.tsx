import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { SpreadFormulaPanel } from "@/components/inner/SpreadFormulaPanel";
import { AccountSpreadsTabs } from "@/components/inner/AccountSpreadsTabs";
import { Chip, ScenePanel, Tile, lightCard } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { lowSpreads, openAccount, spreadCalculation, spreadPointNotes, spreadsHero, whatAreSpreads } from "@/content/fees-spreads";

export const metadata: Metadata = { title: "Spreads | Pipze", description: spreadsHero.text };

// Calculator ticket: bid and ask rows bracketed by the spread, then the page's formula.
const spreadTicketScene = (
  <ScenePanel id="sp-ticket" glyph="calculator" className="aspect-[0.85] w-full">
    <div className="w-full max-w-[17rem] rounded-[1.5rem] bg-white p-5 text-brand-900 shadow-[0_30px_50px_-24px_rgb(20_6_40/0.8)]">
      <div className="flex items-center gap-3">
        <Tile glyph="calculator" size="sm" />
        <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Spread ticket</p>
      </div>
      <div className="mt-4 flex gap-3">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between rounded-xl bg-surface-muted px-3 py-2.5 text-sm font-semibold">
            Ask <Glyph name="arrowUp" className="size-4 text-up" />
          </div>
          <div className="flex items-center justify-between rounded-xl bg-surface-muted px-3 py-2.5 text-sm font-semibold">
            Bid <Glyph name="arrowDown" className="size-4 text-down" />
          </div>
        </div>
        <div className="flex w-14 items-center gap-1.5">
          <span className="h-full w-2.5 rounded-r-lg border-y-2 border-r-2 border-gold-500" />
          <span className="text-[11px] font-bold text-brand-700">Spread</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5">
        {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−"].map((k) => (
          <span key={k} className={`grid h-8 place-items-center rounded-lg text-xs font-bold ${/\d/.test(k) ? "bg-surface-muted" : "bg-gold-400 text-brand-950"}`}>
            {k}
          </span>
        ))}
      </div>
    </div>
    <Chip glyph="percent" className="mt-5">Spread %</Chip>
  </ScenePanel>
);

// Two price lines drawing closer together: a narrowing spread.
const lowSpreadScene = (
  <ScenePanel id="sp-low" glyph="arrowDown" tone="gold" className="mt-auto aspect-[1.6] w-full">
    <svg viewBox="0 0 240 120" className="w-full max-w-xs" fill="none" strokeWidth="4" strokeLinecap="round">
      <path d="M10 20C70 22 130 44 230 54" stroke="var(--color-brand-950)" />
      <path d="M10 100C70 98 130 74 230 64" stroke="var(--color-brand-600)" />
      <path d="M40 26v68M120 42v36M200 54v12" stroke="var(--color-brand-950)" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="3 5" />
    </svg>
    <Chip glyph="arrowDown" className="mt-3">Tighter spreads</Chip>
  </ScenePanel>
);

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
                {spreadTicketScene}
              </Reveal>
            </div>
          </Section>

          <Section tone="dark" glow="top">
            <div className="grid gap-6 lg:grid-cols-2">
              <Reveal className="band-card rounded-[1.75rem] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Tile glyph="calculator" />
                  <h2 className="font-display text-2xl font-bold text-ink">{spreadCalculation.title}</h2>
                </div>
                <p className="mt-4 text-base leading-relaxed text-muted">{spreadCalculation.intro}</p>
                <p className="mt-5 rounded-2xl bg-gold-400 px-5 py-4 text-sm font-semibold text-brand-950 sm:text-base">
                  {spreadCalculation.formula}
                </p>
                <p className="mt-5 text-sm font-semibold text-ink">Where:</p>
                <dl className="mt-3 space-y-3">
                  {spreadCalculation.where.map((w) => (
                    <div key={w.term} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                      <dt className="text-sm font-semibold text-accent">{w.term}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted">{w.text}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={100} className="band-card flex flex-col rounded-[1.75rem] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Tile glyph="chart" />
                  <h2 className="font-display text-2xl font-bold text-ink">{lowSpreads.title}</h2>
                </div>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                  {lowSpreads.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-auto pt-6">{lowSpreadScene}</div>
              </Reveal>
            </div>
          </Section>

          <Section tone="light" id="live-spreads">
            <div>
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
              <Reveal className={`mt-8 p-6 ${lightCard}`}>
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
          </Section>

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
