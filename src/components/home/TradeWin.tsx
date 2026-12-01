"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { links, prizes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FlowRibbons } from "./FlowRibbons";

const stats = [
  { value: "$1,000", label: "Max cash voucher" },
  { value: "2", note: "persons", label: "All-expenses trips" },
  { value: "60d", label: "Voucher validity" },
];

function ChartIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
    </svg>
  );
}

function FlagIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
    </svg>
  );
}

function TrophyIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
    </svg>
  );
}

const flow = [
  { label: "Trade lots", Icon: ChartIcon },
  { label: "Hit a milestone", Icon: FlagIcon },
  { label: "Win the reward", Icon: TrophyIcon },
];

const tierOf = (art: string) => (art === "goa" || art === "thailand" ? "Trip" : art.startsWith("voucher") ? "Cash voucher" : "Pipze merch");

// Trip labels carry their lot target after " · " (e.g. "Goa · 250 lots").
const rewards = prizes.map((p) => {
  const [name, target] = p.label.split(" · ");
  return { art: p.art, name, target, tier: tierOf(p.art) };
});

// Signed distance from the active card, wrapped so the deck loops in both directions.
const offsetFrom = (index: number, active: number) => {
  const n = rewards.length;
  const raw = (((index - active) % n) + n) % n;
  return raw > n / 2 ? raw - n : raw;
};

function Arrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous reward" : "Next reward"}
      className="grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
    >
      <svg aria-hidden viewBox="0 0 24 24" className={`size-5 ${dir === "prev" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

// Soft purple and gold glows only; the ribbons carry the rest of the background.
function TradeWinBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-y-16 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden sm:-inset-y-20">
      <span className="absolute -top-32 -left-24 size-[28rem] rounded-full bg-brand-500/25 blur-3xl" />
      <span className="absolute right-[-6rem] bottom-[-8rem] size-[30rem] rounded-full bg-gold-400/10 blur-3xl" />
    </div>
  );
}

// Trades needed to fill the demo meter on the front card.
const TRADES_TO_WIN = 5;
const AUTO_TRADE_MS = 1100;
const NEXT_PRIZE_MS = 2600;
const CHART_CANDLES = 12;

type Candle = { open: number; close: number; high: number; low: number };

// Deterministic, mostly-rising candles so server and client markup match.
function candleAt(n: number, open: number): Candle {
  const move = ((n * 37) % 11) - 3.5;
  const close = open + move;
  return { open, close, high: Math.max(open, close) + 1 + (n % 3), low: Math.min(open, close) - 1 - ((n * 5) % 3) };
}

const initialCandles = (() => {
  const list: Candle[] = [];
  let open = 50;
  for (let n = 0; n < CHART_CANDLES; n += 1) {
    const c = candleAt(n, open);
    list.push(c);
    open = c.close;
  }
  return list;
})();

const winConfetti = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2;
  return {
    tx: `${Math.round(Math.cos(angle) * (120 + (i % 3) * 30))}px`,
    ty: `${Math.round(Math.sin(angle) * (120 + (i % 3) * 30))}px`,
    rot: `${i * 47}deg`,
    color: ["bg-gold-400", "bg-brand-500", "bg-white", "bg-[#b088ee]"][i % 4],
  };
});

function MiniChart({ candles }: { candles: Candle[] }) {
  const lows = candles.map((c) => c.low);
  const highs = candles.map((c) => c.high);
  const min = Math.min(...lows);
  const span = Math.max(...highs) - min || 1;
  const y = (v: number) => 38 - ((v - min) / span) * 34;
  const step = 100 / candles.length;
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-11 w-full" aria-hidden>
      {candles.map((c, i) => {
        const up = c.close >= c.open;
        const x = i * step + step / 2;
        const isLast = i === candles.length - 1;
        return (
          <g key={i} className={isLast ? "animate-prize-pop" : ""} style={isLast ? { transformOrigin: `${x}px 40px`, transformBox: "view-box" } : undefined}>
            <line x1={x} x2={x} y1={y(c.high)} y2={y(c.low)} stroke={up ? "#fdce2a" : "#b088ee"} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            <rect x={x - step * 0.3} width={step * 0.6} y={y(Math.max(c.open, c.close))} height={Math.max(1.2, Math.abs(y(c.open) - y(c.close)))} rx="0.6" fill={up ? "#fdce2a" : "#b088ee"} />
          </g>
        );
      })}
    </svg>
  );
}

export function TradeWin() {
  const [active, setActive] = useState(0);
  const [trades, setTrades] = useState(0);
  const [tradeCount, setTradeCount] = useState(0);
  const [candles, setCandles] = useState(initialCandles);
  const [paused, setPaused] = useState(false);
  const [userPlaying, setUserPlaying] = useState(false);
  const nextTimer = useRef(0);
  const current = rewards[active];
  const won = trades >= TRADES_TO_WIN;
  const pct = Math.round((trades / TRADES_TO_WIN) * 100);
  // The left-hand Trade → Milestone → Win flow lights up in step with the demo.
  const flowStep = won ? 2 : trades >= TRADES_TO_WIN - 1 ? 1 : 0;

  const showPrize = (index: number) => {
    window.clearTimeout(nextTimer.current);
    setActive((index + rewards.length) % rewards.length);
    setTrades(0);
  };

  const placeTrade = () => {
    if (won) return;
    setTradeCount((n) => n + 1);
    setCandles((list) => [...list.slice(1), candleAt(CHART_CANDLES + tradeCount, list[list.length - 1].close)]);
    const next = trades + 1;
    setTrades(next);
    if (next >= TRADES_TO_WIN) {
      nextTimer.current = window.setTimeout(() => {
        setActive((a) => (a + 1) % rewards.length);
        setTrades(0);
      }, NEXT_PRIZE_MS);
    }
  };

  const onTradeClick = () => {
    setUserPlaying(true);
    placeTrade();
  };

  const placeTradeRef = useRef(placeTrade);
  useEffect(() => {
    placeTradeRef.current = placeTrade;
  });

  // Until the visitor plays, the terminal trades on its own so the meter fills and prizes get won.
  useEffect(() => {
    if (paused || userPlaying || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => placeTradeRef.current(), AUTO_TRADE_MS);
    return () => window.clearInterval(timer);
  }, [paused, userPlaying]);

  useEffect(() => () => window.clearTimeout(nextTimer.current), []);

  const targetLots = current.target ? Number.parseInt(current.target, 10) : null;
  // Real lot targets exist only for the trips; the other prizes count demo trades.
  const remaining = targetLots
    ? `Trade ${targetLots - Math.round((targetLots * trades) / TRADES_TO_WIN)} more lots`
    : `${TRADES_TO_WIN - trades} more ${TRADES_TO_WIN - trades === 1 ? "trade" : "trades"}`;

  return (
    <Section tone="dark">
      <TradeWinBackdrop />
      <FlowRibbons />
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div>
          <SectionHeading
            label="Trade & Win"
            title={
              <>
                Trade more. <span>Win more.</span>
              </>
            }
            text="Every lot you trade unlocks real rewards instant cash vouchers, Pipze merch, and fully-paid trips to Goa & Thailand. Automatically credited as you hit each milestone."
          />

          {/* The whole promo in one line: trade, hit the milestone, take the reward home. */}
          <ol className="mt-7 flex flex-wrap items-center gap-2.5">
            {flow.map((step, i) => {
              const isCurrent = i === flowStep;
              const isWin = i === flow.length - 1;
              return (
                <li key={step.label} className="flex items-center gap-2.5">
                  <span
                    className={`flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm font-semibold ${
                      isCurrent ? "scale-105 bg-gold-400 text-brand-950 shadow-[0_10px_30px_-10px_rgb(253_206_42/0.8)]" : "bg-white/10 text-white ring-1 ring-white/15"
                    } transition duration-300`}
                  >
                    <span className={`grid size-8 place-items-center rounded-full ${isCurrent ? "bg-brand-900 text-gold-400" : "bg-gold-400/15 text-gold-400"}`}>
                      <step.Icon className="size-4" />
                    </span>
                    {step.label}
                  </span>
                  {!isWin && (
                    <span aria-hidden className="hidden text-gold-400 sm:flex">
                      {[0, 1].map((k) => (
                        <span key={k} className="animate-tap-chevron motion-reduce:animate-none" style={{ animationDelay: `${(i * 2 + k) * 0.15}s` }}>
                          ›
                        </span>
                      ))}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-white/60">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold text-gold-400">
                  {stat.value}
                  {"note" in stat && <span className="ml-1 text-sm font-semibold text-gold-400/80">{stat.note}</span>}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={links.tradeAndWinStart} className="rounded-full">
              Get Started Now
            </ButtonLink>
            <ButtonLink href={links.tradeAndWin} variant="outline" className="rounded-full">
              See all rewards
            </ButtonLink>
          </div>
        </div>

        <Reveal delay={120} className="min-w-0">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Trade & Win rewards"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative"
          >
            <span aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/25 blur-3xl" />
            {/* Winner's stage: three spotlights falling on the deck and a glowing podium under it. */}
            <span aria-hidden className="absolute -top-24 left-1/2 -z-10 h-[30rem] w-28 origin-top -translate-x-1/2 rotate-[24deg] bg-gradient-to-b from-white/15 via-white/5 to-transparent blur-xl" />
            <span aria-hidden className="absolute -top-24 left-1/2 -z-10 h-[30rem] w-32 -translate-x-1/2 bg-gradient-to-b from-gold-300/20 via-gold-300/5 to-transparent blur-xl" />
            <span aria-hidden className="absolute -top-24 left-1/2 -z-10 h-[30rem] w-28 origin-top -translate-x-1/2 -rotate-[24deg] bg-gradient-to-b from-white/15 via-white/5 to-transparent blur-xl" />
            <span aria-hidden className="absolute top-[19rem] left-1/2 -z-10 h-16 w-[85%] -translate-x-1/2 rounded-[50%] border border-gold-400/30 bg-[radial-gradient(closest-side,rgb(253_206_42/0.3),transparent)] sm:top-[21rem]" />

            {/* 3D deck: the active reward faces front, its neighbours fan out and tilt away. */}
            <div className="relative h-[24rem] overflow-hidden [perspective:1200px] sm:h-[26rem]">
              {rewards.map((r, i) => {
                const o = offsetFrom(i, active);
                const dist = Math.abs(o);
                const isActive = o === 0;
                return (
                  <button
                    key={r.art}
                    type="button"
                    onClick={() => showPrize(i)}
                    aria-label={`${r.name}${r.target ? `, ${r.target}` : ""}`}
                    aria-current={isActive}
                    tabIndex={dist > 1 ? -1 : 0}
                    className={`absolute top-1/2 left-1/2 w-52 overflow-hidden rounded-[1.75rem] bg-white text-left shadow-[0_30px_60px_-24px_rgb(0_0_0/0.7)] transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 motion-reduce:transition-none sm:w-60 ${
                      isActive ? (won ? "ring-4 ring-gold-300 shadow-[0_0_60px_-6px_rgb(253_206_42/0.8)]" : "ring-4 ring-gold-400") : "ring-1 ring-white/30"
                    }`}
                    style={{
                      transform: `translate(-50%, -50%) translateX(${o * 58}%) scale(${1 - dist * 0.16 + (isActive && won ? 0.04 : 0)}) rotateY(${-o * 28}deg)`,
                      zIndex: 10 - dist,
                      opacity: dist > 2 ? 0 : 1,
                      filter: dist === 0 ? "none" : `brightness(${1 - dist * 0.22})`,
                      pointerEvents: dist > 2 ? "none" : "auto",
                    }}
                  >
                    <span className="relative block aspect-[5/4] w-full bg-[#f3ecfb]">
                      <Image src={`/images/home/rewards/${r.art}.jpg`} alt="" fill sizes="240px" className={`object-cover transition duration-500 ${isActive && !won ? "grayscale-[60%]" : ""}`} />
                      <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-brand-900/85 px-2.5 py-1 text-[10px] font-bold tracking-wide text-gold-400 uppercase backdrop-blur-sm">
                        <TrophyIcon className="size-3" />
                        Win this
                      </span>
                      {/* Locked until the meter fills; then a WON stamp slams on. */}
                      {isActive && !won && (
                        <span className="absolute inset-0 grid place-items-center bg-brand-950/30">
                          <span className="grid size-12 place-items-center rounded-full bg-brand-950/80 text-gold-400 ring-2 ring-gold-400/60">
                            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <rect x="5" y="11" width="14" height="10" rx="2" />
                              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                            </svg>
                          </span>
                        </span>
                      )}
                      {isActive && won && (
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="animate-prize-pop -rotate-12 rounded-xl border-4 border-gold-400 bg-brand-950/85 px-4 py-1 font-display text-3xl font-extrabold tracking-wider text-gold-400 shadow-[0_0_30px_rgb(253_206_42/0.6)]">
                            WON!
                          </span>
                        </span>
                      )}
                    </span>
                    <span className="block px-5 pt-3.5 pb-4">
                      <span className="block text-[10px] font-bold tracking-[0.18em] text-brand-600 uppercase">{r.tier}</span>
                      <span className="mt-0.5 block font-display text-lg leading-tight font-bold text-brand-950">{r.name}</span>
                      <span className="mt-3 flex items-center gap-2">
                        <ChartIcon className="size-4 shrink-0 text-brand-600" />
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-brand-950/10">
                          {isActive && <span className="block h-full rounded-full bg-gradient-to-r from-brand-500 to-gold-400 transition-[width] duration-500" style={{ width: `${pct}%` }} />}
                        </span>
                        <TrophyIcon className={`size-4 shrink-0 ${isActive && won ? "text-gold-500" : "text-brand-950/30"}`} />
                      </span>
                      <span className="mt-1.5 block text-[11px] font-semibold text-brand-950/60">
                        {isActive && targetLots
                          ? `${Math.round((targetLots * trades) / TRADES_TO_WIN)} / ${targetLots} lots`
                          : isActive
                            ? `${pct}% unlocked`
                            : r.target
                              ? `Trade ${r.target}`
                              : "Trade lots to unlock"}
                      </span>
                    </span>
                  </button>
                );
              })}

              {won &&
                winConfetti.map((piece) => (
                  <span
                    key={`${active}-${piece.rot}`}
                    aria-hidden
                    className={`pointer-events-none absolute top-1/2 left-1/2 z-20 h-3 w-1.5 animate-confetti rounded-sm motion-reduce:hidden ${piece.color}`}
                    style={{ ["--tx" as string]: piece.tx, ["--ty" as string]: piece.ty, ["--rot" as string]: piece.rot }}
                  />
                ))}
            </div>

            {/* Mini trade terminal: every trade adds a candle and fills the front card's meter. */}
            <div className="relative mx-auto -mt-2 flex w-full max-w-md items-center gap-3 rounded-2xl bg-white/[0.07] p-2.5 pl-4 ring-1 ring-white/15 backdrop-blur-sm">
              <div className="w-20 shrink-0 sm:w-28">
                <MiniChart candles={candles} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-[0.16em] whitespace-nowrap text-gold-400 uppercase">{userPlaying ? "Your demo trades" : "Trade to win"}</p>
                <p className="line-clamp-2 text-sm leading-tight font-bold text-white">
                  {won ? `${current.name} unlocked!` : `${remaining} → win ${current.name}`}
                </p>
              </div>
              <button
                type="button"
                onClick={onTradeClick}
                disabled={won}
                className={`relative flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-gold-400 px-4 text-sm font-bold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 disabled:opacity-70 ${
                  won ? "" : "animate-tap-ring motion-reduce:animate-none"
                }`}
              >
                <ChartIcon className="size-4" />
                Trade
                {tradeCount > 0 && (
                  <span
                    key={tradeCount}
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-1/2 z-30 animate-confetti rounded-full bg-gold-400 px-2.5 py-1 text-xs font-extrabold whitespace-nowrap text-brand-950 shadow-[0_0_18px_rgb(253_206_42/0.9)] ring-2 ring-white/80 [--tx:-110px] [--ty:-130px] [animation-duration:1.1s] sm:[--tx:-170px] motion-reduce:hidden"
                    style={{ ["--rot" as string]: "0deg" }}
                  >
                    +1 lot
                  </span>
                )}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-5">
              <Arrow dir="prev" onClick={() => showPrize(active - 1)} />
              <div className="flex items-center gap-2">
                {rewards.map((r, i) => (
                  <span key={r.art} aria-hidden className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-gold-400" : "w-2 bg-white/30"}`} />
                ))}
              </div>
              <Arrow dir="next" onClick={() => showPrize(active + 1)} />
            </div>
            <p className="mt-3 text-center text-[11px] text-white/50">Demo meter · real rewards unlock by lots traded on your live account · Images by Freepik</p>
            <p aria-live="polite" className="sr-only">
              {won ? `${current.name} unlocked` : `${current.name}, ${pct}% unlocked`}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
