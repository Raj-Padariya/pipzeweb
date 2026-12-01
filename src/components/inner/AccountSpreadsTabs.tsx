"use client";

import { useState } from "react";
import { ForexLiveTable } from "@/components/inner/ForexLiveTable";
import type { QuoteCategory } from "@/components/market/MarketDataProvider";

type SpreadsTab = { label: string; category: QuoteCategory };

const accountTabs: SpreadsTab[] = [
  { label: "Forex", category: "currency" },
  { label: "Indices", category: "indices" },
  { label: "Gold & Silver", category: "metals" },
];

export function AccountSpreadsTabs({ tabs = accountTabs }: { tabs?: SpreadsTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Market" className="inline-flex max-w-full overflow-x-auto rounded-2xl border border-line bg-white p-1">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`min-h-10 shrink-0 rounded-xl px-4 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
              i === active ? "bg-brand-700 text-white" : "text-muted hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={tab.label} className="mt-5 animate-pass-in">
        <ForexLiveTable category={tab.category} title={tab.label} maxRows={10} />
      </div>
    </div>
  );
}
