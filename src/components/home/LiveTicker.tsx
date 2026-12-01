"use client";

import { useMarketData, type ConnectionStatus, type Quote } from "@/components/market/MarketDataProvider";

const FEATURED = ["EURUSD", "GBPUSD", "USDJPY", "XAUUSD", "XAGUSD", "AUDUSD", "USDCAD", "US30", "UT100", "DE40", "UK100", "BRENT", "USOIL", "EURJPY", "GBPJPY"];
const CARD_SYMBOLS = ["EURUSD", "XAUUSD", "GBPUSD", "US30", "USOIL"];

function pickByName(quotes: Quote[], names: string[], minimum: number, fallbackCount: number) {
  const byName = new Map(quotes.map((q) => [q.name.toUpperCase(), q]));
  const picked = names.map((name) => byName.get(name)).filter((q): q is Quote => Boolean(q));
  return picked.length >= minimum ? picked : quotes.slice(0, fallbackCount);
}

function statusMessage(status: ConnectionStatus) {
  return status === "disconnected" ? "Live market data is temporarily unavailable." : "Connecting to live market data...";
}

function StatusDot({ status }: { status: ConnectionStatus }) {
  const connected = status === "connected";
  return (
    <span className="relative flex size-2">
      <span className={`absolute inline-flex size-full rounded-full opacity-75 ${connected ? "animate-ping-slow bg-emerald-400" : "bg-gold-400"}`} />
      <span className={`relative inline-flex size-2 rounded-full ${connected ? "bg-emerald-400" : "bg-gold-400"}`} />
    </span>
  );
}

function priceTone(quote: Quote) {
  if (quote.direction === "up") return "animate-flash-up text-emerald-300";
  if (quote.direction === "down") return "animate-flash-down text-rose-300";
  return "text-white/85";
}

function TickerItem({ quote }: { quote: Quote }) {
  const up = quote.direction === "up";
  const down = quote.direction === "down";
  return (
    <span className="flex shrink-0 items-center gap-3 px-6">
      <span className="text-sm font-bold tracking-wide text-white">{quote.name}</span>
      <span key={quote.tick} className={`rounded-md px-1.5 font-mono text-sm tabular-nums ${priceTone(quote)}`}>
        {quote.bid.toFixed(quote.digits)}
      </span>
      <span aria-hidden className={`text-xs ${up ? "text-emerald-300" : down ? "text-rose-300" : "text-white/40"}`}>
        {up ? "▲" : down ? "▼" : "•"}
      </span>
    </span>
  );
}

export function LiveQuotesCard({ className = "" }: { className?: string }) {
  const { quotes, status } = useMarketData();
  const rows = pickByName(quotes, CARD_SYMBOLS, 3, 5);

  return (
    <div className={`rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-left text-white ${className}`}>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Live prices</p>
        <StatusDot status={status} />
      </div>
      {rows.length === 0 ? (
        <p className="py-6 text-center text-sm text-white/60">{statusMessage(status)}</p>
      ) : (
        <ul className="divide-y divide-white/10">
          {rows.map((quote) => (
            <li key={quote.symbol} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="font-semibold">{quote.name}</span>
              <span key={quote.tick} className={`rounded px-1.5 font-mono tabular-nums ${priceTone(quote)}`}>
                {quote.bid.toFixed(quote.digits)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function LiveTicker() {
  const { quotes, status } = useMarketData();
  const items = pickByName(quotes, FEATURED, 6, 15);

  return (
    <div className="relative border-t border-white/10 bg-white/[0.04]">
      <div className="mx-auto flex max-w-7xl items-center">
        <div className="z-10 flex shrink-0 items-center gap-2 border-r border-white/10 px-4 py-3.5 sm:px-6">
          <StatusDot status={status} />
          <span className="text-xs font-bold tracking-widest text-white/80 uppercase">Live</span>
        </div>
        <div className="mask-fade-x relative flex-1 overflow-hidden py-3.5" aria-live="off">
          {items.length === 0 ? (
            <p className="px-6 text-sm text-white/60">{statusMessage(status)}</p>
          ) : (
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex" aria-hidden={copy === 1}>
                  {items.map((q) => (
                    <TickerItem key={`${copy}-${q.symbol}`} quote={q} />
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
