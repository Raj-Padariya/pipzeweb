"use client";

import { useSyncExternalStore } from "react";
import { useMarketData } from "@/components/market/MarketDataProvider";
import { shareExchanges } from "@/content/shares-market";

const MINUTE = 60_000;

function subscribeToMinute(onChange: () => void) {
  const id = setInterval(onChange, MINUTE);
  return () => clearInterval(id);
}

const currentMinute = () => Math.floor(Date.now() / MINUTE);
// The server has no visitor clock, so session status renders only after hydration.
const serverMinute = () => null;

// A session that crosses midnight (ASX) opens on Sun–Thu evenings and closes on Mon–Fri mornings.
function isOpen(exchange: (typeof shareExchanges)[number], now: Date) {
  const day = now.getUTCDay();
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  if (exchange.open < exchange.close) {
    return day >= 1 && day <= 5 && minutes >= exchange.open && minutes < exchange.close;
  }
  const lateSession = day >= 0 && day <= 4 && minutes >= exchange.open;
  const earlySession = day >= 1 && day <= 5 && minutes < exchange.close;
  return lateSession || earlySession;
}

// Shares hero: which share exchanges are open right now (live FAQ hours) plus live share prices.
export function SharesSessionPanel() {
  const minute = useSyncExternalStore(subscribeToMinute, currentMinute, serverMinute);
  const { quotes, status } = useMarketData();
  const shares = quotes.filter((q) => q.category === "shares").slice(0, 6);
  const now = minute === null ? null : new Date(minute * MINUTE);

  return (
    <div className="glass relative rounded-[28px] p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Exchange Sessions</p>
          <p className="mt-1 text-xl font-semibold text-ink">
            {now ? `${now.toISOString().slice(11, 16)} GMT` : "Checking sessions…"}
          </p>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
          {status === "connected" ? "Live" : status === "connecting" ? "Connecting" : "Offline"}
        </span>
      </div>

      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {shareExchanges.map((exchange) => {
          const open = now ? isOpen(exchange, now) : null;
          return (
            <li key={exchange.market} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
              <span>
                <span className="block text-sm font-semibold text-ink">{exchange.market}</span>
                <span className="block text-xs text-muted">{exchange.hours} GMT</span>
              </span>
              {open === null ? (
                <span className="h-5 w-12 animate-pulse rounded-full bg-surface-muted" />
              ) : (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${open ? "bg-emerald-50 text-emerald-700" : "bg-surface-muted text-muted"}`}
                >
                  {open ? "Open" : "Closed"}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs font-semibold text-ink">Live share prices</p>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {shares.length === 0
          ? Array.from({ length: 6 }, (_, i) => <li key={i} className="h-14 animate-pulse rounded-xl bg-surface-muted" />)
          : shares.map((q) => {
              const tone = q.direction === "up" ? "animate-flash-up text-up" : q.direction === "down" ? "animate-flash-down text-down" : "text-muted";
              return (
                <li key={q.symbol} className="rounded-xl border border-line bg-white px-3 py-2 transition hover:-translate-y-0.5 hover:border-brand-500/30">
                  <span className="block truncate text-sm font-bold text-ink">{q.name}</span>
                  <span key={q.tick} className={`mt-0.5 block rounded font-mono text-xs tabular-nums ${tone}`}>
                    {q.bid.toFixed(q.digits)}
                  </span>
                </li>
              );
            })}
      </ul>
    </div>
  );
}
