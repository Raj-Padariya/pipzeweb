import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { SwapWeekPanel } from "@/components/inner/SwapWeekPanel";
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

const img = (file: string) => `/images/fees/swap-rates/${file}`;

const pipsTone = (value: number) => (value > 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600");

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
          banner={img("banner.webp")}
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
                  <Reveal key={o.text} delay={i * 80} className="rounded-2xl border border-line bg-surface-muted p-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${o.tone === "positive" ? pipsTone(1) : pipsTone(-1)}`}>
                      {o.tone === "positive" ? "Positive swap" : "Negative swap"}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal variant="right" className="relative mx-auto w-full max-w-md">
              <div aria-hidden className="absolute inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-brand-700/15 to-gold-400/25 blur-2xl" />
              <Image src={img("how-is-the-swap-rate-calculated.webp")} alt="How Is The Swap Rate Calculated" width={807} height={724} className="h-auto w-full" />
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <Reveal className="band-card rounded-[28px] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white">
                  <Image src={img("spread-calculate.webp")} alt="Spread Calculate" width={25} height={24} />
                </span>
                <h2 className="font-display text-2xl font-bold text-ink">{swapCalculation.title}</h2>
              </div>
              <p className="mt-5 text-sm font-semibold text-ink">{swapCalculation.intro}</p>
              <ol className="mt-3 space-y-2">
                {swapCalculation.factors.map((f, i) => (
                  <li key={f} className="flex gap-3 rounded-xl bg-surface-muted px-4 py-3 text-sm text-muted">
                    <span className="font-mono text-xs leading-5 font-semibold text-accent">{i + 1}</span>
                    {f}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={100} className="flex flex-col justify-center rounded-[28px] bg-brand-700 p-6 text-white sm:p-8">
              <p className="text-sm font-semibold text-white/80">{swapCalculation.formulaLabel}</p>
              <p className="mt-4 font-mono text-lg leading-relaxed font-semibold text-gold-400 sm:text-xl">{swapCalculation.formula}</p>
              <p className="mt-6 text-sm text-white/70">{swapCalculation.note}</p>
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
              <Reveal className="mt-8 overflow-hidden rounded-[24px] border border-line bg-white">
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
                            <span className={`rounded-full px-2.5 py-1 font-mono text-xs font-semibold ${pipsTone(v)}`}>{formatPips(v)}</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
              <p className="mt-4 text-sm text-muted">{swapExamplesNote}</p>
            </div>

            <Reveal variant="right" className="relative overflow-hidden rounded-[28px] border border-line bg-surface-muted p-6 sm:p-8">
              <Image src={img("important-notes.png")} alt="Important Notes" width={721} height={721} className="absolute -right-10 -bottom-10 size-48 opacity-90 sm:size-56" />
              <h2 className="relative font-display text-2xl font-bold text-ink">
                Important <span className="text-brand-700">Notes</span>
              </h2>
              <ul className="relative mt-5 space-y-3 sm:pr-40">
                {importantNotes.map((note) => (
                  <li key={note} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-400" />
                    {note}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        <section className="relative isolate overflow-hidden py-20 sm:py-24">
          <Image src={img("swaprate-account.webp")} alt="" fill sizes="100vw" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-surface-muted/90" />
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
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

              <div className="mt-12 rounded-[24px] border border-line bg-white/90 p-6">
                <h3 className="font-display text-xl font-bold text-ink">{checkLiveSwaps.title}</h3>
                <ol className="mt-4 space-y-3">
                  {checkLiveSwaps.steps.map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm text-muted">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-700 font-mono text-xs text-white">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-brand-700">
                    <Image src={img("google-play.webp")} alt="Google Play" width={378} height={112} className="h-11 w-auto" />
                  </a>
                  <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-brand-700">
                    <Image src={img("new-store.webp")} alt="App Store" width={378} height={112} className="h-11 w-auto" />
                  </a>
                </div>
              </div>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-md">
              <Image src={img("other.webp")} alt="Check Swap Rates on Mobile" width={935} height={1080} className="h-auto w-full" />
            </Reveal>
          </div>
        </section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
