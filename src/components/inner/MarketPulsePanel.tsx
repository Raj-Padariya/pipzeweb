"use client";

import Image from "next/image";
import { useMarketData, type QuoteCategory } from "@/components/market/MarketDataProvider";

const markets: { category: QuoteCategory; label: string; icon: string; preferred: string }[] = [
  { category: "currency", label: "Forex", icon: "/images/instruments/forex.png", preferred: "EURUSD" },
  { category: "metals", label: "Metals", icon: "/images/instruments/metals.png", preferred: "XAUUSD" },
  { category: "indices", label: "Indices", icon: "/images/instruments/indices.png", preferred: "US30" },

  { category: "shares", label: "Shares", icon: "/images/instruments/shares.png", preferred: "AAPL" },
];

// Market page hero: one live price per market, matching the menu line "Real-time insights into every market".
export function MarketPulsePanel() {
  const { quotes, status } = useMarketData();

  return (
    <div className="glass relative rounded-[28px] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Real-time insights</p>
          <p className="mt-1 font-display text-xl font-bold text-ink">Every market, one view</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
          {status === "connected" ? "Live" : status === "connecting" ? "Connecting" : "Offline"}
        </span>
      </div>

      <ul className="mt-6 space-y-2">
        {markets.map((m) => {
          const inMarket = quotes.filter((q) => q.category === m.category);
          const quote = inMarket.find((q) => q.name === m.preferred) ?? inMarket[0];
          const tone = quote?.direction === "up" ? "animate-flash-up text-up" : quote?.direction === "down" ? "animate-flash-down text-down" : "text-ink";
          const arrow = quote?.direction === "up" ? "▲" : quote?.direction === "down" ? "▼" : "•";

          return (
            <li
              key={m.category}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5 transition hover:border-brand-500/30 hover:shadow-[0_16px_30px_-22px_rgb(95_37_158/0.5)]"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-brand-700/5 transition-transform group-hover:scale-110">
                <Image src={m.icon} alt="" width={28} height={28} className="size-7 object-contain" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{m.label}</span>
                <span className="block truncate font-semibold text-ink">{quote?.name ?? <span className="mt-1 block h-4 w-20 animate-pulse rounded bg-surface-muted" />}</span>
              </span>
              <span className="text-right">
                {quote ? (
                  <>
                    <span key={quote.tick} className={`inline-flex items-center gap-1 rounded-md px-1.5 font-mono text-sm tabular-nums ${tone}`}>
                      <span aria-hidden className="text-[10px]">{arrow}</span>
                      {quote.bid.toFixed(quote.digits)}
                    </span>
                    <span className="block text-[11px] text-muted">Spread {quote.spread}</span>
                  </>
                ) : (
                  <span className="block h-4 w-16 animate-pulse rounded bg-surface-muted" />
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
