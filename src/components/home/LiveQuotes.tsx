"use client";

import { useState } from "react";
import { links } from "@/content/site";
import { useMarketData, type QuoteCategory } from "@/components/market/MarketDataProvider";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tabs: { key: QuoteCategory; label: string }[] = [
  { key: "currency", label: "Currency" },
  { key: "metals", label: "Metals" },
  { key: "indices", label: "Global Indices" },
  { key: "shares", label: "Shares" },
];

function spreadTone(spread: number) {
  if (spread <= 5) return "bg-emerald-50 text-emerald-700";
  if (spread <= 15) return "bg-amber-50 text-amber-700";
  return "bg-rose-50 text-rose-700";
}

// Collapsed grid = two rows: 2 cards on phone (1 col), 4 on tablet (2 cols), 6 on desktop (3 cols).
function collapsedVisibility(index: number) {
  if (index < 2) return "flex";
  if (index < 4) return "hidden sm:flex";
  return "hidden xl:flex";
}

// The toggle only appears at widths where some cards are actually hidden.
function moreButtonVisibility(count: number) {
  if (count > 6) return "flex";
  if (count > 4) return "flex xl:hidden";
  if (count > 2) return "flex sm:hidden";
  return "hidden";
}

export function LiveQuotes() {
  const { quotes, status } = useMarketData();
  const [active, setActive] = useState<QuoteCategory>("currency");
  const [expanded, setExpanded] = useState(false);
  const rows = quotes.filter((q) => q.category === active);

  return (
    <Section id="live-quote" tone="light">
      <SectionHeading
        align="center"
        label="Live Rates"
        eyebrow="Empowering Traders Worldwide"
        title={
          <>
            Live Quotes With <span>Guaranteed Lowest Spread</span>.
          </>
        }
        text="Trade some of the most popular instruments with spread starting as low as 0.0 pips. We ensure transparent transactions, swift execution, and the reliable support you need to become a successful forex trader."
      />

      <Reveal delay={120} className="mt-12">
        <div className="grid gap-6 lg:grid-cols-[15rem_1fr] lg:gap-10">
          {/* Category rail */}
          <div className="flex flex-col gap-5">
            <div role="tablist" aria-label="Market category" aria-orientation="vertical" className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
              {tabs.map((tab) => {
                const selected = tab.key === active;
                const count = quotes.filter((q) => q.category === tab.key).length;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => {
                      setActive(tab.key);
                      setExpanded(false);
                    }}
                    className={`flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-xl px-4 text-left text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-brand-700 lg:border-l-4 lg:rounded-l-none ${
                      selected ? "bg-brand-700/8 text-brand-700 lg:border-brand-700" : "text-muted hover:bg-surface-muted hover:text-ink lg:border-transparent"
                    }`}
                  >
                    {tab.label}
                    {count > 0 && <span className="text-xs font-medium text-muted tabular-nums">{count}</span>}
                  </button>
                );
              })}
            </div>
            <p className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className={`size-2 rounded-full ${status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500"}`} />
              {status === "connected" ? "Live market data connected" : status === "connecting" ? "Connecting to live market data..." : "Disconnected from live data"}
            </p>
            <p className="hidden text-xs leading-relaxed text-muted lg:block">
              Prices are streamed live from the Pipze trading server and are indicative only.
            </p>
            <ButtonLink href={links.register} className="hidden rounded-full lg:inline-flex">
              Open Live Account
            </ButtonLink>
          </div>

          {/* Quote cards: two rows at every width until "View more", then the full list in a scroll box. */}
          <div>
          <div className={`no-scrollbar grid content-start gap-3 sm:grid-cols-2 xl:grid-cols-3 ${expanded ? "max-h-[34rem] overflow-y-auto pr-1" : ""}`}>
            {rows.length === 0
              ? Array.from({ length: 6 }, (_, i) => <div key={i} className={`h-36 animate-pulse rounded-2xl bg-surface-muted ${collapsedVisibility(i)}`} />)
              : (expanded ? rows : rows.slice(0, 6)).map((q, i) => {
                  const flash = q.direction === "up" ? "animate-flash-up" : q.direction === "down" ? "animate-flash-down" : "";
                  const bidTone = q.direction === "up" ? "text-up" : q.direction === "down" ? "text-down" : "text-ink";
                  return (
                    <article key={q.symbol} className={`group flex-col rounded-2xl border border-line bg-white p-4 transition hover:border-brand-700/40 hover:shadow-[0_14px_30px_-20px_rgb(95_37_158/0.5)] ${expanded ? "flex" : collapsedVisibility(i)}`}>
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-950 text-[10px] font-bold text-gold-400">{q.symbol.slice(0, 3)}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-bold text-ink">{q.name}</span>
                          <span className="block truncate text-xs text-muted">{q.symbol}</span>
                        </span>
                        <span className={`inline-flex min-w-10 justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${spreadTone(q.spread)}`} title="Spread (points)">
                          {q.spread}
                        </span>
                      </div>
                      <div key={q.tick} className={`mt-4 grid grid-cols-2 gap-2 rounded-xl p-1 ${flash}`}>
                        <span className="rounded-lg bg-surface-muted px-3 py-2">
                          <span className="block text-[11px] text-muted">Bid</span>
                          <span className={`block font-mono text-sm font-semibold tabular-nums ${bidTone}`}>{q.bid.toFixed(q.digits)}</span>
                        </span>
                        <span className="rounded-lg bg-surface-muted px-3 py-2">
                          <span className="block text-[11px] text-muted">Ask</span>
                          <span className="block font-mono text-sm font-semibold tabular-nums text-ink">{q.ask.toFixed(q.digits)}</span>
                        </span>
                      </div>
                      <a
                        href={links.login}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full border border-line text-xs font-bold text-brand-700 transition group-hover:border-brand-700 group-hover:bg-brand-700 group-hover:text-white focus-visible:outline-2 focus-visible:outline-brand-700"
                      >
                        TRADE
                      </a>
                    </article>
                  );
                })}
          </div>
          <div className={`mt-6 justify-center ${moreButtonVisibility(rows.length)}`}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((open) => !open)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-700/30 bg-white px-6 text-sm font-bold text-brand-700 transition hover:border-brand-700 hover:bg-brand-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              {expanded ? "Show less" : `View more (${rows.length})`}
              <svg aria-hidden viewBox="0 0 16 16" className={`size-3.5 transition ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 flex justify-center lg:hidden">
        <ButtonLink href={links.register} variant="primary">
          Open Live Account
        </ButtonLink>
      </div>
    </Section>
  );
}
