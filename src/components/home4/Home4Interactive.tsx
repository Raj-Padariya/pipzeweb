"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { accountSteps, accounts, links, whyChoose } from "@/content/site";
import { ArrowUpRight, DarkPill, Mark, Notch, container } from "./Home4Ui";

/** Bar that fills over `duration`; when it ends the parent advances. Reduced motion disables the animation, so nothing auto-advances. */
function ProgressBar({ duration, paused, onDone, tone = "bg-brand-700" }: { duration: number; paused: boolean; onDone: () => void; tone?: string }) {
  return (
    <span className="block h-1 overflow-hidden rounded-full bg-ink/10">
      <span
        className={`h4-progress block h-full rounded-full ${tone}`}
        style={{ "--h4-duration": `${duration}s`, animationPlayState: paused ? "paused" : "running" } as CSSProperties}
        onAnimationEnd={onDone}
      />
    </span>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-semibold text-muted">{label}</p>
      <div className="mt-1 flex h-10 items-center rounded-xl border border-line bg-[#faf8fd] px-3 text-sm font-medium text-ink">{children}</div>
    </div>
  );
}

function Caret() {
  return <span aria-hidden className="ml-0.5 h-4 w-px animate-pulse bg-brand-700" />;
}

const stepPanels = [
  {
    chips: ["Standard", "Pro", "ECN", "CENT"],
    body: (
      <div className="space-y-3">
        <Field label="Full name">
          <Caret />
        </Field>
        <Field label="Email address">
          <span className="h4-shimmer h-2.5 w-2/3 rounded-full" />
        </Field>
        <span className="flex h-10 items-center justify-center rounded-xl bg-brand-700 text-sm font-semibold text-white">Create account</span>
      </div>
    ),
  },
  {
    chips: ["Segregated funds", "Secure payments", "Fast transfers"],
    body: (
      <div className="space-y-3">
        <Field label="Deposit to">Standard account</Field>
        <Field label="Amount">
          $50 <span className="ml-auto text-[11px] font-medium text-muted">Minimum on Standard</span>
        </Field>
        <span className="flex h-10 items-center justify-center rounded-xl bg-brand-700 text-sm font-semibold text-white">Deposit funds</span>
      </div>
    ),
  },
  {
    chips: ["MetaTrader 5", "120+ instruments", "Up to 1:500"],
    body: (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-line bg-[#faf8fd] px-3 py-2.5">
          <span>
            <span className="block text-sm font-bold text-ink">EURUSD</span>
            <span className="block text-[11px] text-muted">Market execution</span>
          </span>
          <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-sm">0.01 lot</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <span className="flex h-10 items-center justify-center rounded-xl bg-rose-500 text-sm font-semibold text-white">Sell</span>
          <span className="flex h-10 items-center justify-center rounded-xl bg-emerald-500 text-sm font-semibold text-white">Buy</span>
        </div>
        <p className="text-center text-[11px] text-muted">Spreads from 0.0 pips · Leverage up to 1:500</p>
      </div>
    ),
  },
];

export function Home4Steps() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const panel = stepPanels[active];

  return (
    <div
      className={`${container} mt-16 grid gap-6 lg:mt-24 lg:grid-cols-[0.9fr_1.3fr] lg:gap-8`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div role="tablist" aria-label="How to start trading" className="flex flex-col gap-1">
        {accountSteps.map((step, index) => {
          const isActive = index === active;
          return (
            <button
              key={step.title}
              type="button"
              role="tab"
              id={`h4-step-${index}`}
              aria-selected={isActive}
              aria-controls="h4-step-panel"
              onClick={() => setActive(index)}
              className={`rounded-[22px] p-5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${isActive ? "bg-[#f1ecf7]" : "hover:bg-[#faf8fd]"}`}
            >
              <span className="flex items-baseline gap-3">
                <span className={`text-xs font-bold ${isActive ? "text-brand-700" : "text-muted"}`}>0{index + 1}</span>
                <span className="text-lg font-semibold text-ink">{step.title}</span>
              </span>
              <span className="mt-1.5 block pl-8 text-sm leading-relaxed text-muted">{step.text}</span>
              {isActive && (
                <span className="mt-4 block pl-8">
                  <ProgressBar key={active} duration={5.5} paused={paused} onDone={() => setActive((current) => (current + 1) % accountSteps.length)} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        id="h4-step-panel"
        role="tabpanel"
        aria-labelledby={`h4-step-${active}`}
        className="relative flex min-h-[24rem] items-center justify-center overflow-hidden rounded-[28px] bg-[#ece1fa] p-5 sm:p-10"
      >
        <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-white/50 blur-2xl" />
        <div className="relative w-full max-w-md rounded-[22px] bg-white p-5 shadow-[0_24px_60px_-28px_rgb(61_23_102/0.55)]">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand-700 text-base leading-none font-extrabold text-white">p</span>
            <span className="flex-1">
              <span className="block text-sm font-semibold text-ink">Pipze Client Area</span>
              <span className="flex items-center gap-1.5 text-[11px] text-muted">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Step {active + 1} of {accountSteps.length}: {accountSteps[active].title}
              </span>
            </span>
            <span aria-hidden className="flex flex-col gap-0.5">
              <span className="size-1 rounded-full bg-ink/40" />
              <span className="size-1 rounded-full bg-ink/40" />
              <span className="size-1 rounded-full bg-ink/40" />
            </span>
          </div>
          <div key={active} className="h4-swap pt-4">
            {panel.body}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {panel.chips.map((chip) => (
                <span key={chip} className="rounded-full border border-brand-300 px-2.5 py-1 text-[11px] font-medium text-brand-700">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const markets = ["Forex", "Metals", "Energies", "Indices", "Shares"];

function specOf(name: string, key: string) {
  return accounts.find((account) => account.name === name)?.specs.find(([label]) => label === key)?.[1] ?? "";
}

export function Home4Accounts() {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = scroller.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const arrowButton = "flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700";

  return (
    <section className="overflow-hidden bg-white py-20 text-ink lg:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,21rem)_1fr] lg:gap-12`}>
        <div className="flex flex-col">
          <h2 className="font-display text-[2.2rem] leading-[1.24] font-medium tracking-tight sm:text-5xl lg:text-[3.1rem]">
            Pick an <Mark onView>account</Mark> to start trading
          </h2>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Markets on every account">
            {markets.map((market) => (
              <li key={market} className="rounded-full border border-ink/20 px-3.5 py-1.5 text-xs font-medium text-ink">
                {market}
              </li>
            ))}
          </ul>
          <Link href="/forex-trading-accounts/overview" className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-700">
            Compare all accounts <span aria-hidden>→</span>
          </Link>
          <div className="mt-8 flex gap-2 lg:mt-auto lg:pt-8">
            <button type="button" aria-label="Previous account" onClick={() => scrollByCard(-1)} className={arrowButton}>
              <span aria-hidden>←</span>
            </button>
            <button type="button" aria-label="Next account" onClick={() => scrollByCard(1)} className={arrowButton}>
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="h4-no-scrollbar -mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pr-5 pb-2 sm:-mr-8 sm:pr-8 lg:mr-[min(-2rem,calc((88rem-100vw)/2-2rem))]"
        >
          {accounts.map((account) => (
            <article key={account.name} className="flex w-[16.5rem] shrink-0 snap-start flex-col">
              <div className="relative h-48 rounded-[24px] bg-[#efe9f6] p-4">
                {account.recommended && (
                  <Notch corner="tr">
                    <span className="inline-flex rounded-full bg-gold-400 px-2.5 py-1 text-[10px] font-bold tracking-wide text-ink uppercase">Recommended</span>
                  </Notch>
                )}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-3 shadow-sm">
                  <dl className="space-y-1.5 text-[11px]">
                    {["Minimum Deposits", "Spread", "Maximum Leverage"].map((key) => (
                      <div key={key} className="flex justify-between gap-2">
                        <dt className="text-muted">{key === "Minimum Deposits" ? "Min. deposit" : key === "Maximum Leverage" ? "Leverage" : key}</dt>
                        <dd className="font-semibold text-ink">{specOf(account.name, key)}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2.5 rounded-lg bg-brand-700 px-2.5 py-1.5 text-center text-[11px] font-semibold text-white">{specOf(account.name, "Commission")}</p>
                </div>
              </div>
              <h3 className="mt-4 text-base font-semibold">{account.name} account</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{account.tagline}</p>
              <a
                href={links.register}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-ink px-4 text-xs font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
              >
                Open {account.name} account
                <ArrowUpRight className="size-3" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home4Why() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = whyChoose.length;
  const reason = whyChoose[active];
  const go = (step: number) => setActive((current) => (current + step + total) % total);

  return (
    <section className="bg-white pb-20 text-ink lg:pb-28">
      <div className={container}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-2xl font-display text-[2.2rem] leading-[1.24] font-medium tracking-tight sm:text-5xl lg:text-[3.1rem]">
            Why traders <Mark onView>choose</Mark> Pipze
          </h2>
          <p className="max-w-xs text-sm leading-relaxed text-muted">Thousands of traders trust Pipze for its reliability and performance.</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.85fr_1.35fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative h-80 overflow-hidden rounded-[28px] bg-brand-900 sm:h-[26rem]">
            <Image src="/images/home4/happy-trader.jpg" alt="Happy trader celebrating at his desk" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-[38%_30%]" />
            <Notch corner="tr">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11px] font-semibold text-ink">
                <span className="size-1.5 rounded-full bg-gold-500" />
                99.9% client satisfaction
              </span>
            </Notch>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative flex flex-1 flex-col rounded-[28px] bg-gold-400 p-6 pt-20 sm:p-10 sm:pt-24">
              <Notch corner="tl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11px] font-semibold text-ink">
                  <span className="flex size-4 items-center justify-center rounded-full bg-brand-700 text-[9px] leading-none font-extrabold text-white">p</span>
                  Why Pipze
                </span>
              </Notch>
              <div key={active} className="h4-swap flex-1" aria-live="polite">
                <h3 className="text-2xl leading-snug font-medium tracking-tight sm:text-4xl">{reason.title}.</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">{reason.text}</p>
              </div>
              <div className="mt-8">
                <ProgressBar key={active} duration={6} paused={paused} onDone={() => go(1)} tone="bg-ink" />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-ink/20 px-3.5 py-2 text-xs font-semibold tabular-nums">
                  {active + 1} / {total}
                </span>
                <button
                  type="button"
                  aria-label="Previous reason"
                  onClick={() => go(-1)}
                  className="flex size-10 items-center justify-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                >
                  <span aria-hidden>←</span>
                </button>
                <button
                  type="button"
                  aria-label="Next reason"
                  onClick={() => go(1)}
                  className="flex size-10 items-center justify-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                >
                  <span aria-hidden>→</span>
                </button>
              </div>
              <DarkPill href="/forex-deposits-withdrawals/why-choose-pipze">See all reasons</DarkPill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
