"use client";

import { useMarketData } from "@/components/market/MarketDataProvider";
import { commodityFamilies } from "@/content/commodities-market";

// Commodities hero: hard vs soft families from the intro, with live prices where Pipze streams one (gold, silver).
export function CommodityFamiliesPanel() {
  const { quotes, status } = useMarketData();
  const bySymbol = new Map(quotes.map((q) => [q.name, q]));

  return (
    <div className="relative rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Commodities on Pipze</p>
          <p className="mt-1 text-xl font-semibold text-ink">
            From <span className="text-brand-700">0.1 Lot</span>
          </p>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
          {status === "connected" ? "Live" : status === "connecting" ? "Connecting" : "Offline"}
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {commodityFamilies.map((family, index) => (
          <section
            key={family.name}
            aria-label={family.name}
            className={`rounded-2xl border p-4 ${index === 0 ? "border-brand-500/20 bg-white" : "border-gold-400/40 bg-gold-400/5"}`}
          >
            <p className="text-sm font-semibold text-ink">{family.name}</p>
            <p className="text-xs text-muted">{family.note}</p>
            <ul className="mt-3 space-y-2">
              {family.items.map((item) => {
                const quote = "symbol" in item ? bySymbol.get(item.symbol) : undefined;
                const tone = quote?.direction === "up" ? "animate-flash-up text-up" : quote?.direction === "down" ? "animate-flash-down text-down" : "text-muted";
                return (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-2 rounded-xl bg-surface-muted px-3 py-2 text-sm transition hover:translate-x-0.5"
                  >
                    <span className="font-medium text-ink">{item.label}</span>
                    {"symbol" in item &&
                      (quote ? (
                        <span key={quote.tick} className={`rounded font-mono text-xs tabular-nums ${tone}`}>
                          {quote.bid.toFixed(quote.digits)}
                        </span>
                      ) : (
                        <span className="h-3 w-12 animate-pulse rounded bg-line" />
                      ))}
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
