"use client";

import { useState } from "react";
import type { PlatformCompareRow } from "@/content/platform-mt5-broker";

type Version = "mt4" | "mt5";

const versions: { id: Version; label: string }[] = [
  { id: "mt4", label: "MetaTrader 4" },
  { id: "mt5", label: "MetaTrader 5" },
];

export function Mt4Mt5TogglePanel({ rows }: { rows: PlatformCompareRow[] }) {
  const [version, setVersion] = useState<Version>("mt5");
  const isMt5 = version === "mt5";

  return (
    <div className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-brand-700/8 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-lg font-bold text-ink">Quick compare</p>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold transition ${isMt5 ? "bg-gold-400/25 text-ink" : "bg-surface-muted text-muted"}`}>
          {isMt5 ? "Available on Pipze" : "Legacy platform"}
        </span>
      </div>

      <div role="radiogroup" aria-label="Platform version" className="mt-5 grid grid-cols-2 gap-1 rounded-2xl bg-surface-muted p-1">
        {versions.map((v) => {
          const selected = v.id === version;
          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setVersion(v.id)}
              className={`min-h-10 rounded-xl text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? (v.id === "mt5" ? "bg-brand-700 text-white shadow-sm" : "bg-white text-ink shadow-sm") : "text-muted hover:text-ink"
              }`}
            >
              {v.label}
            </button>
          );
        })}
      </div>

      <dl className="mt-5 divide-y divide-line">
        {rows.map((row) => {
          const value = isMt5 ? row.mt5 : row.mt4;
          return (
            <div key={row.feature} className="flex items-center justify-between gap-4 py-2.5">
              <dt className="text-sm text-muted">{row.feature}</dt>
              <dd
                key={value}
                className={`text-right text-sm font-semibold motion-safe:animate-[platform-shot-in_0.35s_ease-out] ${isMt5 ? "text-brand-700" : "text-ink"}`}
              >
                {value}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
