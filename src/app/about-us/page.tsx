import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Chip, ScenePanel, ShieldScene, Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { Ribbons } from "@/components/home5/Platforms";
import { HQ_PIN, StrokeIcon, WorldMap } from "@/components/company/CompanyArt";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import {
  aboutHero,
  aboutMarkets,
  addresses,
  company,
  forexPairs,
  isTradingSafe,
  learnBeforeYouLeap,
  readyToTrade,
  tradingTools,
  whatYouCanTrade,
  whenToTrade,
  whoCanTrade,
  whyTradeWithPipze,
} from "@/content/company";

export const metadata: Metadata = {
  title: "About Us | Pipze",
  description: "Trade forex, indices, metals, commodities, energy, ETFs, share CFDs and bonds with Pipze Market Limited.",
};

const marketsPanel = (
  <div className={`animate-pass-in p-6 sm:p-7 ${lightCard}`}>
    <div className={`flex items-center gap-3 rounded-[1.25rem] p-4 text-white ${purpleFill}`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-400 text-brand-950">
        <Glyph name="globe" className="size-6" />
      </span>
      <p className="text-sm leading-snug">
        <span className="block font-semibold">Top financial markets</span>
        <span className="text-white/70">All from one Pipze account</span>
      </p>
    </div>
    <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {aboutMarkets.map((m, i) => (
        <li
          key={m.label}
          style={{ animationDelay: `${200 + i * 70}ms` }}
          className="animate-pass-in flex flex-col items-center gap-2 rounded-2xl bg-surface-muted px-2 py-4 text-center ring-1 ring-brand-300/40 transition hover:-translate-y-0.5 hover:bg-brand-700/10"
        >
          <Glyph name={m.glyph} className="size-7 text-brand-700" />
          <span className="text-xs leading-tight font-semibold text-ink">{m.label}</span>
        </li>
      ))}
    </ul>
  </div>
);

// Trader at the centre, with the "no degree needed" ideas orbiting as chips.
const whoScene = (
  <ScenePanel id="about-who" glyph="users" className="aspect-square w-full">
    <span className="relative grid size-40 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
      <span className="absolute inset-3 rounded-full border border-dashed border-gold-400/50 motion-safe:animate-[spin_30s_linear_infinite]" />
      <span className="grid size-24 place-items-center rounded-full bg-gold-400 text-brand-950 shadow-[0_18px_36px_-12px_rgb(253_206_42/0.8)]">
        <Glyph name="user" className="size-12" strokeWidth={1.6} />
      </span>
    </span>
    <div className="mt-8 flex flex-wrap justify-center gap-2">
      <Chip glyph="desktop">Right platform</Chip>
      <Chip glyph="chart">Tools</Chip>
      <Chip glyph="refresh">A little practice</Chip>
    </div>
  </ScenePanel>
);

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "About" }, { label: "About Us" }]}
          eyebrow="About Pipze"
          title={
            <>
              Trading With <span>Pipze</span>
            </>
          }
          text={aboutHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="/why-pipze" variant="outline" size="lg">
                Why Pipze?
              </ButtonLink>
            </>
          }
          aside={marketsPanel}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Corporate Journey"
                title={
                  <>
                    What Is <span>Forex Trading?</span>
                  </>
                }
              />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {forexPairs.map((p, i) => (
                  <Reveal key={p.pair} delay={i * 80} className={`flex items-center gap-4 p-5 ${lightCard}`}>
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-400 font-display text-xs font-bold text-brand-950">{p.pair}</span>
                    <span>
                      <span className="block font-display text-lg font-bold text-ink">{p.pair}</span>
                      <span className="text-sm text-muted">{p.name}</span>
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal variant="right" className="band-card relative isolate overflow-hidden p-6 text-ink theme-dark sm:p-8">
              <Ribbons id="about-when" tone="dark" className="inset-0 h-full w-full opacity-60" />
              <h3 className="font-display text-2xl font-bold">{whenToTrade.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{whenToTrade.lead}</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {whenToTrade.figures.map((f) => (
                  <div key={f.unit} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                    <p className="font-display text-5xl font-bold text-gold-400 tabular-nums">{f.value}</p>
                    <p className="mt-1 text-sm font-semibold">
                      {f.unit} <span className="font-normal text-muted">{f.label}</span>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted">{whenToTrade.text}</p>
              <ol className="mt-5 flex items-center gap-2" aria-label="Sessions">
                {whenToTrade.sessions.map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden className="h-px w-6 bg-gold-400/50" />}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">
                      <Glyph name="clock" className="size-3.5 text-gold-400" />
                      {s}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal variant="left" className="mx-auto w-full max-w-lg">
              {whoScene}
            </Reveal>
            <div>
              <SectionHeading
                eyebrow={whoCanTrade.eyebrow}
                title={
                  <>
                    Who Can <span>Trade?</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p className="font-display text-2xl font-bold text-ink">{whoCanTrade.lead}</p>
                {whoCanTrade.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
              <div className="mt-8">
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Empowering Traders Worldwide"
            title={
              <>
                What Can You Trade <span>with Pipze?</span>
              </>
            }
            text={whatYouCanTrade.text}
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {whatYouCanTrade.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 90} className="band-card relative isolate flex flex-col overflow-hidden p-6 sm:p-8">
                <Ribbons id={`about-trade-${i}`} tone="dark" className="inset-0 h-full w-full opacity-50" />
                <div className="flex items-center justify-between">
                  <Tile glyph={item.glyph} size="lg" />
                  <span className="font-display text-5xl font-bold text-white/15 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                <div className="mt-auto pt-6">
                  <ButtonLink href={links.register} variant="outline" size="sm">
                    Open Live Account
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            eyebrow={tradingTools.eyebrow}
            title={
              <>
                Tools to Trade <span>Smarter</span>
              </>
            }
            text={tradingTools.text}
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="grid gap-3 sm:grid-cols-2">
              {tradingTools.items.map((tool, i) => (
                <Reveal key={tool.title} delay={i * 70} className={`flex flex-col gap-4 p-6 transition hover:-translate-y-1 ${lightCard}`}>
                  <Tile glyph={tool.glyph} />
                  <h3 className="font-display text-lg font-bold text-ink">{tool.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{tool.text}</p>
                </Reveal>
              ))}
              <Reveal className="flex gap-3 rounded-2xl bg-surface-muted p-5 text-sm leading-relaxed text-muted ring-1 ring-brand-300/40 sm:col-span-2">
                <Glyph name="news" className="size-5 shrink-0 text-brand-700" />
                {tradingTools.note}
              </Reveal>
            </div>
            <Reveal variant="right" className={`relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-8 text-white shadow-[0_30px_60px_-30px_rgb(61_23_102/0.6)] ${purpleFill}`}>
              <Ribbons id="about-academy" tone="dark" className="inset-0 h-full w-full" />
              <span className="grid size-16 place-items-center rounded-[1.25rem] bg-gold-400 text-brand-950">
                <Glyph name="book" className="size-8" />
              </span>
              <p className="mt-6 text-sm font-semibold tracking-[0.16em] text-gold-400 uppercase">Empowering Traders Worldwide</p>
              <h3 className="mt-2 font-display text-3xl font-bold">{learnBeforeYouLeap.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{learnBeforeYouLeap.text}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                <ButtonLink href="/forex-academy" size="md">
                  Visit the Academy
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="center">
          <SectionHeading
            align="center"
            eyebrow="Our edge"
            title={
              <>
                Why Trade With <span>Pipze?</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {whyTradeWithPipze.map((w, i) => (
              <li key={w.title}>
                <Reveal delay={i * 70} className="band-card flex h-full flex-col items-start p-6">
                  <Tile glyph={w.glyph} />
                  <h3 className="mt-5 font-display text-base font-bold text-ink">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Risk management"
                title={
                  <>
                    Is Trading <span>Safe?</span>
                  </>
                }
                text={isTradingSafe.lead}
              />
              <Reveal className="mt-8">
                <p className="font-display text-lg font-bold text-ink">{isTradingSafe.listTitle}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {isTradingSafe.list.map((item) => (
                    <li key={item} className={`flex items-center gap-3 p-4 ${lightCard}`}>
                      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                        <Glyph name="check" className="size-4" strokeWidth={2.4} />
                      </span>
                      <span className="text-sm font-semibold text-ink">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex gap-3 rounded-2xl bg-surface-muted p-5 text-sm leading-relaxed font-semibold text-ink ring-1 ring-brand-300/40">
                  <Glyph name="lock" className="size-5 shrink-0 text-brand-700" />
                  {isTradingSafe.funds}
                </p>
              </Reveal>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-xl">
              <ShieldScene id="about-safe" items={["Segregated accounts", "Stop-loss & take-profit", "Position sizing"]} className="aspect-[1.3] w-full" />
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Join the community"
                title={
                  <>
                    Ready to <span>Trade?</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p className="font-display text-xl font-bold text-ink">{readyToTrade.lead}</p>
                <p>{readyToTrade.text}</p>
                <p className="font-display text-lg font-bold text-brand-700">{readyToTrade.sign}</p>
              </Reveal>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="lg">
                  Contact Us
                </ButtonLink>
              </div>
            </div>

            <Reveal variant="right" className="band-card theme-dark relative isolate overflow-hidden p-6 text-ink sm:p-8">
              <p className="text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">{company.name}</p>
              <WorldMap pins={[HQ_PIN]} className="mt-4 h-auto w-full" />
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {addresses.map((a) => (
                  <div key={a.title} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <StrokeIcon name="pin" className="size-5 shrink-0 text-gold-400" />
                    <div>
                      <dt className="text-sm font-semibold">{a.title}</dt>
                      <dd className="mt-1 text-xs leading-relaxed text-muted">{a.text}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-muted">Company registration number: {company.registration}</p>
            </Reveal>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
