"use client";

import { useState } from "react";
import { calendarEvents, calendarPage, type CalendarEvent, type Impact } from "@/content/analysis-tools";

const IMPACT_STYLE: Record<Impact, { dot: string; chip: string; bars: number }> = {
  high: { dot: "bg-rose-500", chip: "bg-rose-50 text-rose-700 ring-rose-200", bars: 3 },
  medium: { dot: "bg-amber-500", chip: "bg-amber-50 text-amber-700 ring-amber-200", bars: 2 },
  low: { dot: "bg-slate-400", chip: "bg-slate-50 text-slate-600 ring-slate-200", bars: 1 },
};

const FILTERS: { id: Impact | "all"; label: string }[] = [
  { id: "all", label: "All events" },
  { id: "high", label: "High" },
  { id: "medium", label: "Medium" },
  { id: "low", label: "Low" },
];

const currencies = ["All", ...new Set(calendarEvents.map((e) => e.currency))];

function ImpactMeter({ impact }: { impact: Impact }) {
  const style = IMPACT_STYLE[impact];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase ring-1 ${style.chip}`}>
      <span aria-hidden className="flex items-end gap-0.5">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`w-1 rounded-sm ${n <= style.bars ? style.dot : "bg-black/10"}`} style={{ height: 4 + n * 3 }} />
        ))}
      </span>
      {impact}
    </span>
  );
}

// Green when the release beat the forecast, red when it missed (purely numeric comparison).
function actualTone(e: CalendarEvent) {
  const a = parseFloat(e.actual ?? "");
  const f = parseFloat(e.forecast ?? "");
  if (!Number.isFinite(a) || !Number.isFinite(f) || a === f) return "text-ink";
  return a > f ? "text-emerald-600" : "text-rose-600";
}

export function EconomicCalendar() {
  const [impact, setImpact] = useState<Impact | "all">("all");
  const [currency, setCurrency] = useState("All");
  const events = calendarEvents.filter((e) => (impact === "all" || e.impact === impact) && (currency === "All" || e.currency === currency));
  const days = [...new Set(events.map((e) => e.date))];

  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_30px_60px_-36px_rgb(61_23_102/0.45)]">
      <div className="flex flex-col gap-4 border-b border-line bg-surface-muted p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by impact" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={impact === f.id}
              onClick={() => setImpact(f.id)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                impact === f.id ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white text-ink hover:border-brand-500/40"
              }`}
            >
              {f.id !== "all" && <span aria-hidden className={`size-2 rounded-full ${IMPACT_STYLE[f.id].dot}`} />}
              {f.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-xs font-semibold text-muted">
          Currency
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="min-h-10 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink focus:border-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700/30"
          >
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <caption className="sr-only">Economic calendar events</caption>
          <thead className="text-[11px] tracking-wider text-muted uppercase">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Time (GMT)</th>
              <th scope="col" className="px-3 py-3 font-semibold">Currency</th>
              <th scope="col" className="px-3 py-3 font-semibold">Impact</th>
              <th scope="col" className="px-3 py-3 font-semibold">Event</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Actual</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Forecast</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">Previous</th>
            </tr>
          </thead>
          {days.map((day) => (
            <tbody key={day}>
              <tr>
                <th scope="colgroup" colSpan={7} className="border-y border-line bg-brand-700/[0.06] px-5 py-2.5 text-xs font-bold tracking-wider text-brand-700 uppercase">
                  {day}
                </th>
              </tr>
              {events
                .filter((e) => e.date === day)
                .map((e) => (
                  <tr key={`${e.date}-${e.time}-${e.currency}-${e.event}`} className="border-t border-line/70 transition-colors first:border-t-0 hover:bg-surface-muted">
                    <td className="px-5 py-3.5 font-mono text-ink tabular-nums">{e.time}</td>
                    <td className="px-3 py-3.5">
                      <span className="rounded-md bg-brand-950 px-2 py-1 font-mono text-[11px] font-bold text-gold-400">{e.currency}</span>
                    </td>
                    <td className="px-3 py-3.5">
                      <ImpactMeter impact={e.impact} />
                    </td>
                    <th scope="row" className="px-3 py-3.5 font-semibold text-ink">{e.event}</th>
                    <td className={`px-3 py-3.5 text-right font-bold tabular-nums ${actualTone(e)}`}>{e.actual ?? <span className="font-normal text-muted">—</span>}</td>
                    <td className="px-3 py-3.5 text-right tabular-nums text-muted">{e.forecast ?? "—"}</td>
                    <td className="px-5 py-3.5 text-right tabular-nums text-muted">{e.previous ?? "—"}</td>
                  </tr>
                ))}
            </tbody>
          ))}
        </table>
        {events.length === 0 && <p className="px-5 py-10 text-center text-sm text-muted">No events match these filters.</p>}
      </div>

      <p className="border-t border-line px-5 py-3 text-[11px] font-semibold tracking-wide text-muted">
        {events.length} of {calendarEvents.length} events · {calendarPage.note}
      </p>
    </div>
  );
}
