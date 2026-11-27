"use client";

import { useState } from "react";
import { useMarketData, type Quote } from "@/components/market/MarketDataProvider";

const START_BALANCE = 100_000;
const LOT_STEPS = [0.1, 0.5, 1] as const;
const SYMBOLS = [
  { name: "EURUSD", contract: 100_000 },
  { name: "GBPUSD", contract: 100_000 },
  { name: "XAUUSD", contract: 100 },
] as const;

type SymbolName = (typeof SYMBOLS)[number]["name"];
type Position = { symbol: SymbolName; side: "Buy" | "Sell"; lots: number; entry: number; contract: number; digits: number };

const usd = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Only USD-quoted symbols are offered, so price difference × lots × contract size is already the P/L in USD.
function positionPnl(position: Position, quote: Quote | undefined) {
  if (!quote) return 0;
  const exit = position.side === "Buy" ? quote.bid : quote.ask;
  const move = position.side === "Buy" ? exit - position.entry : position.entry - exit;
  return move * position.lots * position.contract;
}

export function DemoBalanceSimulator() {
  const { quotes, status } = useMarketData();
  const [symbol, setSymbol] = useState<SymbolName>("EURUSD");
  const [lots, setLots] = useState<number>(0.5);
  const [positions, setPositions] = useState<Position[]>([]);
  const [realised, setRealised] = useState(0);

  const quoteFor = (name: string) => quotes.find((q) => q.name.toUpperCase() === name);
  const active = quoteFor(symbol);
  const floating = positions.reduce((sum, p) => sum + positionPnl(p, quoteFor(p.symbol)), 0);
  const balance = START_BALANCE + realised;
  const equity = balance + floating;

  const open = (side: Position["side"]) => {
    if (!active) return;
    const contract = SYMBOLS.find((s) => s.name === symbol)?.contract ?? 100_000;
    const entry = side === "Buy" ? active.ask : active.bid;
    setPositions((list) => [{ symbol, side, lots, entry, contract, digits: active.digits }, ...list].slice(0, 3));
  };

  const close = (index: number) => {
    const position = positions[index];
    setRealised((r) => r + positionPnl(position, quoteFor(position.symbol)));
    setPositions((list) => list.filter((_, i) => i !== index));
  };

  const reset = () => {
    setPositions([]);
    setRealised(0);
  };

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute inset-x-[-6%] top-[10%] bottom-[-4%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />
      <div className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-brand-700/8 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">Virtual equity</p>
            <p className="mt-1 font-display text-3xl font-bold text-ink tabular-nums" aria-live="polite">
              {usd(equity)}
            </p>
            <p className={`mt-0.5 text-xs font-semibold tabular-nums ${equity >= START_BALANCE ? "text-emerald-700" : "text-rose-600"}`}>
              {equity >= START_BALANCE ? "+" : "−"}
              {usd(Math.abs(equity - START_BALANCE))} vs. $100,000 start
            </p>
          </div>
          <span className="rounded-full bg-gold-400/20 px-2.5 py-1 text-[11px] font-bold text-ink">DEMO</span>
        </div>

        <div role="radiogroup" aria-label="Instrument" className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-surface-muted p-1.5">
          {SYMBOLS.map((s) => {
            const q = quoteFor(s.name);
            const selected = s.name === symbol;
            return (
              <button
                key={s.name}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setSymbol(s.name)}
                className={`flex min-h-14 flex-col items-center justify-center rounded-xl text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  selected ? "bg-white text-brand-700 shadow-sm" : "text-ink hover:text-brand-700"
                }`}
              >
                {s.name}
                <span className="mt-0.5 font-mono text-[11px] font-medium text-muted tabular-nums">{q ? q.bid.toFixed(q.digits) : "—"}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-muted">Volume (lots)</span>
          <div role="radiogroup" aria-label="Volume in lots" className="flex gap-1.5">
            {LOT_STEPS.map((step) => (
              <button
                key={step}
                type="button"
                role="radio"
                aria-checked={step === lots}
                onClick={() => setLots(step)}
                className={`min-h-9 min-w-12 rounded-lg px-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  step === lots ? "bg-brand-700 text-white" : "bg-surface-muted text-ink hover:bg-brand-700/10"
                }`}
              >
                {step}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={!active}
            onClick={() => open("Sell")}
            className="min-h-12 rounded-xl bg-rose-600 px-3 text-sm font-bold text-white transition hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Sell <span className="font-mono text-xs font-medium opacity-90">{active ? active.bid.toFixed(active.digits) : "…"}</span>
          </button>
          <button
            type="button"
            disabled={!active}
            onClick={() => open("Buy")}
            className="min-h-12 rounded-xl bg-emerald-600 px-3 text-sm font-bold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Buy <span className="font-mono text-xs font-medium opacity-90">{active ? active.ask.toFixed(active.digits) : "…"}</span>
          </button>
        </div>

        <div className="mt-4 min-h-[7.5rem] rounded-2xl border border-line p-3">
          {positions.length === 0 ? (
            <p className="grid h-[6.5rem] place-items-center text-center text-xs text-muted">
              {status === "connected" ? "Place a virtual trade — P/L follows live prices." : "Connecting to live prices…"}
            </p>
          ) : (
            <ul className="divide-y divide-line" aria-label="Open virtual positions">
              {positions.map((p, i) => {
                const pnl = positionPnl(p, quoteFor(p.symbol));
                return (
                  <li key={`${p.symbol}-${p.entry}-${i}`} className="flex items-center justify-between gap-2 py-2 text-xs">
                    <span className="min-w-0">
                      <span className={`font-bold ${p.side === "Buy" ? "text-emerald-700" : "text-rose-600"}`}>{p.side}</span>{" "}
                      <span className="font-semibold text-ink">
                        {p.lots} {p.symbol}
                      </span>
                      <span className="block font-mono text-[11px] text-muted">@ {p.entry.toFixed(p.digits)}</span>
                    </span>
                    <span className={`font-mono font-bold tabular-nums ${pnl >= 0 ? "text-emerald-700" : "text-rose-600"}`}>{usd(pnl)}</span>
                    <button
                      type="button"
                      onClick={() => close(i)}
                      aria-label={`Close ${p.side} ${p.lots} ${p.symbol}`}
                      className="min-h-8 rounded-lg border border-line px-2.5 font-semibold text-ink transition hover:border-brand-700/30 focus-visible:outline-2 focus-visible:outline-brand-700"
                    >
                      Close
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 text-xs">
          <span className="text-muted">
            Balance <span className="font-mono font-bold text-ink tabular-nums">{usd(balance)}</span>
          </span>
          <button
            type="button"
            onClick={reset}
            className="min-h-9 rounded-lg px-3 font-semibold text-brand-700 transition hover:bg-brand-700/6 focus-visible:outline-2 focus-visible:outline-brand-700"
          >
            Reset to $100,000
          </button>
        </div>
      </div>
    </div>
  );
}
