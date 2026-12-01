"use client";

import Image from "next/image";
import { useMarketData, type Quote } from "@/components/market/MarketDataProvider";

const STRIP = ["EURUSD", "XAUUSD", "GBPUSD", "US30", "USOIL", "USDJPY"];

function pickStrip(quotes: Quote[]) {
  const byName = new Map(quotes.map((q) => [q.name.toUpperCase(), q]));
  const picked = STRIP.map((name) => byName.get(name)).filter((q): q is Quote => Boolean(q));
  return picked.length >= 3 ? picked : quotes.slice(0, 6);
}

function tone(quote: Quote) {
  if (quote.direction === "up") return "animate-flash-up text-emerald-700";
  if (quote.direction === "down") return "animate-flash-down text-rose-600";
  return "text-ink";
}

type WebTradeBrowserPanelProps = {
  url: string;
  image: { src: string; width: number; height: number; alt: string };
};

export function WebTradeBrowserPanel({ url, image }: WebTradeBrowserPanelProps) {
  const { quotes, status } = useMarketData();
  const strip = pickStrip(quotes);
  const host = url.replace(/^https?:\/\//, "");

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div aria-hidden className="absolute inset-x-[-6%] top-[14%] bottom-[-6%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />
      <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-2xl shadow-brand-700/15">
        <div className="flex items-center gap-3 border-b border-line bg-surface-muted px-4 py-2.5">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-rose-400" />
            <span className="size-2.5 rounded-full bg-gold-400" />
            <span className="size-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-white px-3 py-1 text-xs text-muted">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-3 shrink-0 text-emerald-600" aria-hidden>
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" />
            </svg>
            <span className="truncate">{host}</span>
          </span>
          <span className="hidden text-[11px] font-semibold text-muted sm:inline">No download</span>
        </div>

        <div className="flex items-center gap-4 overflow-hidden border-b border-line px-4 py-2" aria-label="Live prices">
          <span className={`flex shrink-0 items-center gap-1.5 text-[11px] font-bold ${status === "connected" ? "text-emerald-700" : "text-muted"}`}>
            <span aria-hidden className={`size-1.5 rounded-full ${status === "connected" ? "bg-emerald-500 motion-safe:animate-pulse" : "bg-gold-400"}`} />
            LIVE
          </span>
          {strip.length === 0 ? (
            <span className="h-3 w-48 animate-pulse rounded bg-surface-muted" aria-hidden />
          ) : (
            strip.map((quote) => (
              <span key={quote.symbol} className="flex shrink-0 items-center gap-1.5 text-[11px]">
                <span className="font-bold text-ink">{quote.name}</span>
                <span key={quote.tick} className={`rounded px-0.5 font-mono tabular-nums ${tone(quote)}`}>
                  {quote.bid.toFixed(quote.digits)}
                </span>
              </span>
            ))
          )}
        </div>

        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority className="h-auto w-full" />
      </div>
    </div>
  );
}
