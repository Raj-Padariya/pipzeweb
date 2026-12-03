import Image from "next/image";
import type { ReactNode } from "react";
import { AccountComparisonTable } from "@/components/inner/AccountComparisonTable";
import { Faq, type FaqItem } from "@/components/inner/Faq";
import { ArtPanel, GlyphTile } from "@/components/art/Art";
import { AppScreen, PhoneMock, ScreenMock, TerminalScreen } from "@/components/platform/PlatformArt";
import { MarketArt, type MarketKey } from "@/components/home5/MarketArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { forexAccountsText, forexAwards, forexMt5Stats, forexSteps, forexWhyTrade } from "@/content/forex-market";

// The live Forex / Indices / Commodities / Shares pages share these lower sections word for word;
// only the "why trade" heading, the account figures and the FAQs differ.

const lightCard = "rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]";

type MarketDetailSectionsProps = {
  whyTitle: ReactNode;
  /** Live wording of the five getting-started steps differs slightly per market page. */
  steps?: readonly string[];
  accounts: readonly string[];
  recommended?: string;
  accountRows: { label: string; values: string[] }[];
  faqs: FaqItem[];
  /** Page-specific section the live page places between "why trade" and the getting-started steps. */
  beforeSteps?: ReactNode;
  /** Scene beside the steps: the phone app (default) or, on Shares, a laptop terminal. */
  stepsArt?: "phone" | "terminal";
};

/** Card beside the live-price tables (replaces the old "Globally STP Broker" banner image). */
export function MarketStpCard({ market }: { market: MarketKey }) {
  return (
    <ArtPanel id={`stp-${market}`} glyph="globe" className="flex flex-col items-center text-center">
      <MarketArt market={market} className="mx-auto h-auto w-full max-w-xs" />
      <p className="mt-2 text-[11px] font-bold tracking-[0.16em] text-gold-400 uppercase">Empowering Traders Worldwide</p>
      <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">Globally STP Broker</p>
    </ArtPanel>
  );
}

const LEAVES = [
  [40, 88, -60],
  [30, 80, -42],
  [22, 68, -26],
  [17, 55, -12],
  [16, 42, 4],
  [18, 30, 18],
  [23, 18, 34],
] as const;

