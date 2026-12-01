"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { links } from "@/content/site";
import type { AccountSlug } from "@/content/account-types";

// EUR/USD: one standard lot moves $10 per pip.
const PIP_VALUE_PER_LOT = 10;

// Spread and per-side commission as quoted on each live account page.
const costModels = {
  standard: { spread: 1.1, commissionPerSide: 0 },
  "zero-spread": { spread: 0, commissionPerSide: 24 },
  ecn: { spread: 0, commissionPerSide: 7 },
} as const;

const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

const shell = "relative rounded-[28px] border border-white bg-white/90 p-6 shadow-[0_32px_64px_-32px_rgb(95_37_158/0.45)] backdrop-blur sm:p-8";
const eyebrow = "text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase";
const slider = "mt-3 w-full accent-brand-700";

function CostPanel({ slug }: { slug: keyof typeof costModels }) {
  const [lots, setLots] = useState(1);
  const model = costModels[slug];
  const spreadCost = model.spread * PIP_VALUE_PER_LOT * lots;
  const commission = model.commissionPerSide * 2 * lots;
  const total = spreadCost + commission;
  const spreadShare = total === 0 ? 0 : (spreadCost / total) * 100;

  return (
    <div className={shell}>
      <p className={eyebrow}>Cost preview · EUR/USD</p>
      <p className="mt-1 font-display text-xl font-bold text-ink">What a round-turn trade costs</p>

      <label className="mt-6 flex items-center justify-between text-sm text-muted" htmlFor="cost-lots">
        Trade size
        <span className="font-mono text-base font-semibold text-ink">{lots.toFixed(2)} lots</span>
      </label>
      <input id="cost-lots" type="range" min={0.01} max={10} step={0.01} value={lots} onChange={(e) => setLots(Number(e.target.value))} className={slider} />

      <div className="mt-6 h-3 overflow-hidden rounded-full bg-brand-700/15" aria-hidden>
        <div className="h-full rounded-full bg-gold-400 transition-[width] duration-300" style={{ width: `${spreadShare}%` }} />
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-surface-muted px-2 py-3">
          <dt className="text-[11px] text-muted">Spread ({model.spread.toFixed(1)} pips)</dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-ink">{money(spreadCost)}</dd>
        </div>
        <div className="rounded-xl bg-surface-muted px-2 py-3">
          <dt className="text-[11px] text-muted">Commission (${model.commissionPerSide}/side)</dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-ink">{money(commission)}</dd>
        </div>
        <div className="rounded-xl bg-brand-700 px-2 py-3 text-white">
          <dt className="text-[11px] text-white/70">Total</dt>
          <dd className="mt-1 font-mono text-sm font-bold text-gold-400">{money(total)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-[11px] leading-relaxed text-muted">Indicative only, at $10 per pip per standard lot. Live spreads float with the market.</p>
    </div>
  );
}

function SwapFreePanel() {
  const [nights, setNights] = useState(5);

  return (
    <div className={shell}>
      <p className={eyebrow}>Overnight holding</p>
      <p className="mt-1 font-display text-xl font-bold text-ink">Hold positions, pay no swaps</p>

      <label className="mt-6 flex items-center justify-between text-sm text-muted" htmlFor="swap-nights">
        Nights held open
        <span className="font-mono text-base font-semibold text-ink">{nights}</span>
      </label>
      <input id="swap-nights" type="range" min={1} max={30} value={nights} onChange={(e) => setNights(Number(e.target.value))} className={slider} />

      <ol className="mt-5 grid grid-cols-10 gap-1.5" aria-label={`${nights} nights held, no swap charged`}>
        {Array.from({ length: 30 }, (_, i) => (
          <li
            key={i}
            className={`grid aspect-square place-items-center rounded-md text-[10px] font-semibold transition-colors ${
              i < nights ? "bg-brand-700 text-gold-400" : "bg-surface-muted text-muted/60"
            }`}
          >
            {i < nights ? "✓" : i + 1}
          </li>
        ))}
      </ol>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-surface-muted px-4 py-3">
        <span className="text-sm text-muted">Swap charged</span>
        <span className="font-mono text-2xl font-bold text-brand-700">$0.00</span>
      </div>
      <p className="mt-4 text-[11px] leading-relaxed text-muted">
        Instead of these charges, an administration fee is applied to these positions.
      </p>
    </div>
  );
}

function CentPanel() {
  const [deposit, setDeposit] = useState(50);
  const cents = deposit * 100;

  return (
    <div className={shell}>
      <p className={eyebrow}>Trading in the thousands</p>
      <p className="mt-1 font-display text-xl font-bold text-ink">Your deposit, shown in cents</p>

      <label className="mt-6 flex items-center justify-between text-sm text-muted" htmlFor="cent-deposit">
        Deposit
        <span className="font-mono text-base font-semibold text-ink">{money(deposit)}</span>
      </label>
      <input id="cent-deposit" type="range" min={50} max={2000} step={10} value={deposit} onChange={(e) => setDeposit(Number(e.target.value))} className={slider} />

      <div className="mt-6 rounded-2xl bg-brand-700 p-5 text-white">
        <p className="text-xs text-white/70">Cent account balance</p>
        <p className="mt-1 font-mono text-4xl font-bold text-gold-400">
          {cents.toLocaleString("en-US")} <span className="text-base text-white/80">USC</span>
        </p>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-surface-muted px-3 py-2.5">
          <dt className="text-[11px] text-muted">Minimum trade size</dt>
          <dd className="mt-0.5 text-sm font-semibold text-ink">0.01 lot</dd>
        </div>
        <div className="rounded-xl bg-surface-muted px-3 py-2.5">
          <dt className="text-[11px] text-muted">Open with</dt>
          <dd className="mt-0.5 text-sm font-semibold text-ink">$50</dd>
        </div>
      </dl>
    </div>
  );
}

const virtualBalances = [1_000, 10_000, 50_000, 100_000];

function DemoPanel() {
  const [balance, setBalance] = useState(virtualBalances[3]);

  return (
    <div className={shell}>
      <p className={eyebrow}>Practice account</p>
      <p className="mt-1 font-display text-xl font-bold text-ink">Pick your virtual balance</p>

      <div role="radiogroup" aria-label="Virtual balance" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {virtualBalances.map((amount) => {
          const selected = amount === balance;
          return (
            <button
              key={amount}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setBalance(amount)}
              className={`min-h-10 rounded-xl border px-2 py-2 font-mono text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? "border-brand-700 bg-brand-700 text-gold-400" : "border-line bg-white text-ink hover:border-brand-500/40"
              }`}
            >
              {money(amount).replace(".00", "")}
            </button>
          );
        })}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-surface-muted p-4">
          <dt className="text-xs text-muted">Virtual funds</dt>
          <dd className="mt-1 font-mono text-2xl font-bold text-ink">{money(balance).replace(".00", "")}</dd>
        </div>
        <div className="rounded-2xl bg-surface-muted p-4">
          <dt className="text-xs text-muted">Real money at risk</dt>
          <dd className="mt-1 font-mono text-2xl font-bold text-brand-700">$0</dd>
        </div>
      </dl>

      <ButtonLink href={links.register} className="mt-5 w-full justify-center">
        Open Demo Account
      </ButtonLink>
    </div>
  );
}

export function AccountHeroPanel({ slug }: { slug: AccountSlug }) {
  if (slug === "swap-free") return <SwapFreePanel />;
  if (slug === "cent") return <CentPanel />;
  if (slug === "demo") return <DemoPanel />;
  return <CostPanel slug={slug} />;
}
