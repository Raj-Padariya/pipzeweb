"use client";

import { useState } from "react";
import { links } from "@/content/site";
import { prizeCategories, prizes, type PrizeCategory } from "@/content/promotions";
import { PrizeVisual } from "./PromoArt";

// Filterable Trade & Win prize grid.
export function PrizeCatalog() {
  const [active, setActive] = useState<PrizeCategory | "all">("all");
  const shown = active === "all" ? prizes : prizes.filter((p) => p.category === active);

  return (
    <div className="mt-10">
      <div role="group" aria-label="Filter prizes" className="flex flex-wrap gap-2">
        {prizeCategories.map((c) => {
          const count = c.id === "all" ? prizes.length : prizes.filter((p) => p.category === c.id).length;
          const on = c.id === active;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                on ? "bg-brand-950 text-white shadow-[0_12px_24px_-12px_rgb(42_18_96/0.8)]" : "bg-white text-ink ring-1 ring-brand-300/50 hover:ring-brand-500"
              }`}
            >
              {c.label}
              <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${on ? "bg-gold-400 text-brand-950" : "bg-brand-700/10 text-brand-700"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => (
          <li
            key={p.name}
            className="group flex flex-col rounded-[1.75rem] bg-white p-3 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] transition duration-300 hover:-translate-y-1 hover:ring-brand-400/70"
          >
            <div className="relative">
              <PrizeVisual prize={p} />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-brand-800 uppercase">{p.tag}</span>
              {p.flag && <span className="absolute top-3 right-3 rounded-full bg-gold-400 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-brand-950 uppercase">{p.flag}</span>}
            </div>
            <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
              <h3 className="font-display text-base leading-snug font-bold text-ink">{p.name}</h3>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-surface-muted px-3 py-2">
                  <dt className="text-muted">Retail value</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{p.value}</dd>
                </div>
                <div className="rounded-xl bg-brand-950 px-3 py-2 text-white">
                  <dt className="text-white/60">Target</dt>
                  <dd className="mt-0.5 font-semibold text-gold-400 tabular-nums">{p.lots.toLocaleString("en-US")} lots</dd>
                </div>
              </dl>
              {p.meta && <p className="mt-2 text-xs font-medium text-muted uppercase">{p.meta}</p>}
              <a
                href={p.href ?? links.register}
                target={p.href ? undefined : "_blank"}
                rel={p.href ? undefined : "noopener noreferrer"}
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700 hover:text-brand-900"
              >
                {p.href ? "View Gold Mission terms" : "Start Trading"}
                <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
