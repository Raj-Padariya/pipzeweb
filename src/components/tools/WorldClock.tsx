"use client";

import { useSyncExternalStore } from "react";
import { marketCities, utcSessions, type MarketCity } from "@/content/analysis-tools";

/* One shared 1s ticker for every clock on the page; the server snapshot is 0 so nothing time-based is rendered until hydration. */
let now = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

function useNow() {
  return useSyncExternalStore(
    subscribe,
    () => now,
    () => 0,
  );
}

const formatters = new Map<string, Intl.DateTimeFormat>();

function zoned(ms: number, timeZone: string) {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { timeZone, hourCycle: "h23", weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    formatters.set(timeZone, f);
  }
  const parts = Object.fromEntries(f.formatToParts(ms).map((p) => [p.type, p.value]));
  return {
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
    time: `${parts.hour}:${parts.minute}:${parts.second}`,
    date: `${parts.weekday}, ${parts.day} ${parts.month}`,
    weekend: parts.weekday === "Sat" || parts.weekday === "Sun",
  };
}

const pad = (n: number) => String(n).padStart(2, "0");
const inWindow = (hour: number, start: number, end: number) => (start < end ? hour >= start && hour < end : hour >= start || hour < end);

// Spot FX closes from Friday 22:00 to Sunday 22:00 UTC.
function fxMarketOpen(ms: number) {
  const d = new Date(ms);
  const day = d.getUTCDay();
  const h = d.getUTCHours();
  return !(day === 6 || (day === 5 && h >= 22) || (day === 0 && h < 22));
}

function cityOpen(city: MarketCity, ms: number) {
  const t = zoned(ms, city.tz);
  return !t.weekend && t.hour >= city.open && t.hour < city.close;
}

function StatusBadge({ open, tone = "light" }: { open: boolean; tone?: "light" | "dark" }) {
  const closed = tone === "dark" ? "bg-white/10 text-white/60" : "bg-surface-muted text-muted";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase ${open ? "bg-emerald-500/15 text-emerald-500" : closed}`}>
      <span className={`size-1.5 rounded-full ${open ? "animate-pulse bg-emerald-500 motion-reduce:animate-none" : "bg-current opacity-60"}`} />
      {open ? "Open" : "Closed"}
    </span>
  );
}

function AnalogClock({ hour, minute, second }: { hour: number; minute: number; second: number }) {
  const hand = (deg: number, length: number, className: string, width: number) => (
    <line x1="50" y1="50" x2="50" y2={50 - length} transform={`rotate(${deg} 50 50)`} className={className} strokeWidth={width} strokeLinecap="round" />
  );
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="size-24 shrink-0">
      <circle cx="50" cy="50" r="46" className="fill-white/5 stroke-white/15" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="50" y1="9" x2="50" y2={i % 3 === 0 ? 16 : 13} transform={`rotate(${i * 30} 50 50)`} className={i % 3 === 0 ? "stroke-gold-400" : "stroke-white/30"} strokeWidth="2" strokeLinecap="round" />
      ))}
      {hand((hour % 12) * 30 + minute / 2, 24, "stroke-white", 4)}
      {hand(minute * 6 + second / 10, 34, "stroke-white/85", 3)}
      {hand(second * 6, 36, "stroke-gold-400", 1.5)}
      <circle cx="50" cy="50" r="3.5" className="fill-gold-400" />
    </svg>
  );
}

/** Live local time and business-hours status for each financial centre (sits in a dark section). */
export function WorldClockCards() {
  const ms = useNow();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {marketCities.map((city) => {
        const t = ms ? zoned(ms, city.tz) : null;
        return (
          <li key={city.city} className="band-card relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-xl font-bold text-ink">{city.city}</p>
                <p className="mt-0.5 text-xs font-semibold tracking-wider text-muted uppercase">{city.zone}</p>
              </div>
              {t ? <StatusBadge open={cityOpen(city, ms)} tone="dark" /> : <span className="h-6 w-16 rounded-full bg-white/10" />}
            </div>
            <div className="mt-6 flex items-center gap-5">
              <AnalogClock hour={t?.hour ?? 10} minute={t?.minute ?? 10} second={t?.second ?? 0} />
              <div>
                <p className="font-mono text-2xl font-bold text-white tabular-nums">
                  {t?.time ?? "--:--:--"}
                </p>
                <p className="mt-1 text-sm text-muted">{t?.date ?? "\u00a0"}</p>
              </div>
            </div>
            <p className="mt-6 border-t border-line pt-4 text-xs text-muted">
              Local hours{" "}
              <span className="font-semibold text-ink">
                {pad(city.open)}:00 – {pad(city.close)}:00
              </span>
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function segments(start: number, end: number): [number, number][] {
  return start < end ? [[start, end]] : [[start, 24], [0, end]];
}

/** 24-hour UTC track of the four sessions with a live "now" marker. */
export function SessionTimeline() {
  const ms = useNow();
  const d = ms ? new Date(ms) : null;
  const nowPct = d ? ((d.getUTCHours() * 60 + d.getUTCMinutes()) / 1440) * 100 : null;
  const marketOpen = ms ? fxMarketOpen(ms) : true;

  return (
    <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_30px_60px_-36px_rgb(61_23_102/0.45)] sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-ink">Trading sessions (UTC)</h3>
          <p className="mt-1 text-sm text-muted">Approximate session windows in UTC. Actual hours shift with daylight saving time.</p>
        </div>
        <p className="rounded-full bg-brand-950 px-4 py-2 font-mono text-sm font-bold text-gold-400 tabular-nums">
          {d ? `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC` : "--:--:-- UTC"}
        </p>
      </div>

      <div className="relative mt-8 pl-24 sm:pl-28">
        <div aria-hidden className="relative mb-2 h-4 font-mono text-[11px] text-muted">
          {[0, 4, 8, 12, 16, 20, 24].map((h) => (
            <span key={h} className="absolute top-0 -translate-x-1/2" style={{ left: `${(h / 24) * 100}%` }}>
              {pad(h)}
            </span>
          ))}
        </div>
        <ul className="space-y-3">
          {utcSessions.map((s) => {
            const active = d !== null && marketOpen && inWindow(d.getUTCHours(), s.start, s.end);
            return (
              <li key={s.name} className="relative flex h-10 items-center">
                <span className="absolute -left-24 w-20 text-sm font-semibold text-ink sm:-left-28 sm:w-24">{s.name}</span>
                <span className="relative h-full w-full overflow-hidden rounded-xl bg-surface-muted">
                  {segments(s.start, s.end).map(([a, b]) => (
                    <span
                      key={a}
                      className={`absolute inset-y-1 rounded-lg transition-colors ${active ? "bg-[linear-gradient(90deg,#8547c2,#5f259e)]" : "bg-brand-300/50"}`}
                      style={{ left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%` }}
                    />
                  ))}
                </span>
                <span className="sr-only">
                  {pad(s.start)}:00 to {pad(s.end)}:00 UTC, {active ? "open now" : "closed now"}
                </span>
              </li>
            );
          })}
        </ul>
        {nowPct !== null && (
          <span aria-hidden className="pointer-events-none absolute top-6 right-0 bottom-0 left-24 sm:left-28">
            <span className="absolute inset-y-0 w-0.5 -translate-x-1/2 rounded-full bg-gold-400 shadow-[0_0_0_3px_rgb(253_206_42/0.25)]" style={{ left: `${nowPct}%` }}>
              <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-gold-400" />
            </span>
          </span>
        )}
      </div>
      {!marketOpen && <p className="mt-5 text-sm font-semibold text-rose-600">The forex market is closed for the weekend. It reopens with the Sydney session on Sunday at 22:00 UTC.</p>}
    </div>
  );
}

