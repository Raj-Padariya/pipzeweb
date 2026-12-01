"use client";

import Image from "next/image";
import { useState } from "react";
import { useMarketData, type QuoteCategory } from "@/components/market/MarketDataProvider";

const instruments: { label: string; preferred: string; category: QuoteCategory }[] = [
  { label: "EUR/USD", preferred: "EURUSD", category: "currency" },
  { label: "Gold", preferred: "XAUUSD", category: "metals" },
  { label: "Index", preferred: "US30", category: "indices" },
];

// Spreads hero: the page's own formula, Spread % = [(Ask - Bid) / Ask] x 100, worked live on a real quote.
export function SpreadFormulaPanel() {
  const { quotes, status } = useMarketData();
  const [active, setActive] = useState(0);
  const pick = instruments[active];
  const quote = quotes.find((q) => q.name === pick.preferred) ?? quotes.find((q) => q.category === pick.category);
  const spreadPct = quote ? ((quote.ask - quote.bid) / quote.ask) * 100 : null;
  // Derived from the same bid/ask shown above; the feed's own spread field can lag a tick behind them.
  const spreadPoints = quote ? Math.round((quote.ask - quote.bid) * 10 ** quote.digits) : 0;

  return (
    <div className="glass relative overflow-hidden rounded-[28px] p-6 sm:p-8">
      <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold-400/25 blur-3xl" />
      <div className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-brand-700">
            <Image src="/images/fees/spreads/spread-calculate.webp" alt="" width={25} height={24} className="size-5 brightness-0 invert" />
          </span>
          <div>
            <p className="font-semibold text-ink">Live spread check</p>
            <p className="text-xs text-muted">{status === "connected" ? "Live market data" : "Connecting to market data…"}</p>
          </div>
        </div>
        <div role="tablist" aria-label="Instrument" className="flex rounded-xl bg-surface-muted p-1">
          {instruments.map((item, i) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`min-h-9 rounded-lg px-2.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
                i === active ? "bg-white text-brand-700 shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs text-muted">Bid (sell)</p>
          <p className="mt-1 font-mono text-xl font-semibold text-down">{quote ? quote.bid.toFixed(quote.digits) : "—"}</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs text-muted">Ask (buy)</p>
          <p className="mt-1 font-mono text-xl font-semibold text-up">{quote ? quote.ask.toFixed(quote.digits) : "—"}</p>
        </div>
      </div>

      <div className="relative mt-3 rounded-2xl bg-brand-700 p-5 text-white">
        <p className="font-mono text-[11px] text-white/70">[(Ask – Bid) / Ask] x 100</p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p className="font-mono text-3xl font-bold text-gold-400">{spreadPct === null ? "—" : `${spreadPct.toFixed(4)}%`}</p>
          <p className="text-right text-xs text-white/80">
            {quote ? (
              <>
                {quote.name}
                <br />
                <span className="font-mono">{spreadPoints} pt</span>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </div>
  );
}
