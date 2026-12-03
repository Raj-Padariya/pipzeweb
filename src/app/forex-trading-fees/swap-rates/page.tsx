import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { SwapWeekPanel } from "@/components/inner/SwapWeekPanel";
import { Chip, ScenePanel, Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import {
  checkLiveSwaps,
  formatPips,
  importantNotes,
  swapCalculation,
  swapExamples,
  swapExamplesNote,
  swapFreeAccounts,
  swapHero,
  whatIsSwap,
} from "@/content/fees-swap-rates";

export const metadata: Metadata = { title: "Swap Rates | Pipze", description: swapHero.text };

const pipsTone = (value: number) => (value > 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600");

const storeBadgeClass = "rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-brand-700";

// Week calendar strip: one rollover per night, Wednesday's charged three times.
const swapWeekScene = (
  <ScenePanel id="sw-week" glyph="moon" className="aspect-[1.1] w-full">
    <div className="w-full max-w-sm rounded-[1.5rem] bg-white p-5 text-brand-900 shadow-[0_30px_50px_-24px_rgb(20_6_40/0.8)]">
      <div className="flex items-center gap-3">
        <Tile glyph="moon" size="sm" />
        <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Overnight rollover</p>
      </div>
      <ol className="mt-5 grid grid-cols-5 gap-2">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
          const triple = day === "Wed";
          return (
            <li key={day} className={`flex flex-col items-center gap-2 rounded-2xl py-3 ${triple ? "bg-gold-400 text-brand-950" : "bg-surface-muted"}`}>
              <span className="text-xs font-bold">{day}</span>
              <span className="flex flex-col gap-1">
                {Array.from({ length: triple ? 3 : 1 }, (_, i) => (
                  <Glyph key={i} name="moon" className={`size-4 ${triple ? "" : "text-brand-600"}`} />
                ))}
              </span>
              {triple && <span className="text-[10px] font-bold">×3</span>}
            </li>
          );
        })}
      </ol>
    </div>
    <div className="mt-5 flex flex-wrap justify-center gap-2">
      <Chip glyph="arrowUp">Positive swap</Chip>
      <Chip glyph="arrowDown">Negative swap</Chip>
    </div>
  </ScenePanel>
);

