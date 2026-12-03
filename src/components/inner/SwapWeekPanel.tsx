"use client";

import { useState } from "react";
import { lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { formatPips, swapExamples } from "@/content/fees-swap-rates";

// Wednesday's rollover is charged three times to cover the weekend.
const nights = [
  { day: "Mon", multiplier: 1 },
  { day: "Tue", multiplier: 1 },
  { day: "Wed", multiplier: 3 },
  { day: "Thu", multiplier: 1 },
  { day: "Fri", multiplier: 1 },
];

const totalNights = nights.reduce((sum, n) => sum + n.multiplier, 0);

// Swap hero: one trading week of rollovers for an example instrument, with Wednesday's triple swap made visible.
export function SwapWeekPanel() {
  const [instrumentIndex, setInstrumentIndex] = useState(0);
  const [direction, setDirection] = useState<"long" | "short">("long");
  const example = swapExamples[instrumentIndex];
  const rate = example[direction];
  const weekTotal = rate * totalNights;
  const positive = rate > 0;

  const pill = (selected: boolean) =>
    `min-h-10 rounded-full px-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
      selected ? "bg-brand-700 text-white" : "text-muted hover:text-ink"
    }`;

  return (
    <div className={`relative overflow-hidden p-6 sm:p-8 ${lightCard}`}>
      <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold-400/25 blur-3xl" />
      <p className="relative text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Rollover week</p>
      <p className="relative mt-1 font-display text-xl font-bold text-ink">One week held overnight</p>

      <div className="relative mt-5 flex flex-wrap gap-2">
        <div role="radiogroup" aria-label="Instrument" className="flex rounded-full bg-surface-muted p-1 ring-1 ring-brand-300/40">
          {swapExamples.map((ex, i) => (
            <button key={ex.instrument} type="button" role="radio" aria-checked={i === instrumentIndex} onClick={() => setInstrumentIndex(i)} className={pill(i === instrumentIndex)}>
              {ex.instrument}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label="Direction" className="flex rounded-full bg-surface-muted p-1 ring-1 ring-brand-300/40">
          {(["long", "short"] as const).map((d) => (
            <button key={d} type="button" role="radio" aria-checked={d === direction} onClick={() => setDirection(d)} className={pill(d === direction)}>
              {d === "long" ? "Buy" : "Sell"}
            </button>
          ))}
        </div>
      </div>

      <ol className="relative mt-6 grid grid-cols-5 items-end gap-2" aria-label="Swap per night">
        {nights.map((n) => {
          const value = rate * n.multiplier;
          return (
            <li key={n.day} className="flex flex-col items-center gap-2">
              <span className={`text-[11px] font-semibold tabular-nums ${positive ? "text-emerald-700" : "text-rose-600"}`}>
                {value > 0 ? "+" : ""}
                {value.toFixed(2)}
              </span>
              <span
                aria-hidden
                className={`w-full rounded-lg transition-[height] duration-500 ${positive ? "bg-up/70" : "bg-down/70"} ${n.multiplier === 3 ? "ring-2 ring-gold-400 ring-offset-2" : ""}`}
                style={{ height: `${n.multiplier * 22}px` }}
              />
              <span className="text-xs font-semibold text-ink">{n.day}</span>
              {n.multiplier === 3 && <span className="-mt-1 text-[10px] font-bold text-gold-500">×3</span>}
            </li>
          );
        })}
      </ol>

      <div className={`relative mt-5 flex items-center justify-between rounded-[1.25rem] px-5 py-4 text-white ${purpleFill}`}>
        <span className="text-sm text-white/80">
          Week total <span className="text-white/60">({totalNights} swaps)</span>
        </span>
        <span className={`font-display text-xl font-bold tabular-nums ${positive ? "text-gold-400" : "text-white"}`}>{formatPips(weekTotal)}</span>
      </div>
      <p className="relative mt-3 text-[11px] leading-relaxed text-muted">Using the example rate of {formatPips(rate)} per lot per night. Swap values are indicative and may change daily.</p>
    </div>
  );
}
