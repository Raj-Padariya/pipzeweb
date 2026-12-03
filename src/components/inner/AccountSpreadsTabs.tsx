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
      <div role="tablist" aria-label="Market" className="inline-flex max-w-full overflow-x-auto rounded-full bg-white p-1.5 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`min-h-10 shrink-0 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
              i === active ? "bg-brand-700 text-white shadow-[0_12px_24px_-12px_rgb(95_37_158/0.6)]" : "text-muted hover:text-ink"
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
