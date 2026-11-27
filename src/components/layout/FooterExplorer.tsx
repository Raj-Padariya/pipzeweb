"use client";

import { useState } from "react";
import { footerColumns } from "@/content/site";

const ARROW_UP_RIGHT = "M7 17 17 7 M8 7h9v9";

function Arrow({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={ARROW_UP_RIGHT} />
    </svg>
  );
}

// Desktop footer sitemap: pick a section on the left, its links open on the right.
// Every panel stays in the DOM (only hidden), so all footer links remain crawlable.
export function FooterExplorer() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid grid-cols-[13.5rem_minmax(0,1fr)] gap-2 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-2">
      <ul className="space-y-0.5 py-2">
        {footerColumns.map((col, i) => {
          const isActive = i === active;
          return (
            <li key={col.title}>
              <button
                type="button"
                aria-controls={`footer-panel-${i}`}
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-gold-400 ${
                  isActive ? "bg-white/10 font-semibold text-gold-400" : "text-ink/70 hover:text-ink"
                }`}
              >
                {col.title}
                <span className={`text-xs tabular-nums ${isActive ? "text-gold-500" : "text-muted/60"}`}>{String(col.links.length).padStart(2, "0")}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative overflow-hidden rounded-[1.4rem] bg-white/[0.05] p-8">
        {/* Large faint index number of the open section. */}
        <span aria-hidden className="pointer-events-none absolute -top-6 right-6 font-display text-[9rem] leading-none font-bold text-white/[0.04] select-none">
          {String(active + 1).padStart(2, "0")}
        </span>

        {footerColumns.map((col, i) => (
          <div key={col.title} id={`footer-panel-${i}`} className={i === active ? "relative animate-pass-in" : "hidden"}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] text-gold-500 uppercase">Explore</p>
                <p className="mt-1.5 font-display text-2xl font-bold text-ink">{col.title}.</p>
              </div>
              {col.href && (
                <a href={col.href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400">
                  View section
                  <Arrow className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-x-6 xl:grid-cols-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group flex items-center justify-between gap-3 border-b border-dashed border-line py-3 text-sm text-muted transition-colors hover:border-gold-400/40 hover:text-gold-400"
                  >
                    {l.label}
                    <Arrow className="size-3.5 shrink-0 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
