"use client";

import { useState } from "react";
import { useMarketData } from "@/components/market/MarketDataProvider";
import { MarketIcon } from "@/components/home5/MarketArt";

const MAX_POINTS = 40;

// Gold hero: the live "Gold Spot / U.S. Dollar" card from pipze.com, plus a sparkline of the ticks seen since the page opened.
export function GoldSpotPanel() {
  const { quotes, status } = useMarketData();
  const quote = quotes.find((q) => q.name === "XAUUSD");
  const [history, setHistory] = useState<number[]>([]);
  const [lastTick, setLastTick] = useState<number | null>(null);

  // Record each new tick while rendering (React's "adjust state on prop change" pattern) instead of in an effect.
  if (quote && quote.tick !== lastTick) {
    setLastTick(quote.tick);
    setHistory((h) => [...h, quote.bid].slice(-MAX_POINTS));
  }

  const first = history[0];
  const change = quote && first !== undefined ? quote.bid - first : 0;
  const changePct = first ? (change / first) * 100 : 0;
  const changeTone = change > 0 ? "text-up" : change < 0 ? "text-down" : "text-muted";

  const min = Math.min(...history);
  const max = Math.max(...history);
  const range = max - min || 1;
  const points = history.map((v, i) => `${(i / Math.max(history.length - 1, 1)) * 100},${36 - ((v - min) / range) * 32}`).join(" ");

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] sm:p-8">
      <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold-400/25 blur-3xl" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span role="img" aria-label="Gold Bars" className="grid size-12 place-items-center rounded-2xl bg-gold-400 text-brand-950 shadow-[0_12px_24px_-12px_rgb(253_206_42/0.9)]">
            <MarketIcon market="metals" className="size-7" />
          </span>
          <div>
            <p className="font-semibold text-ink">Gold Spot / U.S. Dollar</p>
            <p className="text-xs tracking-wide text-muted">XAUUSD · PIPZE</p>
          </div>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
          {status === "connected" ? "LIVE" : status === "connecting" ? "Connecting" : "Offline"}
        </span>
      </div>

      <div className="relative mt-6 flex items-end gap-2">
        {quote ? (
          <p key={quote.tick} className={`rounded font-display text-5xl leading-none font-bold tabular-nums text-ink ${quote.direction === "up" ? "animate-flash-up" : quote.direction === "down" ? "animate-flash-down" : ""}`}>
            {quote.bid.toFixed(quote.digits)}
          </p>
        ) : (
          <span className="h-12 w-48 animate-pulse rounded-xl bg-surface-muted" />
        )}
        <span className="pb-1 text-sm font-semibold text-muted">USD</span>
      </div>
      <p className={`relative mt-2 font-mono text-sm tabular-nums ${changeTone}`}>
        {change >= 0 ? "+" : ""}
        {change.toFixed(quote?.digits ?? 2)} ({changePct >= 0 ? "+" : ""}
        {changePct.toFixed(2)}%) <span className="font-sans text-xs text-muted">since you opened this page</span>
      </p>

      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden className="relative mt-5 h-20 w-full">
        <defs>
          <linearGradient id="gold-spark" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#f5b800" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f5b800" stopOpacity="0" />
          </linearGradient>
        </defs>
        {history.length > 1 ? (
          <>
            <polygon points={`0,40 ${points} 100,40`} fill="url(#gold-spark)" />
            <polyline points={points} fill="none" stroke="#d69a00" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </>
        ) : (
          <line x1="0" x2="100" y1="20" y2="20" stroke="currentColor" className="text-line" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
        )}
      </svg>

      <dl className="relative mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          { label: "Bid", value: quote?.bid.toFixed(quote.digits) },
          { label: "Ask", value: quote?.ask.toFixed(quote.digits) },
          { label: "Spread", value: quote?.spread.toString() },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-line bg-white px-2 py-2">
            <dt className="text-xs text-muted">{item.label}</dt>
            <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-ink">{item.value ?? "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
