"use client";

import { useMemo, useState } from "react";
import { CopyIcon } from "@/components/platform/CopyIcon";
import { formatCopiers, type MasterTrader } from "@/content/platform-copy-trading";

type SortKey = "return" | "winrate" | "followers" | "risk-low";

const sortOptions: { id: SortKey; label: string }[] = [
  { id: "return", label: "Best Return" },
  { id: "winrate", label: "Highest Win Rate" },
  { id: "followers", label: "Most Copiers" },
  { id: "risk-low", label: "Lowest Risk" },
];

const sorters: Record<SortKey, (a: MasterTrader, b: MasterTrader) => number> = {
  return: (a, b) => b.returnVal - a.returnVal,
  winrate: (a, b) => b.winVal - a.winVal,
  followers: (a, b) => b.followersVal - a.followersVal,
  "risk-low": (a, b) => a.risk - b.risk,
};

function Star() {
  return (
    <svg viewBox="0 0 16 16" className="size-3 fill-gold-400" aria-hidden>
      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
    </svg>
  );
}

export function TradersLeaderboard({ traders, registerHref }: { traders: MasterTrader[]; registerHref: string }) {
  const [sortKey, setSortKey] = useState<SortKey>("return");
  const sorted = useMemo(() => [...traders].sort(sorters[sortKey]), [traders, sortKey]);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-center gap-2" role="radiogroup" aria-label="Sort by">
        <span className="mr-1 text-sm font-semibold text-muted">Sort by:</span>
        {sortOptions.map((option) => {
          const selected = option.id === sortKey;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setSortKey(option.id)}
              className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white text-ink hover:border-brand-700/40"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((t, i) => (
          <article
            key={t.name}
            className="relative flex flex-col rounded-[26px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-700/30 hover:shadow-xl hover:shadow-brand-700/8"
          >
            <span className={`absolute top-5 right-5 rounded-full px-2.5 py-0.5 text-xs font-bold ${i === 0 ? "bg-gold-400 text-ink" : "bg-surface-muted text-muted"}`}>#{i + 1}</span>
            <div className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white" style={{ background: t.color }}>
                {t.avatar}
              </span>
              <div className="min-w-0">
                <h3 className="flex items-center gap-1.5 font-display text-base font-bold text-ink">
                  {t.name}
                  <CopyIcon name="checkCircle" className="size-3.5 text-brand-700" />
                  <span className="sr-only">Verified</span>
                </h3>
                <p className="text-xs text-muted">{t.country}</p>
                <p className="mt-1 flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, n) => (
                    <Star key={n} />
                  ))}
                  <span className="ml-1 text-xs font-semibold text-ink">{t.rating}</span>
                </p>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-surface-muted p-3 text-center">
              <div>
                <dt className="text-[11px] font-medium text-muted">12M Return</dt>
                <dd className="mt-0.5 font-display text-base font-bold text-emerald-700">+{t.returnVal}%</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-muted">Win Rate</dt>
                <dd className="mt-0.5 font-display text-base font-bold text-ink">{t.winVal}%</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-muted">Copiers</dt>
                <dd className="mt-0.5 font-display text-base font-bold text-ink">{formatCopiers(t.followersVal)}</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center gap-3 text-xs">
              <span className="font-medium text-muted">Risk Level</span>
              <span className="flex gap-1" aria-label={`Risk ${t.risk} of 5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={`h-1.5 w-5 rounded-full ${n <= t.risk ? "bg-brand-700" : "bg-line"}`} />
                ))}
              </span>
              <span className="font-semibold text-ink">{t.riskText}</span>
            </div>

            <a
              href={registerHref}
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gold-400 text-sm font-semibold text-ink transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              Copy Trader
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
