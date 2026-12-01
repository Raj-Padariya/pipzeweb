"use client";

import { useSyncExternalStore } from "react";
import { calculatorTabs, readCalculatorTab, selectCalculatorTab, subscribeCalculatorTab, type CalculatorTabId } from "@/components/inner/calculator-tabs";

// Calculator hero: a launcher for the ten tools that opens the chosen one in the calculator below.
export function CalculatorShortcutsPanel() {
  const active = useSyncExternalStore(subscribeCalculatorTab, readCalculatorTab, () => "forex" as CalculatorTabId);

  return (
    <div className="glass relative overflow-hidden rounded-[28px] p-6 sm:p-8">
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
                className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl border px-3 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  selected ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white/80 text-ink hover:border-brand-500/40 hover:bg-white"
                }`}
              >
                <span className={`font-mono text-[11px] ${selected ? "text-gold-400" : "text-brand-700"}`}>{String(i + 1).padStart(2, "0")}</span>
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
