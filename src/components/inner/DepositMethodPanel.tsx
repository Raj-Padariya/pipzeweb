"use client";

import { useState } from "react";
import { Glyph } from "@/components/art/Art";
import { MethodMark, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { fundingMethods, type FundingMethod } from "@/content/funding-overview";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "instant", label: "Instant" },
  { id: "crypto", label: "Crypto" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const matches = (m: FundingMethod, filter: FilterId) =>
  filter === "all" || (filter === "instant" ? m.execution === "Instant" : m.kind === "crypto");

// Deposit overview hero: pick a funding method and see its live minimum, fee and arrival time.
export function DepositMethodPanel() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selectedName, setSelectedName] = useState(fundingMethods[0].name);
  const visible = fundingMethods.filter((m) => matches(m, filter));
  const selected = visible.find((m) => m.name === selectedName) ?? visible[0];
  const instant = selected.execution === "Instant";

  return (
    <div className={`relative overflow-hidden p-6 sm:p-8 ${lightCard}`}>
      <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold-400/25 blur-3xl" />
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Funding methods</p>
          <p className="mt-1 font-display text-xl font-bold text-ink">Choose how you deposit</p>
        </div>
        <div role="group" aria-label="Filter methods" className="flex rounded-full bg-surface-muted p-1 ring-1 ring-brand-300/40">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-9 rounded-full px-3 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
                filter === f.id ? "bg-brand-700 text-white" : "text-muted hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="relative mt-5 grid grid-cols-3 gap-2">
        {visible.map((m) => {
          const isSelected = m.name === selected.name;
          return (
            <li key={m.name}>
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={m.name}
                onClick={() => setSelectedName(m.name)}
                className={`flex h-14 w-full items-center gap-2 rounded-2xl border bg-white px-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  isSelected ? "border-brand-700 ring-2 ring-brand-700/20" : "border-line hover:border-brand-500/40"
                }`}
              >
                <MethodMark brand={m.brand} className="size-8 rounded-lg" />
                <span className="min-w-0 text-[11px] leading-tight font-semibold text-ink">{m.name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div key={selected.name} className={`animate-pass-in relative mt-5 rounded-[1.25rem] p-5 text-white ${purpleFill}`} aria-live="polite">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-lg font-bold">{selected.name}</p>
          <p className="text-xs text-white/70">Commission: <span className="font-semibold text-gold-400">{selected.commission}</span></p>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-xs text-white/70">Minimum Amount</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">{selected.minimum}</dd>
          </div>
          <div>
            <dt className="text-xs text-white/70">Execution Time</dt>
            <dd className="mt-0.5 flex items-center gap-1.5 font-semibold">
              <Glyph name="bolt" className="size-3.5 text-gold-400" />
              {selected.execution}
            </dd>
          </div>
        </dl>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden>
          <div className={`h-full rounded-full bg-gold-400 transition-[width] duration-700 ${instant ? "w-full" : "w-2/5"}`} />
        </div>
        {selected.requiresVerification && <p className="mt-3 text-xs font-semibold text-gold-400">Get Verified First</p>}
      </div>
    </div>
  );
}
