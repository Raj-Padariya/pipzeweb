"use client";

import { useState } from "react";
import { CopyIcon } from "@/components/platform/CopyIcon";
import { formatCopiers, type MasterTrader } from "@/content/platform-copy-trading";

const AMOUNTS = [100, 500, 1000];

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export function CopyTraderHeroCard({ trader, registerHref }: { trader: MasterTrader; registerHref: string }) {
  const [amount, setAmount] = useState(500);
  // The trader's live 12M return applied to the chosen stake — illustration only.
  const projected = amount * (1 + trader.returnVal / 100);

  return (
    <div className="relative">
      <div className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-brand-700/8 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-400/25 px-3 py-1 text-xs font-bold text-ink">
            <CopyIcon name="trophy" className="size-3.5" />
            #1 Master Trader
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <span aria-hidden className="size-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
            Copying live
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="grid size-14 shrink-0 place-items-center rounded-full font-display font-bold text-white" style={{ background: trader.color }}>
            {trader.avatar}
          </span>
          <div>
            <p className="flex items-center gap-1.5 font-display text-lg font-bold text-ink">
              {trader.name}
              <CopyIcon name="checkCircle" className="size-4 text-brand-700" />
            </p>
            <p className="text-sm text-muted">{trader.country}</p>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-surface-muted p-3">
            <dt className="text-[11px] text-muted">12M Return</dt>
            <dd className="font-display text-lg font-bold text-emerald-700">+{trader.returnVal}%</dd>
          </div>
          <div className="rounded-2xl bg-surface-muted p-3">
            <dt className="text-[11px] text-muted">Win Rate</dt>
            <dd className="font-display text-lg font-bold text-ink">{trader.winVal}%</dd>
          </div>
          <div className="rounded-2xl bg-surface-muted p-3">
            <dt className="text-[11px] text-muted">Copiers</dt>
            <dd className="font-display text-lg font-bold text-ink">{formatCopiers(trader.followersVal)}</dd>
          </div>
        </dl>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold text-ink">Pick & Set Amount</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={a === amount}
                onClick={() => setAmount(a)}
                className={`min-h-10 rounded-xl border text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  a === amount ? "border-brand-700 bg-brand-700/8 text-brand-700" : "border-line text-ink hover:border-brand-700/40"
                }`}
              >
                {usd(a)}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-dashed border-brand-700/30 px-4 py-3" aria-live="polite">
          <span className="text-sm text-muted">At his 12M return</span>
          <span className="font-display text-xl font-bold text-ink">{usd(projected)}</span>
        </div>

        <a
          href={registerHref}
          className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-700 font-semibold text-white transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          Copy Trader
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
      <p className="mt-3 text-center text-xs text-muted">Past performance doesn&apos;t guarantee future results.</p>
    </div>
  );
}