/** Hero aside: live UTC time with the sessions that are open right now. */
export function LiveSessionsPanel() {
  const ms = useNow();
  const d = ms ? new Date(ms) : null;
  const marketOpen = ms ? fxMarketOpen(ms) : true;
  const open = d ? utcSessions.filter((s) => marketOpen && inWindow(d.getUTCHours(), s.start, s.end)) : [];

  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-6 text-white shadow-[0_40px_80px_-40px_rgb(20_6_40/0.9)] ring-1 ring-white/10 sm:p-8">
      <span aria-hidden className="pointer-events-none absolute -top-24 -left-16 -z-10 size-64 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">Market clock</span>
        <StatusBadge open={marketOpen && d !== null} tone="dark" />
      </div>
      <p className="mt-6 font-mono text-5xl font-bold tabular-nums sm:text-6xl">
        {d ? `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}` : "--:--"}
        <span className="text-2xl text-white/50">{d ? `:${pad(d.getUTCSeconds())}` : ":--"}</span>
      </p>
      <p className="mt-1 text-sm text-white/60">Coordinated Universal Time (UTC)</p>
      <ul className="mt-7 grid grid-cols-2 gap-2">
        {utcSessions.map((s) => {
          const active = open.includes(s);
          return (
            <li key={s.name} className={`rounded-2xl px-4 py-3 ring-1 transition ${active ? "bg-white/10 ring-gold-400/50" : "ring-white/10"}`}>
              <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                {s.name}
                <span className={`size-2 rounded-full ${active ? "bg-emerald-400" : "bg-white/25"}`} />
              </span>
              <span className="mt-0.5 block font-mono text-[11px] text-white/55">
                {pad(s.start)}:00 – {pad(s.end)}:00
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-xs text-white/60" aria-live="polite">
        {d === null ? "\u00a0" : open.length > 1 ? `Overlap: ${open.map((s) => s.name).join(" + ")}` : open.length === 1 ? `${open[0].name} session active` : "No major session open"}
      </p>
    </div>
  );
}
