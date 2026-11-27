"use client";

import { useMarketData, type QuoteCategory } from "@/components/market/MarketDataProvider";
import { links } from "@/content/site";

type ForexLiveTableProps = { category?: QuoteCategory | QuoteCategory[]; title?: string; maxRows?: number };

function spreadTone(spread: number) {
  if (spread <= 5) return "bg-emerald-50 text-emerald-700";
  if (spread <= 15) return "bg-amber-50 text-amber-700";
  return "bg-rose-50 text-rose-700";
}

export function ForexLiveTable({ category = "currency", title = "Currency pairs", maxRows = 8 }: ForexLiveTableProps) {
  const { quotes, status } = useMarketData();
  const categories: QuoteCategory[] = Array.isArray(category) ? category : [category];
  const rows = quotes.filter((q) => categories.includes(q.category)).slice(0, maxRows);

  return (
    <div className="card overflow-hidden rounded-[1.75rem]">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
        <p className="font-display text-base font-bold text-ink">{title}</p>
        <p className="flex items-center gap-2 text-xs font-medium text-muted">
          <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
          {status === "connected" ? "Live market data connected" : status === "connecting" ? "Loading market data..." : "Disconnected from live data"}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="text-xs tracking-wider text-muted uppercase">
            <tr className="border-b border-line">
              <th scope="col" className="px-5 py-3.5 font-semibold">Instrument</th>
              <th scope="col" className="px-5 py-3.5 text-center font-semibold">Spread</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Bid</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Ask</th>
              <th scope="col" className="px-5 py-3.5 text-center font-semibold">Trade</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0
              ? Array.from({ length: Math.min(maxRows, 8) }, (_, i) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    {Array.from({ length: 5 }, (_, j) => (
                      <td key={j} className="px-5 py-4">
                        <span className="block h-4 animate-pulse rounded bg-surface-muted" style={{ width: `${50 + ((i + j) % 3) * 18}%` }} />
                      </td>
                    ))}
                  </tr>
                ))
              : rows.map((q) => {
                  const flash = q.direction === "up" ? "animate-flash-up text-up" : q.direction === "down" ? "animate-flash-down text-down" : "text-ink";
                  return (
                    <tr key={q.symbol} className="group border-b border-line transition-colors last:border-0 hover:bg-surface-muted">
                      <td className="px-5 py-3 font-bold text-ink">{q.name}</td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex min-w-10 justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${spreadTone(q.spread)}`}>{q.spread}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span key={`b${q.tick}`} className={`rounded-md px-1.5 py-0.5 font-mono tabular-nums ${flash}`}>{q.bid.toFixed(q.digits)}</span>
                      </td>
                      <td className="px-5 py-3">
                        <span key={`a${q.tick}`} className={`rounded-md px-1.5 py-0.5 font-mono tabular-nums ${flash}`}>{q.ask.toFixed(q.digits)}</span>
                      </td>
                      <td className="px-5 py-3 text-center">
                        <a
                          href={links.login}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center rounded-lg border border-line px-4 text-xs font-bold text-brand-700 transition group-hover:border-brand-700 group-hover:bg-brand-700 group-hover:text-white focus-visible:outline-2 focus-visible:outline-brand-700"
                        >
                          TRADE
                        </a>
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
