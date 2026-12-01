"use client";

import { useId, useState } from "react";

const DEPOSIT = 1000;
const usd = (value: number) => `$${Math.abs(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Illustrative only: a $1,000 account hit by a price gap, showing the Stop Out deficit Pipze writes off.
export function NegativeBalancePanel() {
  const sliderId = useId();
  const [gapLoss, setGapLoss] = useState(1300);

  const rawBalance = DEPOSIT - gapLoss;
  const compensation = Math.max(0, -rawBalance);
  const finalBalance = Math.max(0, rawBalance);
  const isProtected = compensation > 0;
  const remainingPct = (finalBalance / DEPOSIT) * 100;
  const deficitPct = Math.min(100, (compensation / DEPOSIT) * 100);

  return (
    <div className="glass animate-pass-in rounded-[28px] border border-line p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Price gap simulator</p>
          <p className="mt-1 font-display text-lg font-bold text-ink">Deposit {usd(DEPOSIT)}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
            isProtected ? "bg-emerald-50 text-emerald-700" : "bg-surface-muted text-muted"
          }`}
        >
          {isProtected ? "Protection active" : "Within balance"}
        </span>
      </div>

      <div className="mt-6" aria-hidden>
        <div className="flex justify-between font-mono text-[11px] text-muted">
          <span>−{usd(DEPOSIT)}</span>
          <span>0</span>
          <span>{usd(DEPOSIT)}</span>
        </div>
        <div className="relative mt-1.5 grid h-4 grid-cols-2 overflow-hidden rounded-full bg-surface-muted">
          <div className="relative">
            <span
              className="absolute inset-y-0 right-0 rounded-l-full bg-rose-500/25 transition-all duration-300 [background-image:repeating-linear-gradient(135deg,transparent_0_6px,rgb(225_29_72/0.35)_6px_8px)]"
              style={{ width: `${deficitPct}%` }}
            />
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 rounded-r-full bg-brand-700 transition-all duration-300" style={{ width: `${remainingPct}%` }} />
          </div>
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-gold-400" />
        </div>
      </div>

      <label htmlFor={sliderId} className="mt-6 flex items-center justify-between text-sm font-semibold text-ink">
        Loss from a market gap
        <span className="font-mono text-rose-600">−{usd(gapLoss)}</span>
      </label>
      <input
        id={sliderId}
        type="range"
        min={0}
        max={2000}
        step={50}
        value={gapLoss}
        onChange={(e) => setGapLoss(e.target.valueAsNumber)}
        className="mt-3 h-10 w-full cursor-pointer accent-brand-700"
      />

      <dl className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white text-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <dt className="text-muted">Balance after Stop Out</dt>
          <dd className={`font-mono font-semibold ${rawBalance < 0 ? "text-rose-600" : "text-ink"}`}>
            {rawBalance < 0 ? "−" : ""}
            {usd(rawBalance)}
          </dd>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <dt className="text-muted">Pipze compensates</dt>
          <dd className="font-mono font-semibold text-emerald-700">+{usd(compensation)}</dd>
        </div>
        <div className="flex items-center justify-between px-4 py-3" aria-live="polite">
          <dt className="font-semibold text-ink">Your balance</dt>
          <dd className="font-mono text-base font-bold text-brand-700">{usd(finalBalance)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-muted">You never owe more than your deposited funds.</p>
    </div>
  );
}
