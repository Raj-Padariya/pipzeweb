"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Glyph, type GlyphName } from "@/components/art/Art";
import { Tile } from "@/components/inner/FundingFeesArt";

export type OfferTab = { label: string; glyph: GlyphName; items: { title: string; text: string; href: string; glyph?: GlyphName }[] };

// "Trade Better With Pipze" tab strip: Products, Trading Platforms, Accounts, Analysis.
export function OfferTabs({ tabs }: { tabs: OfferTab[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  const tab = tabs[active];
  return (
    <div>
      <div role="tablist" aria-label="What Pipze offers" onKeyDown={onKeyDown} className="flex flex-wrap gap-2 rounded-full bg-white/5 p-1.5 ring-1 ring-line sm:inline-flex">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            id={`${id}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-muted transition hover:text-ink aria-selected:bg-gold-400 aria-selected:text-brand-950"
          >
            <Glyph name={t.glyph} className="size-4" />
            {t.label}
          </button>
        ))}
      </div>

      <ul id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tab.items.map((item, i) => (
          <li key={`${tab.label}-${item.title}`} style={{ animationDelay: `${i * 60}ms` }} className="animate-pass-in">
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="band-card group relative flex h-full flex-col p-6"
            >
              <Tile glyph={item.glyph ?? tab.glyph} />
              <span className="mt-5 font-display text-lg font-bold text-ink">{item.title}</span>
              <span className="mt-2 text-sm leading-relaxed text-muted">{item.text}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-gold-400">
                Learn more
                <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
