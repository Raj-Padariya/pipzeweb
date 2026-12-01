"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useMarketData, type Quote } from "@/components/market/MarketDataProvider";

// Trading-session windows in UTC hours (open inclusive, close exclusive; may wrap past midnight).
const SESSIONS = [
  { city: "Sydney", open: 22, close: 7 },
  { city: "Tokyo", open: 0, close: 9 },
  { city: "London", open: 8, close: 17 },
  { city: "New York", open: 13, close: 22 },
];

const SYMBOLS = ["XAUUSD", "EURUSD", "GBPUSD"];

function isOpen(hour: number, open: number, close: number) {
  return open < close ? hour >= open && hour < close : hour >= open || hour < close;
}

function formatPrice(quote: Quote, value: number) {
  return value.toFixed(quote.digits);
}

export function MacSessionPanel() {
  const { quotes, status } = useMarketData();
  const [utcHour, setUtcHour] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setUtcHour(new Date().getUTCHours());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const byName = new Map(quotes.map((q) => [q.name.toUpperCase(), q]));
  const rows = SYMBOLS.map((s) => byName.get(s)).filter((q): q is Quote => Boolean(q));

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div aria-hidden className="absolute inset-x-[-6%] top-[12%] bottom-[-4%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />

      <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-xl shadow-brand-700/10">
        <div className="flex items-center gap-2 border-b border-line bg-surface-muted px-4 py-3">
          <span aria-hidden className="size-3 rounded-full bg-[#ff5f57]" />
          <span aria-hidden className="size-3 rounded-full bg-[#febc2e]" />
          <span aria-hidden className="size-3 rounded-full bg-[#28c840]" />
          <p className="ml-2 truncate text-xs font-semibold text-muted">Pipze Trading Terminal — macOS</p>
        </div>

        <div className="relative">
          <Image src="/images/platform/mac/chart.webp" alt="Pipze Trading Terminal chart on Mac" width={1920} height={858} className="h-auto w-full" priority />
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:p-5">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wide text-ink uppercase">Market watch</p>
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${status === "connected" ? "text-emerald-700" : "text-muted"}`}>
                <span aria-hidden className={`size-1.5 rounded-full ${status === "connected" ? "bg-emerald-500 motion-safe:animate-pulse" : "bg-gold-400"}`} />
                {status === "connected" ? "Live" : status === "connecting" ? "Connecting" : "Offline"}
              </span>
            </div>
            <ul className="mt-2 divide-y divide-line" aria-label="Live prices">
              {rows.length === 0 &&
                SYMBOLS.map((s) => (
                  <li key={s} className="flex items-center justify-between py-2" aria-hidden>
                    <span className="h-3 w-14 animate-pulse rounded bg-surface-muted" />
                    <span className="h-3 w-24 animate-pulse rounded bg-surface-muted" />
                  </li>
                ))}
              {rows.map((q) => (
                <li key={q.symbol} className="flex items-center justify-between gap-3 py-2 text-xs">
                  <span className="font-bold text-ink">{q.name}</span>
                  <span className="font-mono">
                    <span className="text-rose-600">{formatPrice(q, q.bid)}</span>
                    <span className="mx-1 text-muted">/</span>
                    <span className="text-emerald-700">{formatPrice(q, q.ask)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wide text-ink uppercase">Sessions (UTC)</p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {SESSIONS.map((s) => {
                const open = utcHour !== null && isOpen(utcHour, s.open, s.close);
                return (
                  <li key={s.city} className={`rounded-xl border px-2.5 py-2 ${open ? "border-emerald-500/30 bg-emerald-50" : "border-line"}`}>
                    <p className="text-xs font-semibold text-ink">{s.city}</p>
                    <p className={`text-[11px] font-semibold ${open ? "text-emerald-700" : "text-muted"}`}>{utcHour === null ? "—" : open ? "Open" : "Closed"}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
