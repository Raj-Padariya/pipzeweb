"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { instruments, links } from "@/content/site";
import { MarketArt, MarketIcon, type MarketKey } from "./MarketArt";

type MarketMeta = { key: MarketKey; label: string; href: string; tags: string[] };

// Local market page, button label, artwork and the instruments named in its copy (keyed by `instruments[].title`).
const marketMeta: Record<string, MarketMeta> = {
  "Currency Exchange Trading": {
    key: "forex",
    label: "Trade Forex",
    href: "/forex-markets/currency-pairs",
    tags: ["120+ Pairs", "Majors", "Minors", "Exotics"],
  },
  "Global Indices": { key: "indices", label: "Trade Indices", href: "/forex-markets/indices", tags: ["US30", "NASDAQ100", "GER40"] },
  Metals: { key: "metals", label: "Trade Metals", href: "/gold-trading-in-forex-XAUUSD", tags: ["XAUUSD", "XAGUSD", "From 0.01 Lot"] },
  Energies: { key: "energies", label: "Trade Energies", href: "/forex-markets/commodities", tags: ["WTI Crude", "Brent Crude", "Natural Gas"] },
  "CFD Futures": { key: "futures", label: "Trade Futures", href: "/forex-trading/instruments", tags: ["Indices", "Commodities", "Flexible Leverage"] },
  Cryptocurrency: { key: "crypto", label: "Trade Crypto", href: "/forex-trading/instruments", tags: ["Bitcoin", "Ethereum", "24/7"] },
};

function ArrowIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeMarketTabs() {
  const [active, setActive] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);
  const item = instruments[active];
  const meta = marketMeta[item.title];
  const count = instruments.length;

  // On small screens the tabs are a horizontal scroller; keep the active one visible without scrolling the page vertically.
  useEffect(() => {
    const list = tabListRef.current;
    const tab = document.getElementById(`market-tab-${active}`);
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    // The tablist is `relative`, so it is the tab's offsetParent.
    list.scrollTo({ left: tab.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const showNext = () => setActive((current) => (current + 1) % count);

  const handleTabKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + count) % count;
    setActive(next);
    document.getElementById(`market-tab-${next}`)?.focus();
  };

  return (
    // Hovering or focusing anywhere in the block pauses the auto-rotation (the progress bar's animation drives it).
    <div className="group/markets mt-12 flex flex-col lg:block">
      <article
        id="market-panel"
        role="tabpanel"
        aria-labelledby={`market-tab-${active}`}
        className="theme-dark relative isolate overflow-hidden rounded-[2rem] bg-brand-950 lg:pb-16"
      >
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_80%_at_75%_45%,black,transparent)] bg-[size:44px_44px]" />
          <div className="absolute inset-0 bg-[radial-gradient(34rem_26rem_at_78%_45%,rgb(133_71_194/0.5),transparent_70%),radial-gradient(22rem_16rem_at_0%_0%,rgb(253_206_42/0.1),transparent_70%),radial-gradient(30rem_14rem_at_30%_110%,rgb(95_37_158/0.45),transparent_70%)]" />
        </div>

        <div key={item.title} className="grid gap-6 p-6 [animation:platform-shot-in_.45s_ease-out_both] sm:p-10 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-14 lg:pt-14 lg:pb-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pr-3 pl-1 text-xs font-semibold tracking-wide text-white/80 uppercase">
              <span className="grid size-6 place-items-center rounded-full bg-gold-400 text-brand-950">
                {meta && <MarketIcon market={meta.key} className="size-3.5" />}
              </span>
              True STP Market
            </span>
            <h3 className="mt-5 max-w-xl text-3xl leading-[1.1] font-bold text-white sm:text-4xl lg:text-5xl">{item.title}</h3>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/75 sm:text-base">{item.text}</p>

            {meta && (
              <ul aria-label="Popular to trade" className="mt-6 flex flex-wrap gap-2">
                {meta.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-semibold text-white">
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              {meta && (
                <a
                  href={meta.href}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-gold-400 px-6 text-sm font-bold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                >
                  {meta.label}
                  <ArrowIcon className="size-3.5" />
                </a>
              )}
              <a
                href={links.register}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                Open Live Account
              </a>
            </div>
          </div>

          {meta && (
            <div className="relative mx-auto w-full max-w-sm md:max-w-md">
              {/* No CSS drop-shadow here: a filter on a floating SVG gets rasterised to a bitmap and renders soft. The art draws its own shadow. */}
              <MarketArt market={meta.key} className="h-auto w-full animate-card-float motion-reduce:animate-none" />
            </div>
          )}
        </div>
      </article>

      <div
        ref={tabListRef}
        role="tablist"
        aria-label="Markets"
        onKeyDown={handleTabKeys}
        className="no-scrollbar relative z-10 order-first -mx-4 mb-4 flex gap-3 overflow-x-auto px-4 pt-1 pb-3 lg:mx-6 lg:-mt-12 lg:mb-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:pt-0 lg:pb-0"
      >
        {instruments.map((market, i) => {
          const selected = i === active;
          const key = marketMeta[market.title]?.key;
          return (
            <button
              key={market.title}
              type="button"
              role="tab"
              id={`market-tab-${i}`}
              aria-selected={selected}
              aria-controls="market-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group relative flex min-w-[10.5rem] shrink-0 flex-col items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 lg:min-w-0 ${
                selected
                  ? "border-brand-700 bg-brand-700 text-white shadow-[0_20px_40px_-18px_rgb(95_37_158/0.8)] lg:-translate-y-1"
                  : "border-line bg-white text-ink shadow-[0_14px_34px_-24px_rgb(20_8_34/0.5)] hover:-translate-y-1 hover:border-brand-700/30"
              }`}
            >
              <span className="flex w-full items-center justify-between">
                <span
                  className={`grid size-10 place-items-center rounded-xl transition ${
                    selected ? "bg-gold-400 text-brand-950" : "bg-brand-700/10 text-brand-700 group-hover:bg-brand-700 group-hover:text-white"
                  }`}
                >
                  {key && <MarketIcon market={key} className="size-5" />}
                </span>
                <ArrowIcon
                  className={`size-4 transition ${selected ? "text-gold-400" : "text-muted group-hover:translate-x-0.5 group-hover:text-brand-700"}`}
                />
              </span>
              <span className="text-sm leading-snug font-semibold">{market.title}</span>

              {selected && (
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                  <span
                    onAnimationEnd={showNext}
                    className="block h-full origin-left animate-market-progress bg-gold-400 group-hover/markets:[animation-play-state:paused] group-focus-within/markets:[animation-play-state:paused] motion-reduce:hidden"
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
