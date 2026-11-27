"use client";

import { useMarketData, type Quote } from "@/components/market/MarketDataProvider";

// Preferred symbols; any the feed doesn't carry are filled from the rest of the feed.
const PREFERRED = ["XAUUSD", "EURUSD", "GBPUSD", "US30"];
const COUNT = 4;

const categoryLabel: Record<Quote["category"], string> = {
  currency: "Forex",
  metals: "Metals",
  indices: "Indices",
  shares: "Shares",
  energies: "Energies",
};

function pickCards(quotes: Quote[]) {
  const bySymbol = new Map(quotes.map((q) => [q.symbol.toUpperCase(), q]));
  const picked = PREFERRED.map((s) => bySymbol.get(s)).filter((q): q is Quote => q !== undefined);
  for (const q of quotes) {
    if (picked.length >= COUNT) break;
    if (!picked.includes(q)) picked.push(q);
  }
  return picked.slice(0, COUNT);
}

export function HeroMarketStrip() {
  const { quotes, status } = useMarketData();
  const cards = pickCards(quotes);
  const live = status === "connected" && quotes.length > 0;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-white">Live market prices</p>
        <span className="flex items-center gap-2 text-xs font-semibold text-white/70">
          <span className={`size-2 rounded-full ${live ? "animate-pulse bg-up" : "bg-white/40"}`} />
          {live ? "Streaming" : status === "disconnected" ? "Reconnecting" : "Connecting"}
        </span>
      </div>

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.length === 0
          ? Array.from({ length: COUNT }, (_, i) => <li key={i} className="h-[8.5rem] animate-pulse rounded-2xl border border-white/8 bg-white/[0.04]" />)
          : cards.map((q) => {
              const down = q.direction === "down";
              return (
                <li
                  key={`${q.symbol}-${q.tick}`}
                  className={`rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-gold-400/40 sm:p-5 ${
                    q.direction === "up" ? "animate-flash-up" : down ? "animate-flash-down" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block truncate font-display text-base font-bold text-white sm:text-lg">{q.symbol}</span>
                      <span className="block text-[11px] text-white/55">{categoryLabel[q.category]}</span>
                    </span>
                    <span
                      aria-label={down ? "Price falling" : "Price rising"}
                      className={`grid size-7 shrink-0 place-items-center rounded-full ${down ? "bg-down/15 text-down" : "bg-up/15 text-up"}`}
                    >
                      <svg aria-hidden viewBox="0 0 12 12" className={`size-3 ${down ? "rotate-180" : ""}`} fill="currentColor">
                        <path d="M6 2l4 6H2z" />
                      </svg>
                    </span>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-2 text-xs tabular-nums">
                    <div>
                      <dt className="text-white/55">Bid</dt>
                      <dd className={`mt-0.5 text-sm font-bold sm:text-base ${down ? "text-down" : "text-up"}`}>{q.bid.toFixed(q.digits)}</dd>
                    </div>
                    <div>
                      <dt className="text-white/55">Ask</dt>
                      <dd className="mt-0.5 text-sm font-bold text-white sm:text-base">{q.ask.toFixed(q.digits)}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 border-t border-white/8 pt-2.5 text-[11px] text-white/55">
                    Spread <b className="text-white/85">{q.spread}</b>
                  </p>
                </li>
              );
            })}
      </ul>
    </div>
  );
}
