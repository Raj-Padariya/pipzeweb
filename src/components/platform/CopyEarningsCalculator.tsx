"use client";

import { useId, useState } from "react";

const DURATIONS = [3, 6, 12, 24];

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export function CopyEarningsCalculator({ registerHref }: { registerHref: string }) {
  const [amount, setAmount] = useState(1000);
  const [monthlyReturn, setMonthlyReturn] = useState(15);
  const [months, setMonths] = useState(12);
  const amountId = useId();
  const returnId = useId();

  // Same compound formula as the live page.
  const final = amount * Math.pow(1 + monthlyReturn / 100, months);
  const profit = final - amount;
  const multiple = (final / amount).toFixed(1);

  return (
    <div className="mx-auto mt-12 grid max-w-5xl overflow-hidden rounded-[32px] border border-line bg-white lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className="grid gap-8 p-6 sm:p-10">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={amountId} className="text-sm font-semibold text-ink">
              Investment Amount (USD)
            </label>
            <output htmlFor={amountId} className="font-display text-lg font-bold text-brand-700">
              {usd(amount)}
            </output>
          </div>
          <input
            id={amountId}
            type="range"
            min={100}
            max={10000}
            step={100}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-3 w-full accent-brand-700"
          />
          <div className="mt-1 flex justify-between text-xs text-muted">
            <span>$100</span>
            <span>$10,000</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={returnId} className="text-sm font-semibold text-ink">
              Trader Average Monthly Return
            </label>
            <output htmlFor={returnId} className="font-display text-lg font-bold text-brand-700">
              {monthlyReturn}%
            </output>
          </div>
          <input
            id={returnId}
            type="range"
            min={5}
            max={30}
            step={1}
            value={monthlyReturn}
            onChange={(e) => setMonthlyReturn(Number(e.target.value))}
            className="mt-3 w-full accent-brand-700"
          />
          <div className="mt-1 flex justify-between text-xs text-muted">
            <span>5%</span>
            <span>30%</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-ink">Duration (Months)</legend>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {DURATIONS.map((m) => {
              const selected = m === months;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setMonths(m)}
                  className={`min-h-11 rounded-xl border text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                    selected ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white text-ink hover:border-brand-700/40"
                  }`}
                >
                  {m}M
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col justify-center gap-2 bg-brand-700 p-6 text-white sm:p-10" aria-live="polite">
        <p className="text-sm font-medium text-white/75">Potential Profit</p>
        <p className="font-display text-4xl font-bold break-all text-gold-400 sm:text-5xl">{usd(profit)}</p>
        <p className="text-sm text-white/80">
          Final Portfolio: <strong className="text-white">{usd(final)}</strong>
        </p>
        <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-sm font-semibold">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4" aria-hidden>
            <path d="M3 17 9 11l4 4 8-8M15 7h6v6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {multiple}× your investment
        </p>
        <a
          href={registerHref}
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gold-400 font-semibold text-ink transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Start Now
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <p className="mt-3 text-xs leading-relaxed text-white/70">*Calculation assumes compound growth. Actual returns may vary. Trading involves risk of loss.</p>
      </div>
    </div>
  );
}
