"use client";

import { useMarketData } from "@/components/market/MarketDataProvider";

// Illustrates the page's own example — "a EUR/USD buy trade represents buying EUR and selling USD" — on the live EUR/USD price.
export function ForexPairAnatomy() {
  const { quotes, status } = useMarketData();
  const eurusd = quotes.find((q) => q.name === "EURUSD");
  const flash = eurusd?.direction === "up" ? "animate-flash-up text-up" : eurusd?.direction === "down" ? "animate-flash-down text-down" : "text-ink";

  return (
    <div className="relative rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">How a pair works</p>
        <span className="flex items-center gap-2 text-xs font-medium text-muted">
          <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
          {status === "connected" ? "Live" : status === "connecting" ? "Connecting" : "Offline"}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-stretch gap-3">
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="text-xs text-muted">Base currency</p>
          <p className="mt-1 font-display text-4xl font-bold text-brand-700">EUR</p>
          <p className="mt-3 inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">You buy</p>
        </div>
        <span aria-hidden className="self-center font-display text-3xl font-bold text-gold-500">/</span>
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="text-xs text-muted">Quote currency</p>
          <p className="mt-1 font-display text-4xl font-bold text-brand-700">USD</p>
          <p className="mt-3 inline-flex rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">You sell</p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-brand-700 p-4 text-white">
        {[
          { label: "Bid", value: eurusd?.bid.toFixed(eurusd.digits), key: `b${eurusd?.tick}` },
          { label: "Ask", value: eurusd?.ask.toFixed(eurusd.digits), key: `a${eurusd?.tick}` },
          { label: "Spread", value: eurusd ? String(eurusd.spread) : undefined, key: "s" },
        ].map((item) => (
          <div key={item.label}>
            <dt className="text-[11px] tracking-wide text-white/65 uppercase">{item.label}</dt>
            <dd className="mt-1 font-mono text-base tabular-nums sm:text-lg">
              {item.value === undefined ? (
                <span className="block h-5 w-16 animate-pulse rounded bg-white/20" />
              ) : (
                <span key={item.key} className={`rounded px-1 ${item.label === "Spread" ? "text-gold-400" : flash === "text-ink" ? "text-white" : flash}`}>
                  {item.value}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-sm leading-relaxed text-muted">A EUR/USD buy trade represents buying EUR and selling USD.</p>
    </div>
  );
}
