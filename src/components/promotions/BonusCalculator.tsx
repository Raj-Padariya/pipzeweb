"use client";

import { useId, useState } from "react";
import { depositBonusRules } from "@/content/promotions";

const { minDeposit, maxBonus, dollarsPerLot, exampleDeposit } = depositBonusRules;
const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

// Deposit → bonus → lots needed to withdraw it (1 standard lot per $2 of bonus, bonus capped).
export function BonusCalculator() {
  const inputId = useId();
  const [raw, setRaw] = useState(String(exampleDeposit));
  const deposit = Math.max(0, Number.parseFloat(raw) || 0);
  const bonus = Math.min(deposit, maxBonus);
  const lots = bonus / dollarsPerLot;
  const belowMin = deposit > 0 && deposit < minDeposit;

  const rows = [
    { label: "Your deposit amount", value: usd(deposit) },
    { label: "100% bonus we provide", value: usd(bonus), note: deposit > maxBonus ? `Capped at ${usd(maxBonus)}` : undefined },
    { label: "Divide your bonus by half", value: `${usd(bonus)} / ${dollarsPerLot}` },
  ];

  return (
    <div className="band-card relative overflow-hidden p-6 sm:p-8">
      <label htmlFor={inputId} className="text-sm font-semibold text-white/80">
        Enter your deposit (USD)
      </label>
      <div className="mt-2 flex items-center rounded-2xl bg-white/10 ring-1 ring-white/15 focus-within:ring-2 focus-within:ring-gold-400">
        <span aria-hidden className="pl-4 font-display text-2xl font-bold text-gold-400">
          $
        </span>
        <input
          id={inputId}
          type="number"
          inputMode="decimal"
          min={0}
          step={50}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          className="w-full bg-transparent px-3 py-4 font-display text-2xl font-bold text-white tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>
      {belowMin && <p className="mt-2 text-xs font-semibold text-gold-300">Minimum deposit for the bonus is {usd(minDeposit)}.</p>}

      <dl className="mt-6 divide-y divide-white/10 rounded-2xl bg-white/5 ring-1 ring-white/10" aria-live="polite">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-sm text-white/70">
              {r.label}
              {r.note && <span className="block text-xs text-gold-300">{r.note}</span>}
            </dt>
            <dd className="font-display text-lg font-bold text-white tabular-nums">{r.value}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between gap-4 rounded-b-2xl bg-gold-400 px-5 py-4 text-brand-950">
          <dt className="text-sm font-bold">Number of lots to trade</dt>
          <dd className="font-display text-2xl font-extrabold tabular-nums">{lots.toLocaleString("en-US", { maximumFractionDigits: 2 })} Lots</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-white/55">
        1 standard lot for every {usd(dollarsPerLot)} of bonus. Maximum bonus {usd(maxBonus)}. Bonus valid for 30 days from the date of deposit.
      </p>
    </div>
  );
}