// Phone frame listing the example swap rates, as checked in the app.
const swapPhoneScene = (
  <ScenePanel id="sw-phone" glyph="phone" tone="gold" className="aspect-[0.9] w-full">
    <div className="w-56 rounded-[2.25rem] bg-brand-950 p-2.5 shadow-[0_40px_60px_-26px_rgb(20_6_40/0.85)]">
      <div className="rounded-[1.8rem] bg-white px-4 pt-3 pb-5 text-brand-900">
        <span className="mx-auto block h-1.5 w-14 rounded-full bg-brand-950/15" />
        <p className="mt-4 text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Swap rates</p>
        <ul className="mt-3 space-y-2">
          {swapExamples.map((row) => (
            <li key={row.instrument} className="rounded-xl bg-surface-muted px-3 py-2">
              <p className="text-xs font-bold">{row.instrument}</p>
              <p className="mt-1 flex justify-between text-[10px] font-semibold tabular-nums">
                <span className={row.long > 0 ? "text-emerald-700" : "text-rose-600"}>L {formatPips(row.long)}</span>
                <span className={row.short > 0 ? "text-emerald-700" : "text-rose-600"}>S {formatPips(row.short)}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </ScenePanel>
);

export default function SwapRatesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Trading Fees" }, { label: "Swap Rates" }]}
          eyebrow="Trading Fees"
          title={
            <>
              Swap Rate <span>(Rollover Fees)</span>
            </>
          }
          text={swapHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="#swap-examples" variant="outline" size="lg">
                Example swap rates
              </ButtonLink>
            </>
          }
          aside={<SwapWeekPanel />}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Overnight positions"
                title={
                  <>
                    What is a Swap <span>Rate?</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {whatIsSwap.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {whatIsSwap.outcomes.map((o, i) => (
                  <Reveal key={o.text} delay={i * 80} className="rounded-[1.25rem] bg-surface-muted p-4 ring-1 ring-brand-300/40">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${o.tone === "positive" ? pipsTone(1) : pipsTone(-1)}`}>
                      {o.tone === "positive" ? "Positive swap" : "Negative swap"}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal variant="right" className="relative mx-auto w-full max-w-md">
              {swapWeekScene}
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <Reveal className="band-card rounded-[1.75rem] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Tile glyph="calculator" />
                <h2 className="font-display text-2xl font-bold text-ink">{swapCalculation.title}</h2>
              </div>
              <p className="mt-5 text-sm font-semibold text-ink">{swapCalculation.intro}</p>
              <ol className="mt-3 space-y-2">
                {swapCalculation.factors.map((f, i) => (
                  <li key={f} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm text-muted ring-1 ring-white/10">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-400 text-xs font-bold text-brand-950">{i + 1}</span>
                    {f}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={100} className="flex flex-col justify-center rounded-[1.75rem] bg-gold-400 p-6 text-brand-950 sm:p-8">
              <p className="text-sm font-semibold text-brand-950/75">{swapCalculation.formulaLabel}</p>
              <p className="mt-4 font-display text-lg leading-relaxed font-semibold sm:text-xl">{swapCalculation.formula}</p>
              <p className="mt-6 text-sm text-brand-950/70">{swapCalculation.note}</p>
            </Reveal>
          </div>
        </Section>

        <Section tone="light" id="swap-examples">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Indicative"
                title={
                  <>
                    Example Swap Rates <span>Table</span>
                  </>
                }
              />
              <Reveal className={`mt-8 overflow-hidden ${lightCard}`}>
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-muted text-xs tracking-wider text-muted uppercase">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">Instrument</th>
                      <th scope="col" className="px-5 py-3 font-semibold">Swap Long (Buy)</th>
                      <th scope="col" className="px-5 py-3 font-semibold">Swap Short (Sell)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {swapExamples.map((row) => (
                      <tr key={row.instrument} className="border-t border-line">
                        <th scope="row" className="px-5 py-4 font-semibold text-ink">{row.instrument}</th>
                        {[row.long, row.short].map((v, i) => (
                          <td key={i} className="px-5 py-4">
                            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${pipsTone(v)}`}>{formatPips(v)}</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
              <p className="mt-4 text-sm text-muted">{swapExamplesNote}</p>
            </div>

            <Reveal variant="right" className={`relative isolate overflow-hidden p-6 text-white sm:p-8 ${purpleFill} rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgb(61_23_102/0.6)]`}>
              <span aria-hidden className="absolute -right-10 -bottom-10 -z-10 text-white/10">
                <Glyph name="info" className="size-56" strokeWidth={1} />
              </span>
              <h2 className="relative flex items-center gap-3 font-display text-2xl font-bold">
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-gold-400 text-brand-950">
                  <Glyph name="info" className="size-5" />
                </span>
                <span>
                  Important <span className="text-gold-400">Notes</span>
                </span>
              </h2>
              <ul className="relative mt-5 space-y-3">
                {importantNotes.map((note) => (
                  <li key={note} className="flex gap-3 text-sm leading-relaxed text-white/80">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-400" />
                    {note}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Shariah compliant"
                title={
                  <>
                    Swap-Free <span>Accounts</span>
                  </>
                }
                text={swapFreeAccounts.text}
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href="/forex-trading-accounts/swap-free" variant="outline" size="lg">
                  Swap Free Account
                </ButtonLink>
              </div>

              <div className={`mt-12 p-6 ${lightCard}`}>
                <h3 className="font-display text-xl font-bold text-ink">{checkLiveSwaps.title}</h3>
                <ol className="mt-4 space-y-3">
                  {checkLiveSwaps.steps.map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm text-muted">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-400 text-xs font-bold text-brand-950">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className={storeBadgeClass}>
                    <Image src="/images/markets/shared/google-play.png" alt="Google Play" width={378} height={112} className="h-11 w-auto" />
                  </a>
                  <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className={storeBadgeClass}>
                    <Image src="/images/markets/shared/app-store.png" alt="App Store" width={378} height={112} className="h-11 w-auto" />
                  </a>
                </div>
              </div>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-md">
              {swapPhoneScene}
            </Reveal>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