function Laurel({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 100" className={className}>
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? "translate(120 0) scale(-1 1)" : undefined}>
          <path d="M46 94C20 82 10 52 23 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          {LEAVES.map(([x, y, r]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="8" ry="3.4" fill="currentColor" transform={`rotate(${r} ${x} ${y})`} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function MarketDetailSections({
  whyTitle,
  steps = forexSteps,
  accounts,
  recommended,
  accountRows,
  faqs,
  beforeSteps,
  stepsArt = "phone",
}: MarketDetailSectionsProps) {
  return (
    <>
      <Section tone="light">
        <SectionHeading eyebrow="Empowering Traders Worldwide" title={whyTitle} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {forexWhyTrade.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={(i % 4) * 80} className={`group h-full p-6 transition hover:-translate-y-1 ${lightCard}`}>
                <GlyphTile name={p.glyph} className="transition-transform duration-300 group-hover:-rotate-6" />
                <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <ButtonLink href={links.register} size="lg">
            Open Live Account
          </ButtonLink>
        </div>
      </Section>

      {beforeSteps}

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Getting Started"
              title={
                <>
                  How Does Forex Trading <span>Work with Pipze?</span>
                </>
              }
            />
            <ol className="relative mt-10 space-y-4">
              <span aria-hidden className="absolute top-6 bottom-6 left-6 border-l-2 border-dashed border-gold-400/70" />
              {steps.map((step, i) => (
                <li key={step} className="relative">
                  <Reveal delay={i * 90} className="flex items-center gap-4">
                    <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-gold-400 font-display text-base font-bold text-brand-950 ring-8 ring-surface-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className={`flex-1 px-5 py-4 text-sm leading-relaxed font-medium text-ink transition hover:-translate-y-0.5 ${lightCard}`}>{step}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal variant="right" className="relative mx-auto w-full max-w-md">
            {stepsArt === "terminal" ? (
              <ArtPanel id="steps-terminal" glyph="desktop" className="py-10">
                <div role="img" aria-label="How Does Forex Trading Work With Pipze">
                  <ScreenMock kind="laptop" title="MetaTrader 5">
                    <TerminalScreen symbol="AAPL" seed={9} />
                  </ScreenMock>
                </div>
              </ArtPanel>
            ) : (
              <ArtPanel id="steps-phone" glyph="phone" className="flex justify-center py-10">
                <div role="img" aria-label="Pipze mobile app showing live prices">
                  <PhoneMock className="w-56 sm:w-60">
                    <AppScreen kind="markets" />
                  </PhoneMock>
                </div>
                <span className="absolute top-12 left-4 rounded-full bg-gold-400 px-3.5 py-1.5 text-xs font-semibold text-brand-950 shadow-lg">Trade on the go</span>
              </ArtPanel>
            )}
          </Reveal>
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading
          eyebrow="Recognition"
          title={
            <>
              Our <span>Awards</span>
            </>
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {forexAwards.map((award, i) => (
            <li key={award.title}>
              <Reveal delay={i * 70} className={`group flex h-full flex-col items-center p-6 text-center transition hover:-translate-y-1 ${lightCard}`}>
                <span className="relative grid h-24 w-28 place-items-center">
                  <Laurel className="absolute inset-0 size-full text-gold-400 transition-transform duration-300 group-hover:scale-105" />
                  <span className="relative font-display text-lg font-bold text-brand-700">{award.title.slice(-4)}</span>
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{award.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{award.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" glow="center">
        <Reveal className="band-card grid gap-10 overflow-hidden p-8 text-white sm:p-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <div>
            <div className="flex items-center gap-4">
              <GlyphTile name="candles" tone="dark" />
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] text-gold-400 uppercase">Forex Trading Platforms</p>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">MT5</h2>
              </div>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-3">
              {forexMt5Stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-2xl bg-white/5 p-4 ring-1 ring-white/15 transition hover:bg-white/10">
                  <dt className="mt-1 text-sm text-white/75">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold text-gold-400">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-gold-400">
                <Image src="/images/markets/shared/google-play.png" alt="Get it on Google Play" width={378} height={112} className="h-11 w-auto" />
              </a>
              <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-gold-400">
                <Image src="/images/markets/shared/app-store.png" alt="Download on the App Store" width={378} height={112} className="h-11 w-auto" />
              </a>
            </div>
          </div>
          <div role="img" aria-label="Pipze MT5 platform on desktop, laptop, tablet and phone" className="relative mx-auto w-full max-w-xl pb-4">
            <ScreenMock kind="desktop" title="MetaTrader 5" className="transition-transform duration-500 hover:scale-[1.02]">
              <TerminalScreen symbol="EURUSD" seed={6} />
            </ScreenMock>
            <ScreenMock kind="laptop" className="absolute bottom-0 -left-4 hidden w-[48%] sm:block">
              <AppScreen kind="chart" wide />
            </ScreenMock>
            <PhoneMock className="absolute -right-2 bottom-0 w-[24%] min-w-24">
              <AppScreen kind="quotes" />
            </PhoneMock>
          </div>
        </Reveal>
      </Section>

      <Section tone="light" id="account-comparison">
        <SectionHeading
          eyebrow="Empowering Traders Worldwide"
          title={
            <>
              We understand your <span>trading requirements</span>
            </>
          }
          text={forexAccountsText}
        />
        <AccountComparisonTable accounts={accounts} recommended={recommended} rows={accountRows} />
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Frequently Asked <span>Questions</span>
            </>
          }
        />
        <Faq items={faqs} />
        <div className="mt-10 flex justify-center">
          <ButtonLink href={links.faq} variant="outline">
            View More
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
