"use client";

import { useSyncExternalStore } from "react";
import { lightCard } from "@/components/inner/FundingFeesArt";
import { calculatorTabs, readCalculatorTab, selectCalculatorTab, subscribeCalculatorTab, type CalculatorTabId } from "@/components/inner/calculator-tabs";

// Calculator hero: a launcher for the ten tools that opens the chosen one in the calculator below.
export function CalculatorShortcutsPanel() {
  const active = useSyncExternalStore(subscribeCalculatorTab, readCalculatorTab, () => "forex" as CalculatorTabId);

  return (
    <div className={`relative overflow-hidden p-6 sm:p-8 ${lightCard}`}>
      <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold-400/25 blur-3xl" />
      <p className="relative text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">10 tools · live prices</p>
      <p className="relative mt-1 font-display text-xl font-bold text-ink">What do you want to calculate?</p>
      <ul className="relative mt-5 grid grid-cols-2 gap-2">
        {calculatorTabs.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <li key={tab.id}>
              <button
                type="button"
                onClick={() => selectCalculatorTab(tab.id, true)}
                aria-pressed={selected}
                className={`flex min-h-11 w-full items-center gap-2.5 rounded-full border px-3 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  selected ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-surface-muted text-ink hover:border-brand-500/40 hover:bg-white"
                }`}
              >
                <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ${selected ? "bg-gold-400 text-brand-950" : "bg-white text-brand-700"}`}>{i + 1}</span>
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
