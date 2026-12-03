"use client";

import { useMarketData, type QuoteCategory } from "@/components/market/MarketDataProvider";
import { InstrumentIcon } from "@/components/inner/InstrumentIcon";
import type { InstrumentIconName } from "@/content/trading-instruments";

const markets: { category: QuoteCategory; label: string; icon: InstrumentIconName; preferred: string }[] = [
  { category: "currency", label: "Forex", icon: "forex", preferred: "EURUSD" },
  { category: "metals", label: "Metals", icon: "metals", preferred: "XAUUSD" },
  { category: "indices", label: "Indices", icon: "indices", preferred: "US30" },

  { category: "shares", label: "Shares", icon: "shares", preferred: "AAPL" },
];

// Market page hero: one live price per market, matching the menu line "Real-time insights into every market".
export function MarketPulsePanel() {
  const { quotes, status } = useMarketData();

  return (
    <div className="relative rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] sm:p-8">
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
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl bg-surface-muted px-3 py-2.5 ring-1 ring-brand-300/30 transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-22px_rgb(95_37_158/0.5)]"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] text-gold-400 transition-transform group-hover:scale-110">
                <InstrumentIcon name={m.icon} className="size-5" />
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
