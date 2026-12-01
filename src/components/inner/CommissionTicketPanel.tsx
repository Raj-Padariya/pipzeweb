"use client";

import Image from "next/image";
import { useState } from "react";
import { COMMISSION_PER_SIDE } from "@/content/fees-commission";

const lotPresets = [0.01, 0.1, 1, 5];

const aud = (value: number) => `AUD $${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Commission hero: an open → close "ticket" that shows both sides of the round turn for the chosen size.
export function CommissionTicketPanel() {
  const [lots, setLots] = useState(1);
  const perSide = COMMISSION_PER_SIDE * lots;

  return (
    <div className="glass relative overflow-hidden rounded-[28px] p-6 sm:p-8">
      <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold-400/25 blur-3xl" />
      <div className="relative flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-brand-700">
          <Image src="/images/fees/commission/spread-calculate.webp" alt="" width={25} height={24} className="size-5 brightness-0 invert" />
        </span>
        <div>
          <p className="font-semibold text-ink">Round-turn commission</p>
          <p className="text-xs text-muted">Zero Spread account</p>
        </div>
      </div>

      <div role="radiogroup" aria-label="Trade size" className="relative mt-6 grid grid-cols-4 gap-2">
        {lotPresets.map((preset) => {
          const selected = preset === lots;
          return (
            <button
              key={preset}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setLots(preset)}
              className={`min-h-10 rounded-xl border font-mono text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? "border-brand-700 bg-brand-700 text-gold-400" : "border-line bg-white text-ink hover:border-brand-500/40"
              }`}
            >
              {preset.toFixed(2)}
            </button>
          );
        })}
      </div>
      <p className="relative mt-2 text-center text-[11px] text-muted">lots</p>

      <ol className="relative mt-4 space-y-2">
        {[
          { step: "Open position", value: perSide },
          { step: "Close position", value: perSide },
        ].map((row, i) => (
          <li key={row.step} className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3">
            <span className="flex items-center gap-3 text-sm text-ink">
              <span className="grid size-6 place-items-center rounded-full bg-brand-700/10 font-mono text-xs text-brand-700">{i + 1}</span>
              {row.step}
            </span>
            <span className="font-mono text-sm font-semibold text-ink">{aud(row.value)}</span>
          </li>
        ))}
      </ol>

      <div className="relative mt-3 flex items-center justify-between rounded-2xl bg-brand-700 px-5 py-4 text-white">
        <span className="text-sm text-white/80">Round turn</span>
        <span className="font-mono text-2xl font-bold text-gold-400">{aud(perSide * 2)}</span>
      </div>
      <p className="relative mt-3 text-[11px] text-muted">AUD $3 per side per 1 lot (round turn $6), as listed below.</p>
    </div>
  );
}
