"use client";

import { useMarketData } from "@/components/market/MarketDataProvider";
import { indicesByRegion } from "@/content/indices-market";

const totalIndices = indicesByRegion.reduce((sum, r) => sum + r.symbols.length, 0);

// Indices hero: the page's 11 indices laid out by region, each with its live price.
export function IndicesWorldPanel() {
  const { quotes, status } = useMarketData();
  const bySymbol = new Map(quotes.filter((q) => q.category === "indices").map((q) => [q.name, q]));

  return (
    <div className="relative rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] sm:p-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Global Indices</p>
          <p className="mt-1 font-display text-5xl leading-none font-bold text-brand-700">{totalIndices}</p>
          <p className="mt-1 text-sm text-muted">indices across 3 regions</p>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
          {status === "connected" ? "Live" : status === "connecting" ? "Connecting" : "Offline"}
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {indicesByRegion.map((r) => (
          <section key={r.region} aria-label={r.region}>
            <p className="flex items-center gap-2 text-xs font-semibold text-ink">
              <span aria-hidden className="size-1.5 rounded-full bg-gold-400" />
              {r.region}
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {r.symbols.map((symbol) => {
                const q = bySymbol.get(symbol);
                const tone = q?.direction === "up" ? "animate-flash-up text-up" : q?.direction === "down" ? "animate-flash-down text-down" : "text-muted";
                return (
                  <li
                    key={symbol}
                    className="rounded-xl border border-line bg-white px-3 py-2 transition hover:-translate-y-0.5 hover:border-brand-500/30"
                  >
                    <span className="block text-sm font-bold text-ink">{symbol}</span>
                    {q ? (
                      <span key={q.tick} className={`mt-0.5 block rounded font-mono text-xs tabular-nums ${tone}`}>
                        {q.bid.toFixed(q.digits)}
                      </span>
                    ) : (
                      <span className="mt-1.5 block h-3 w-14 animate-pulse rounded bg-surface-muted" />
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
