"use client";

import { PrizeArt } from "./PrizeArt";
import { useEffect, useState, type KeyboardEvent } from "react";
import { links, prizes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stats = [
  { value: 1000, prefix: "$", suffix: "", label: "Max cash voucher" },
  { value: 2, prefix: "", suffix: "", label: "All-expenses trips" },
  { value: 60, prefix: "", suffix: "d", label: "Voucher validity" },
];

const CYCLE_MS = 3600;

// Sparkles around the prize: position (percent of the stage) and twinkle offset.
const sparkles = [
  { x: 6, y: 14, size: 14, delay: 0 },
  { x: 88, y: 8, size: 18, delay: 0.8 },
  { x: 94, y: 70, size: 12, delay: 1.6 },
  { x: 2, y: 78, size: 16, delay: 2.2 },
];

function Sparkle({ size }: { size: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}

// Rewards as a golden ticket: the chosen prize on the ticket, every prize in a row beneath it. The row plays on its own
// until the visitor picks a prize.
function RewardPicker() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const prize = prizes[active];

  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % prizes.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [autoplay]);

  const pick = (index: number) => {
    setAutoplay(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const target = (active + step + prizes.length) % prizes.length;
    pick(target);
    document.getElementById(`reward-tab-${target}`)?.focus();
  };

  return (
    <div>
      {/* Drop shadow sits on the wrapper so the ticket's notch mask does not clip it. */}
      <div className="[filter:drop-shadow(0_30px_50px_rgb(253_206_42/0.22))]">
        <div
          id="reward-stage"
          role="tabpanel"
          aria-labelledby={`reward-tab-${active}`}
          className="relative isolate grid overflow-hidden rounded-[1.75rem] bg-[linear-gradient(115deg,#f6d466_0%,#fdce2a_28%,#d6a321_52%,#fde38a_74%,#e0ac22_100%)] text-brand-950 sm:grid-cols-[9rem_1fr] sm:[mask-composite:intersect] sm:[mask-image:radial-gradient(circle_at_9rem_0,transparent_16px,#000_17px),radial-gradient(circle_at_9rem_100%,transparent_16px,#000_17px)]"
        >
          {/* Foil sheen sweeping across the ticket. */}
          <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <span className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden" />
          </span>
          <span aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.07)_0_2px,transparent_2px_14px)]" />

          {/* Stub */}
          <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-brand-950/25 p-5 sm:flex-col sm:items-start sm:border-r-2 sm:border-b-0 sm:p-6">
            <div>
              <p className="text-[10px] font-extrabold tracking-[0.22em] uppercase">Trade &amp; Win</p>
              <p className="mt-1 font-display text-4xl leading-none font-black tabular-nums">
                {String(active + 1).padStart(2, "0")}
                <span className="text-lg text-brand-950/50">/{String(prizes.length).padStart(2, "0")}</span>
              </p>
              <p className="mt-1 text-[10px] font-semibold tracking-[0.16em] text-brand-950/60 uppercase">Reward</p>
            </div>
            <span aria-hidden className="h-10 w-24 bg-[repeating-linear-gradient(90deg,#1a0c33_0_2px,transparent_2px_4px,#1a0c33_4px_5px,transparent_5px_8px,#1a0c33_8px_11px,transparent_11px_13px)] opacity-75 sm:h-12 sm:w-full" />
          </div>

          {/* Prize */}
          <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
            <div className="relative mx-auto grid size-56 place-items-center sm:size-60">
              <span
                aria-hidden
                className="absolute inset-0 animate-[hero-orbit_28s_linear_infinite] rounded-full bg-[repeating-conic-gradient(from_0deg,rgb(255_255_255/0.55)_0deg_7deg,transparent_7deg_18deg)] [mask-image:radial-gradient(circle,#000_25%,transparent_70%)] motion-reduce:animate-none"
              />
              <span aria-hidden className="absolute inset-[18%] rounded-full bg-white/50 blur-2xl" />
              {sparkles.map((s) => (
                <span key={`${s.x}-${s.y}`} aria-hidden className="absolute animate-twinkle text-white motion-reduce:animate-none" style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.delay}s` }}>
                  <Sparkle size={s.size} />
                </span>
              ))}
              <div key={prize.label} className="relative animate-pass-in motion-reduce:animate-none">
                <div role="img" aria-label={prize.label} className="aspect-square w-40 -rotate-3 animate-float overflow-hidden rounded-[1.25rem] shadow-[0_24px_40px_-16px_rgb(26_12_51/0.7)] ring-4 ring-white motion-reduce:animate-none sm:w-44">
                  <PrizeArt art={prize.art} className="size-full" />
                </div>
              </div>
            </div>

            <div key={`text-${prize.label}`} className="animate-pass-in text-center motion-reduce:animate-none md:text-left">
              <p className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-gold-400 uppercase">
                <span className="size-1.5 animate-pulse rounded-full bg-gold-400" />
                You can win
              </p>
              <p className="mt-3 font-display text-3xl leading-tight font-black sm:text-4xl lg:text-5xl">{prize.label}</p>
              <dl className="mt-6 grid grid-cols-3 gap-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse rounded-xl bg-brand-950/90 px-2 py-3 text-center sm:px-3">
                    <dt className="mt-1 text-[11px] leading-tight text-white/70">{stat.label}</dt>
                    <dd>
                      <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} className="block font-display text-xl font-bold text-gold-400 sm:text-2xl" />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div role="tablist" aria-label="Trade & Win rewards" onKeyDown={onKeyDown} className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
        {prizes.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.label}
              id={`reward-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="reward-stage"
              tabIndex={selected ? 0 : -1}
              onClick={() => pick(i)}
              className={`relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border p-2.5 text-center transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:flex-row sm:text-left ${
                selected ? "-translate-y-1 border-gold-400 bg-gold-400/10" : "border-white/10 bg-white/[0.04] hover:border-white/25"
              }`}
            >
              {selected && autoplay && (
                <span key={active} aria-hidden className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gold-400 motion-reduce:hidden" style={{ animation: `row-progress ${CYCLE_MS}ms linear both` }} />
              )}
              <span className={`size-11 shrink-0 overflow-hidden rounded-xl transition ${selected ? "ring-2 ring-gold-400" : "opacity-75 ring-1 ring-white/10"}`}>
                <PrizeArt art={item.art} className="size-full" />
              </span>
              <span className={`min-w-0 text-xs leading-tight font-semibold sm:text-sm ${selected ? "text-white" : "text-white/65"}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TradeWin() {
  return (
    <Section tone="dark">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          label="Trade & Win"
          title={
            <>
              Trade more. <span>Win more.</span>
            </>
          }
          text="Every lot you trade unlocks real rewards instant cash vouchers, Pipze merch, and fully-paid trips to Goa & Thailand. Automatically credited as you hit each milestone."
        />
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={links.tradeAndWinStart} className="rounded-full">
            Get Started Now
          </ButtonLink>
          <ButtonLink href={links.tradeAndWin} variant="outline" className="rounded-full">
            See all rewards
          </ButtonLink>
        </div>
      </div>

      <Reveal delay={120} className="mt-12">
        <RewardPicker />
      </Reveal>
    </Section>
  );
}
