"use client";

import { useMarketData } from "@/components/market/MarketDataProvider";
import { popularIndices } from "@/content/indices-market";

export function PopularIndicesCards() {
  const { quotes } = useMarketData();

  return (
    <ul className="grid gap-3">
      {popularIndices.map((index, i) => {
        const q = quotes.find((quote) => quote.name === index.symbol);
        const tone = q?.direction === "up" ? "animate-flash-up text-up" : q?.direction === "down" ? "animate-flash-down text-down" : "text-brand-700";
        return (
          <li
            key={index.name}
            className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:border-brand-500/30 hover:shadow-[0_20px_36px_-26px_rgb(95_37_158/0.5)] sm:p-5"
          >
            <span className="font-display text-3xl font-bold text-transparent [-webkit-text-stroke:1.5px_var(--color-brand-500)] transition-colors group-hover:text-brand-700">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg font-bold text-ink">{index.name}</span>
              <span className="block text-sm leading-snug text-muted">{index.text}</span>
            </span>
            <span className="text-right">
              {q ? (
                <span key={q.tick} className={`rounded px-1 font-mono text-sm tabular-nums ${tone}`}>
                  {q.bid.toFixed(q.digits)}
                </span>
              ) : (
                <span className="block h-4 w-16 animate-pulse rounded bg-surface-muted" />
              )}
              <span className="mt-0.5 block text-[11px] text-muted">{index.symbol}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
