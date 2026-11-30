"use client";

import Link from "next/link";
import { Fragment, useEffect, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { accounts, links } from "@/content/site";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}

/** Cycles 0..count-1 every `ms`, unless paused or the user prefers reduced motion. */
function useAutoStep(count: number, ms: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const running = !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), ms);
    return () => window.clearInterval(timer);
  }, [running, count, ms]);

  return { index, setIndex, running, pause: () => setPaused(true), resume: () => setPaused(false) };
}

function Icon({ children, className = "size-6" }: { children: ReactNode; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      {children}
    </svg>
  );
}

const ArrowIcon = () => (
  <Icon className="size-4">
    <path d="M5 12h14m-5-5 5 5-5 5" />
  </Icon>
);

/* ---------- Hero ---------- */

const heroFeatures = [
  {
    title: "Spreads from 0.0 pips",
    text: "Raw pricing on the ECN and Zero Spread accounts.",
    icon: <path d="M4 19V5m0 14h16M8 15l3-4 3 2 4-6" />,
  },
  {
    title: "Leverage up to 1:500",
    text: "Flexible leverage on MetaTrader 5, on every account type.",
    icon: <path d="M12 4v16M5 9l7-5 7 5M7 20h10" />,
  },
  {
    title: "Negative balance protection",
    text: "You never lose more than your deposit.",
    icon: (
      <>
        <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

function HeroFeatureCard() {
  const { index, setIndex, running, pause, resume } = useAutoStep(heroFeatures.length, 4200);
  const feature = heroFeatures[index];

  return (
    <div
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-950 p-5 text-white shadow-[0_30px_60px_-24px_rgb(34_16_58/0.7)]"
    >
      <div aria-hidden className="absolute -top-16 -right-12 size-40 rounded-full bg-brand-500/40 blur-3xl" />
      <div className="relative flex items-start justify-between gap-4">
        <span key={index} className="h2-fade-in grid size-11 place-items-center rounded-xl bg-gold-400 text-brand-950">
          <Icon className="size-5">{feature.icon}</Icon>
        </span>
        <Link
          href="/forex-trading-accounts/overview"
          aria-label="Compare Pipze accounts"
          className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
        >
          <ArrowIcon />
        </Link>
      </div>
      <div key={feature.title} className="h2-fade-in relative mt-4 min-h-[4.75rem]" aria-live="polite">
        <p className="font-display text-lg font-semibold">{feature.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-white/70">{feature.text}</p>
      </div>
      <div className="relative mt-2 flex gap-2">
        {heroFeatures.map((f, i) => (
          <button
            key={f.title}
            type="button"
            aria-label={`Show ${f.title}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className="grid h-8 flex-1 place-items-center focus-visible:outline-2 focus-visible:outline-gold-400"
          >
            <span className="block h-0.5 w-full overflow-hidden rounded-full bg-white/20">
              {i === index && (
                <span key={`${index}-${running}`} className={`block h-full origin-left bg-gold-400 ${running ? "[animation:h2-progress_4.2s_linear_both]" : ""}`} />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

const heroToasts = [
  {
    title: "Order sent to market",
    text: "STP execution, no middleman",
    icon: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
  },
  {
    title: "50% deposit bonus added",
    text: "Tradable & withdrawable*",
    icon: (
      <>
        <path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13" />
        <path d="M12 7c-2-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3-2-5 1Z" />
      </>
    ),
  },
  {
    title: "Balance protected",
    text: "Negative balance protection is on",
    icon: (
      <>
        <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

/** One notification at a time, sliding in at the top corner of the chart card. */
function HeroToasts() {
  const { index } = useAutoStep(heroToasts.length, 2800);
  const toast = heroToasts[index];

  return (
    <div aria-hidden className="absolute right-5 bottom-7 hidden w-56 min-[1360px]:block">
      <div
        key={index}
        className="h2d-toast-in flex items-center gap-3 rounded-2xl border border-[#ece3f7] bg-white p-3 shadow-[0_20px_44px_-18px_rgb(61_23_102/0.45)]"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-400 text-brand-950">
          <Icon className="size-5">{toast.icon}</Icon>
        </span>
        <span className="min-w-0">
          <span className="block text-sm leading-snug font-semibold text-ink">{toast.title}</span>
          <span className="block text-xs leading-snug text-ink/60">{toast.text}</span>
        </span>
      </div>
    </div>
  );
}

/* Illustrative price lines (shape only, no prices) for the market tabs in the hero card. */
const heroMarkets = [
  { name: "Forex", path: "M0 150 C 60 140, 90 100, 150 110 S 240 150, 300 92 S 420 44, 500 34", end: 34 },
  { name: "Indices", path: "M0 160 C 70 152, 110 128, 170 92 S 270 104, 330 72 S 430 58, 500 24", end: 24 },
  { name: "Metals", path: "M0 140 C 50 150, 120 160, 180 122 S 280 62, 350 82 S 450 52, 500 30", end: 30 },
  { name: "Crypto", path: "M0 120 C 60 168, 110 62, 170 112 S 260 34, 330 100 S 440 14, 500 38", end: 38 },
];

function HeroMarketCard() {
  const { index, setIndex, pause, resume } = useAutoStep(heroMarkets.length, 3600);
  const market = heroMarkets[index];

  return (
    <div
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      className="relative rounded-[28px] border border-[#ece3f7] bg-white p-5 shadow-[0_40px_90px_-40px_rgb(61_23_102/0.5)] sm:p-6 lg:pb-36"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-700 text-white">
            <Icon className="size-5">
              <path d="M4 19V5m0 14h16M8 15l3-4 3 2 4-6" />
            </Icon>
          </span>
          <span>
            <span className="block text-sm font-semibold text-ink">Trade on MetaTrader 5</span>
            <span className="block text-xs text-ink/60">Desktop, web and mobile</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4edfc] px-3 py-1 text-xs font-medium text-brand-700">
          <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-brand-600" />
          STP
        </span>
      </div>

      <div className="mt-5 flex gap-1 rounded-xl bg-[#f7f3fc] p-1" aria-label="Markets">
        {heroMarkets.map((m, i) => (
          <button
            key={m.name}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`min-h-10 flex-1 rounded-lg text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-brand-600 sm:text-sm ${
              i === index ? "bg-white text-brand-700 shadow-[0_2px_8px_-2px_rgb(61_23_102/0.25)]" : "text-ink/60 hover:text-ink"
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 520 180" className="mt-5 h-auto w-full" role="img" aria-label={`Illustrative ${market.name} price line`}>
        <defs>
          <linearGradient id="h2l-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8547c2" stopOpacity="0.25" />
            <stop offset="1" stopColor="#8547c2" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[45, 90, 135].map((y) => (
          <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#5f259e" strokeOpacity="0.1" strokeDasharray="4 6" />
        ))}
        <path key={`a-${market.name}`} d={`${market.path} L500 180 L0 180 Z`} fill="url(#h2l-area)" className="h2-fade-in" />
        <path key={`l-${market.name}`} d={market.path} fill="none" stroke="#6e33b0" strokeWidth="2.5" strokeLinecap="round" pathLength={1} className="h2d-trace" />
        <line x1="500" x2="500" y1={market.end} y2="180" stroke="#fdce2a" strokeDasharray="3 5" />
        <circle cx="500" cy={market.end} r="12" fill="#fdce2a" opacity="0.25" className="animate-pulse" />
        <circle cx="500" cy={market.end} r="5.5" fill="#fdce2a" stroke="white" strokeWidth="2" />
      </svg>

    </div>
  );
}

const headline = [
  ["Trade", "The", "World"],
  ["With", "Modern", "Precision"],
];

export function LightHero() {
  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty("--my", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };
  const handleLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--mx", "0");
    event.currentTarget.style.setProperty("--my", "0");
  };

  return (
    <section onPointerMove={handleMove} onPointerLeave={handleLeave} className="relative isolate overflow-hidden bg-white text-ink">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(95_37_158/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(95_37_158/0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_65%_45%,black,transparent)]"
      />
      <div aria-hidden className="absolute -top-48 -right-40 -z-10 size-[46rem] rounded-full bg-[#ead9fb] opacity-80 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 -left-40 -z-10 h-80 w-[38rem] rounded-full bg-gold-400/20 blur-3xl" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(30rem 22rem at calc(65% + var(--mx, 0) * 60%) calc(45% + var(--my, 0) * 60%), rgb(176 136 238 / 0.18), transparent 70%)",
        }}
      />

      <div className={`${container} relative grid items-center gap-16 pt-40 pb-20 sm:pt-48 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pt-52 lg:pb-32`}>
        <div className="relative z-10">
          <p className="h2-fade-in inline-flex items-center gap-2 rounded-full border border-[#e6d8f7] bg-white/80 py-1.5 pr-4 pl-1.5 text-xs font-medium text-ink/70 shadow-sm">
            <span className="rounded-full bg-brand-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">New</span>
            50% deposit bonus, up to $40,000*
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.04] font-semibold tracking-tight sm:text-6xl lg:text-[3.9rem] xl:text-[4.4rem]">
            {headline.map((line, row) => (
              <span key={line.join(" ")} className="block lg:whitespace-nowrap">
                {line.map((word, col) => {
                  const accent = word === "Modern";
                  return (
                    <Fragment key={word}>
                      <span
                        className={`h2d-word ${accent ? "h2d-mark relative font-serif font-medium text-brand-700 italic" : ""}`}
                        style={{ animationDelay: `${0.15 + (row * 3 + col) * 0.09}s` }}
                      >
                        {word}
                      </span>{" "}
                    </Fragment>
                  );
                })}
              </span>
            ))}
          </h1>
          <p className="h2d-word mt-7 max-w-md text-lg leading-relaxed text-ink/70 [animation-delay:0.75s]">
            Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading.
          </p>
          <div className="h2d-word mt-9 w-full [animation-delay:0.9s]">
            <div className="flex flex-wrap gap-3">
            <a
              href={links.register}
              className="group inline-flex min-h-14 items-center gap-3 rounded-xl bg-brand-700 px-7 text-base font-semibold text-white shadow-[0_16px_34px_-14px_rgb(95_37_158/0.75)] transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Open Live Account
              <span className="transition-transform group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>
            <a
              href={links.demo}
              className="inline-flex min-h-14 items-center rounded-xl border border-ink/15 bg-white px-7 text-base font-medium text-ink transition hover:border-brand-700 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Try a free demo
            </a>
            </div>
          </div>
          <div className="h2d-word mt-10 w-full [animation-delay:1.05s]">
            <div className="flex items-center gap-4">
            <span className="relative grid size-12 place-items-center rounded-full bg-[#f4edfc] text-brand-700">
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-brand-400/50" />
              <Icon className="size-5">
                <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
                <path d="M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2Zm16 0a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2Z" />
              </Icon>
            </span>
            <p className="font-display text-base leading-tight font-semibold">
              24/7 Professional
              <br />
              Customer Support
            </p>
            </div>
          </div>
        </div>

        <div className="h2d-word relative mx-auto w-full max-w-xl [animation-delay:0.5s] lg:mr-0">
          <div className="h2d-parallax relative" style={{ transform: "translate3d(calc(var(--mx, 0) * -18px), calc(var(--my, 0) * -10px), 0)" }}>
            <HeroMarketCard />
            <HeroToasts />
          </div>
          <div
            className="h2d-parallax relative z-10 mt-5 lg:absolute lg:-bottom-24 lg:-left-20 lg:mt-0 lg:w-72"
            style={{ transform: "translate3d(calc(var(--mx, 0) * 14px), calc(var(--my, 0) * 10px), 0)" }}
          >
            <HeroFeatureCard />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- "Trades that move with your intent" ---------- */

const flowSteps = [
  {
    tag: "When",
    text: "You spot a setup on MT5",
    node: "Analyse",
    icon: <path d="M4 19V5m0 14h16M8 15l3-4 3 2 4-6" />,
  },
  {
    tag: "Then",
    text: "Your order goes straight to market",
    node: "Execute",
    icon: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
  },
  {
    tag: "Always",
    text: "Your balance stays protected",
    node: "Protect",
    icon: (
      <>
        <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

const intentPoints = [
  {
    title: "Straight to the market",
    text: "STP execution sends your trades to the market with no middleman involved.",
    icon: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
  },
  {
    title: "Protected on every account",
    text: "Negative balance protection means you never lose more than your deposit.",
    icon: (
      <>
        <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

function StageRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-ink/8 py-2.5 text-sm last:border-0">
      <span className="text-muted">{label}</span>
      <span className={`font-semibold ${highlight ? "text-brand-700" : "text-ink"}`}>{value}</span>
    </div>
  );
}

function AnalyseStage() {
  const candles = [
    { x: 24, o: 96, c: 82, h: 74, l: 102 },
    { x: 48, o: 84, c: 92, h: 78, l: 98 },
    { x: 72, o: 92, c: 76, h: 70, l: 96 },
    { x: 96, o: 78, c: 84, h: 72, l: 90 },
    { x: 120, o: 84, c: 64, h: 58, l: 88 },
    { x: 144, o: 66, c: 72, h: 60, l: 78 },
    { x: 168, o: 70, c: 50, h: 44, l: 74 },
    { x: 192, o: 52, c: 38, h: 30, l: 56 },
  ];
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="font-display text-base font-bold text-ink">EURUSD</p>
        <span className="rounded-full bg-brand-700/10 px-2.5 py-1 text-xs font-semibold text-brand-700">MT5 · H1</span>
      </div>
      <svg viewBox="0 0 216 120" className="mt-4 w-full" role="img" aria-label="Candlestick chart with a breakout setup">
        {[30, 60, 90].map((y) => (
          <line key={y} x1="0" x2="216" y1={y} y2={y} stroke="#160b26" strokeOpacity="0.06" />
        ))}
        <line x1="0" x2="216" y1="66" y2="66" stroke="#5f259e" strokeOpacity="0.5" strokeDasharray="4 4" />
        {candles.map((candle) => {
          const up = candle.c < candle.o;
          return (
            <g key={candle.x}>
              <line x1={candle.x} x2={candle.x} y1={candle.h} y2={candle.l} stroke={up ? "#5f259e" : "#b088ee"} strokeWidth="1.5" />
              <rect x={candle.x - 6} y={Math.min(candle.o, candle.c)} width="12" height={Math.max(Math.abs(candle.o - candle.c), 2)} rx="2" fill={up ? "#5f259e" : "#d4b3f5"} />
            </g>
          );
        })}
        <circle cx="192" cy="38" r="5" fill="#fdce2a" stroke="#160b26" strokeWidth="1.5" />
      </svg>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-gold-400/20 px-3 py-2 text-sm font-semibold text-ink">
        <span aria-hidden className="size-2 rounded-full bg-gold-400 ring-4 ring-gold-400/30" />
        Setup spotted — breakout above resistance
      </div>
    </>
  );
}

function ExecuteStage({ reduced }: { reduced: boolean }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="font-display text-base font-bold text-ink">Market order</p>
        <span className="rounded-full bg-[#28c840]/15 px-2.5 py-1 text-xs font-semibold text-[#1a7f2e]">Sent</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <span className="grid min-h-12 place-items-center rounded-xl bg-brand-700 text-sm font-bold text-white">BUY</span>
        <span className="grid min-h-12 place-items-center rounded-xl border border-ink/10 text-sm font-semibold text-ink/50">SELL</span>
      </div>
      <div className="mt-4">
        <StageRow label="Order type" value="Market" />
        <StageRow label="Execution" value="STP" highlight />
        <StageRow label="Dealing desk" value="None" />
      </div>
      <div className="mt-3 flex items-center gap-3 text-xs font-semibold text-muted">
        <span>Your terminal</span>
        <span aria-hidden className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/8">
          <span className={`absolute inset-y-0 left-0 w-1/3 rounded-full bg-gold-400 ${reduced ? "" : "h2d-route"}`} />
        </span>
        <span>Market</span>
      </div>
    </>
  );
}

function ProtectStage() {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="font-display text-base font-bold text-ink">Account protection</p>
        <span className="rounded-full bg-[#28c840]/15 px-2.5 py-1 text-xs font-semibold text-[#1a7f2e]">Active</span>
      </div>
      <div className="mt-5 flex items-center gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-brand-950 text-gold-400">
          <Icon className="size-8">
            <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
            <path d="m9 12 2 2 4-4" />
          </Icon>
        </span>
        <p className="text-sm leading-relaxed text-muted">You can never lose more than you deposit — on every account type.</p>
      </div>
      <div className="mt-4">
        <StageRow label="Negative balance protection" value="On" highlight />
        <StageRow label="Lowest possible balance" value="$0" />
        <StageRow label="Fund transfers" value="Secure" />
      </div>
    </>
  );
}

function FlowPanel({ active, onSelect, reduced }: { active: number; onSelect: (index: number) => void; reduced: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(0,15rem)_1fr]">
      <ol className="flex flex-col gap-2">
        {flowSteps.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.tag}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={on ? "step" : undefined}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                  on ? "border-gold-400/60 bg-white/10" : "border-white/8 hover:border-white/20 hover:bg-white/5"
                }`}
              >
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-xl transition duration-300 ${on ? "bg-gold-400 text-brand-950" : "bg-white/8 text-white/70"}`}
                >
                  <Icon className="size-5">{step.icon}</Icon>
                </span>
                <span>
                  <span className={`block text-xs font-semibold tracking-[0.18em] uppercase ${on ? "text-gold-400" : "text-white/50"}`}>{step.tag}</span>
                  <span className={`mt-0.5 block text-sm leading-snug ${on ? "text-white" : "text-white/70"}`}>{step.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* All stages share one grid cell so the panel keeps the tallest stage's height while they crossfade. */}
      <div className="grid">
        {[<AnalyseStage key="analyse" />, <ExecuteStage key="execute" reduced={reduced} />, <ProtectStage key="protect" />].map((stage, i) => (
          <div
            key={flowSteps[i].node}
            aria-hidden={i !== active}
            inert={i !== active}
            className={`col-start-1 row-start-1 flex flex-col justify-between gap-4 rounded-[22px] bg-white p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] transition duration-500 ease-out motion-reduce:transition-none sm:p-6 [&>*]:mt-0 ${
              i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            {stage}
          </div>
        ))}
      </div>
    </div>
  );
}

export function IntentFlow() {
  const { index, setIndex, pause, resume } = useAutoStep(flowSteps.length, 2600);
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-brand-900 py-20 text-white lg:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_85%_60%,rgb(133_71_194/0.45),transparent_65%),radial-gradient(40rem_30rem_at_0%_20%,rgb(95_37_158/0.4),transparent_65%)]" />
      <div className={`${container} grid items-center gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14`}>
        <Reveal variant="left">
          <h2 className="font-display text-[2.4rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">
            Trades That Move
            <br />
            With Your <em className="font-serif text-gold-400 italic">Intent.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Every order has a clear path, from the chart to the market, with protection built in.
          </p>
          <ul className="mt-10 space-y-7">
            {intentPoints.map((point) => (
              <li key={point.title} className="group flex gap-5">
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white transition duration-300 group-hover:-translate-y-1 group-hover:border-gold-400/60 group-hover:text-gold-400">
                  <Icon>{point.icon}</Icon>
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold">{point.title}</span>
                  <span className="mt-1 block max-w-sm text-base leading-relaxed text-white/60">{point.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="right">
          <div
            onMouseEnter={pause}
            onMouseLeave={resume}
            onFocus={pause}
            onBlur={resume}
            className="relative overflow-hidden rounded-[32px] border border-white/10 bg-brand-950/70 p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_40px_100px_-40px_rgb(0_0_0/0.9)] sm:p-6"
          >
            <div aria-hidden className="absolute -top-32 -right-24 size-80 rounded-full bg-brand-500/30 blur-3xl" />
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
            <div className="relative">
              <div className="mb-5 flex items-center gap-3 px-1">
                <p className="text-sm font-semibold text-white">Trade flow</p>
                <span aria-hidden className="ml-auto flex gap-1.5">
                  {flowSteps.map((step, i) => (
                    <span key={step.node} className={`h-1 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-gold-400" : "w-3 bg-white/20"}`} />
                  ))}
                </span>
              </div>
              <FlowPanel active={index} onSelect={setIndex} reduced={reduced} />
              <a
                href={links.register}
                className="group mt-5 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gold-400 text-sm font-semibold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                Open Live Account
                <span className="transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Showcase: four animated feature cards ---------- */

type ShowcaseCardProps = {
  href: string;
  label: string;
  title: [string, string];
  text: string;
  art: ReactNode;
};

function ShowcaseCard({ href, label, title, text, art }: ShowcaseCardProps) {
  const handleMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      href={href}
      onPointerMove={handleMove}
      className="group relative isolate flex min-h-[30rem] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(160deg,#2c1449_0%,#1b0c30_55%,#140822_100%)] p-7 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition duration-500 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_30px_60px_-30px_rgb(133_71_194/0.7)] hover:[--fan:1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 sm:min-h-[22rem] sm:p-10"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.35)_1px,transparent_1px)] [background-size:26px_26px] opacity-30 [mask-image:radial-gradient(ellipse_at_55%_35%,black,transparent_70%)]" />
      <div aria-hidden className="h2d-fog absolute -bottom-28 left-1/4 -z-10 h-56 w-2/3 rounded-full bg-brand-400/15 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(24rem circle at var(--x, 50%) var(--y, 50%), rgb(176 136 238 / 0.22), transparent 65%)" }}
      />
      <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur transition group-hover:border-gold-400/50 group-hover:text-white">
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
          <ArrowIcon />
        </span>
        {label}
      </span>
      <div className="relative mt-4 h-60 sm:absolute sm:inset-y-0 sm:right-0 sm:mt-0 sm:h-auto sm:w-[56%]">{art}</div>
      <div className="relative z-10 mt-auto max-w-xs pt-6">
        <h3 className="font-display text-3xl leading-[1.1] font-medium tracking-tight sm:text-[2.1rem]">
          {title[0]}
          <br />
          {title[1]}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-white/65">{text}</p>
      </div>
    </Link>
  );
}

const fanAccounts = accounts.slice(0, 3).map((account) => ({
  name: account.name,
  spread: account.tagline.match(/from ([\d.]+) pips/)?.[1],
}));

function AccountFan() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="h2d-chip absolute inset-0">
        {fanAccounts.map((account, i) => (
          <div
            key={account.name}
            className="absolute top-0 left-[30%] flex h-52 w-32 origin-bottom-left flex-col justify-between overflow-hidden rounded-2xl border border-white/25 bg-[linear-gradient(155deg,#6e33b0_0%,#2c1449_45%,#140822_100%)] p-3.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_24px_40px_-16px_rgb(0_0_0/0.85)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:-top-2 sm:left-[36%] sm:h-56 sm:w-36"
            style={{
              transform: `translateX(calc(${i * 30}px + var(--fan, 0) * ${i * 22}px)) rotate(calc(${-26 + i * 13}deg + var(--fan, 0) * ${i * 7 - 4}deg))`,
              zIndex: i,
            }}
          >
            <span className="h2d-sheen absolute inset-0" style={{ animationDelay: `${i * 0.6}s` }} />
            <span className="relative flex items-start justify-between">
              <span className="h-6 w-8 rounded-md bg-[linear-gradient(135deg,#fde68a,#d4a017)] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.15)]" />
              <span className="font-display text-[0.65rem] font-bold tracking-[0.2em] text-white/80">PIPZE</span>
            </span>
            <span className="relative">
              <span className="block font-display text-lg font-semibold">{account.name}</span>
              {account.spread && <span className="block text-[0.7rem] text-gold-300">Spreads from {account.spread} pips</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const secureChecks = ["Negative balance protection", "Secure fund transfers", "STP execution"];

function SecureChecklist() {
  const { index } = useAutoStep(secureChecks.length + 2, 1300);
  const done = Math.min(index, secureChecks.length);
  const verified = index > secureChecks.length;

  return (
    <div aria-hidden className="absolute inset-0 flex items-center sm:justify-end">
      <div className="w-full max-w-sm space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur sm:-mr-6 sm:max-w-[23rem]">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
          <span className="grid size-9 place-items-center rounded-full bg-white/10 text-gold-400">
            <Icon className="size-5">
              <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
            </Icon>
          </span>
          <span className="text-sm font-semibold tracking-[0.18em]">PIPZE ACCOUNT</span>
          <span className={`grid size-5 place-items-center rounded-full transition-colors duration-500 ${verified ? "bg-gold-400 text-brand-950" : "bg-white/10 text-white/50"}`}>
            <Icon className="size-3">
              <path d="m5 12 5 5 9-10" />
            </Icon>
          </span>
        </div>
        <div className="space-y-1 rounded-xl border border-white/10 bg-brand-950/40 p-2">
          {secureChecks.map((check, i) => {
            const isDone = i < done;
            return (
              <div key={check} className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                <span className={`grid size-5 place-items-center rounded-full transition duration-500 ${isDone ? "scale-100 bg-gold-400/20 text-gold-400" : "scale-90 text-white/30"}`}>
                  <Icon className="size-3.5">
                    <path d="m5 12 5 5 9-10" />
                  </Icon>
                </span>
                <span className={`text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-500 sm:text-sm ${isDone ? "text-white" : "text-white/40"}`}>{check}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-white/10 px-3 py-3">
          {verified ? (
            <span className="grid size-6 place-items-center rounded-full bg-gold-400 text-brand-950">
              <Icon className="size-3.5">
                <path d="m5 12 5 5 9-10" />
              </Icon>
            </span>
          ) : (
            <span className="size-6 animate-spin rounded-full border-2 border-white/15 border-t-gold-400" />
          )}
          <span className="text-sm font-semibold tracking-[0.18em]">{verified ? "PROTECTED" : "CHECKING ..."}</span>
        </div>
      </div>
    </div>
  );
}

function MarketsType() {
  const corners = ["-top-1.5 -left-1.5", "-top-1.5 -right-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"];

  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center sm:justify-start sm:pl-4">
      <div className="relative border border-white/40 px-5 py-4 transition-transform duration-700 group-hover:scale-[1.03]">
        {corners.map((corner) => (
          <span key={corner} className={`absolute size-3 bg-white ${corner}`} />
        ))}
        <p className="font-display text-6xl leading-[0.95] font-semibold tracking-tight lg:text-7xl">
          <span className="h2d-metal block">Trade</span>
          <span className="block">
            <span className="h2d-metal">The World</span>
            <span className="text-gold-400">,</span>
            <span className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.1em] animate-pulse bg-gold-400" />
          </span>
        </p>
      </div>
    </div>
  );
}

const partnerRings = [
  { rx: 132, ry: 40, rotate: -18, dur: 9, moon: 9, gold: true },
  { rx: 116, ry: 50, rotate: 38, dur: 13, moon: 7, gold: false },
  { rx: 142, ry: 30, rotate: 80, dur: 17, moon: 6, gold: false },
];

function PartnerOrbit() {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center sm:justify-end">
      <svg viewBox="0 0 320 320" className="h2d-chip h-full max-h-80 w-auto overflow-visible transition-transform duration-700 group-hover:scale-105">
        <defs>
          <radialGradient id="h2d-sphere" cx="0.35" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.25" stopColor="#d4b3f5" />
            <stop offset="0.6" stopColor="#8547c2" />
            <stop offset="1" stopColor="#22103a" />
          </radialGradient>
          <radialGradient id="h2d-moon" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#8a7aa3" />
          </radialGradient>
          <filter id="h2d-halo" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <circle cx="160" cy="160" r="70" fill="#8547c2" opacity="0.45" filter="url(#h2d-halo)" className="h2d-glow" />
        <circle cx="160" cy="160" r="56" fill="url(#h2d-sphere)" />
        {partnerRings.map((ring) => {
          const path = `M${160 - ring.rx} 160 a${ring.rx} ${ring.ry} 0 1 0 ${ring.rx * 2} 0 a${ring.rx} ${ring.ry} 0 1 0 ${-ring.rx * 2} 0`;
          return (
            <g key={ring.rotate} transform={`rotate(${ring.rotate} 160 160)`}>
              <path d={path} fill="none" stroke="white" strokeOpacity="0.35" />
              <circle r={ring.moon} fill={ring.gold ? "#fdce2a" : "url(#h2d-moon)"} cx={reduced ? 160 + ring.rx : 0} cy={reduced ? 160 : 0}>
                {!reduced && <animateMotion dur={`${ring.dur}s`} repeatCount="indefinite" path={path} />}
              </circle>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ShowcaseGrid() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 py-20 text-white lg:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_28rem_at_15%_0%,rgb(95_37_158/0.45),transparent_65%),radial-gradient(40rem_26rem_at_90%_100%,rgb(133_71_194/0.3),transparent_65%)]" />
      <div className={container}>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-display text-[2.4rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">
              Everything you need, <span className="h2d-mark relative inline-block font-serif text-gold-400 italic">in one place.</span>
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-white/70">
              Accounts, protection, markets and partnerships — all on one secure STP broker built on MetaTrader 5.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <ShowcaseCard
              href="/forex-trading-accounts/overview"
              label="Account types"
              title={["Choose", "Your Account"]}
              text="Standard, Pro, ECN and more — with spreads from 0.0 pips."
              art={<AccountFan />}
            />
          </Reveal>
          <Reveal>
            <ShowcaseCard
              href="/forex-deposits-withdrawals/funds-security"
              label="Secure"
              title={["Secure", "With Built-in Protection"]}
              text="Negative balance protection means you never lose more than your deposit."
              art={<SecureChecklist />}
            />
          </Reveal>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <ShowcaseCard
              href="/forex-trading/instruments"
              label="Markets"
              title={["Trade", "Every Market"]}
              text="Forex, indices, metals, energies, futures and crypto — one secure STP account on MetaTrader 5."
              art={<MarketsType />}
            />
          </Reveal>
          <Reveal>
            <ShowcaseCard
              href="/forex-partner-program/pipze-overview"
              label="Partners"
              title={["Join", "The Partner Program"]}
              text="Grow with Pipze as an Introducing Broker and earn on every client you refer."
              art={<PartnerOrbit />}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
