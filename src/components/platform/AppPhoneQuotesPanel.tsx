"use client";

import { useEffect, useState } from "react";
import { useMarketData, type Quote } from "@/components/market/MarketDataProvider";

const WATCHLIST = ["EURUSD", "XAUUSD", "GBPUSD", "USDJPY", "US30", "USOIL"];
const TOAST_MS = 2200;

function pickWatchlist(quotes: Quote[]) {
  const byName = new Map(quotes.map((q) => [q.name.toUpperCase(), q]));
  const picked = WATCHLIST.map((name) => byName.get(name)).filter((q): q is Quote => Boolean(q));
  return picked.length >= 3 ? picked : quotes.slice(0, 6);
}

function priceTone(quote: Quote) {
  if (quote.direction === "up") return "animate-flash-up text-emerald-700";
  if (quote.direction === "down") return "animate-flash-down text-rose-600";
  return "text-ink";
}

export function AppPhoneQuotesPanel() {
  const { quotes, status } = useMarketData();
  const rows = pickWatchlist(quotes);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [toast, setToast] = useState<"Buy" | "Sell" | null>(null);

  const selected = rows.find((q) => q.name === selectedName) ?? rows[0];

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div className="relative mx-auto w-full max-w-[19rem]">
      <div aria-hidden className="absolute inset-x-[-18%] top-[10%] bottom-[-4%] -z-10 rounded-[56px] bg-[linear-gradient(160deg,rgb(95_37_158/0.16),rgb(253_206_42/0.18))]" />

      <div className="rounded-[44px] border-[10px] border-ink bg-ink shadow-2xl shadow-brand-700/20">
        <div className="relative overflow-hidden rounded-[34px] bg-white">
          <div aria-hidden className="mx-auto mt-2 h-5 w-24 rounded-full bg-ink" />

          <div className="flex items-center justify-between px-5 pt-3">
            <p className="font-display text-base font-bold text-ink">Quotes</p>
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${status === "connected" ? "text-emerald-700" : "text-muted"}`}>
              <span aria-hidden className={`size-1.5 rounded-full ${status === "connected" ? "bg-emerald-500 motion-safe:animate-pulse" : "bg-gold-400"}`} />
              {status === "connected" ? "Live" : status === "connecting" ? "Connecting" : "Offline"}
            </span>
          </div>

          <ul className="mt-2 min-h-[15.5rem] divide-y divide-line px-3" aria-label="Live watchlist">
            {rows.length === 0 &&
              Array.from({ length: 5 }, (_, i) => (
                <li key={i} className="flex items-center justify-between px-2 py-3" aria-hidden>
                  <span className="h-3 w-16 animate-pulse rounded bg-surface-muted" />
                  <span className="h-3 w-20 animate-pulse rounded bg-surface-muted" />
                </li>
              ))}
            {rows.map((quote) => {
              const isSelected = quote.name === selected?.name;
              return (
                <li key={quote.symbol}>
                  <button
                    type="button"
                    onClick={() => setSelectedName(quote.name)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-2 py-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
                      isSelected ? "bg-brand-700/6" : "hover:bg-surface-muted"
                    }`}
                  >
                    <span className="text-[13px] font-bold text-ink">{quote.name}</span>
                    <span className="flex gap-2 font-mono text-[12px] tabular-nums">
                      <span key={`b${quote.tick}`} className={`rounded px-1 ${priceTone(quote)}`}>
                        {quote.bid.toFixed(quote.digits)}
                      </span>
                      <span key={`a${quote.tick}`} className={`rounded px-1 ${priceTone(quote)}`}>
                        {quote.ask.toFixed(quote.digits)}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="m-3 rounded-2xl bg-surface-muted p-3">
            <p className="text-center text-[11px] font-semibold text-muted">{selected ? `${selected.name} · one-tap trading` : "One-tap trading"}</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!selected}
                onClick={() => setToast("Sell")}
                className="min-h-10 rounded-xl bg-rose-600 text-sm font-bold text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                Sell
              </button>
              <button
                type="button"
                disabled={!selected}
                onClick={() => setToast("Buy")}
                className="min-h-10 rounded-xl bg-emerald-600 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
              >
                Buy
              </button>
            </div>
          </div>

          <div
            role="status"
            aria-live="polite"
            className={`absolute inset-x-3 top-10 rounded-2xl bg-ink px-4 py-3 text-white shadow-xl transition-all duration-300 ${
              toast ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
            }`}
          >
            {toast && selected && (
              <>
                <p className="text-[11px] font-semibold text-gold-400">Order Tips</p>
                <p className="text-sm font-bold">
                  {toast} {selected.name} · Executed Instantly
                </p>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted">Live prices · preview only, no order is placed.</p>
    </div>
  );
}
