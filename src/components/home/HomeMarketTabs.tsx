"use client";

import Image from "next/image";
import { useState } from "react";
import { instruments, links } from "@/content/site";

// Local market page, button label and illustration for each instrument (keyed by `instruments[].title`).
const marketMeta: Record<string, { label: string; href: string; visual: string }> = {
  "Currency Exchange Trading": { label: "Trade Forex", href: "/forex-markets/currency-pairs", visual: "/images/instruments/forex.png" },
  "Global Indices": { label: "Trade Indices", href: "/forex-markets/indices", visual: "/images/instruments/indices.png" },
  Metals: { label: "Trade Metals", href: "/gold-trading-in-forex-XAUUSD", visual: "/images/instruments/metals.png" },
  Energies: { label: "Trade Energies", href: "/forex-markets/commodities", visual: "/images/instruments/energy.png" },
  "CFD Futures": { label: "Trade Futures", href: "/forex-trading/instruments", visual: "/images/instruments/shares.png" },
  Cryptocurrency: { label: "Trade Crypto", href: "/forex-trading/instruments", visual: "/images/instruments/crypto.png" },
};

export function HomeMarketTabs() {
  const [active, setActive] = useState(0);
  const item = instruments[active];
  const meta = marketMeta[item.title];

  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[22rem_1fr] lg:gap-6">
      <div role="tablist" aria-label="Markets" aria-orientation="vertical" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {instruments.map((market, i) => {
          const selected = i === active;
          return (
            <button
              key={market.title}
              type="button"
              role="tab"
              id={`market-tab-${i}`}
              aria-selected={selected}
              aria-controls="market-panel"
              onClick={() => setActive(i)}
              className={`group flex min-h-12 shrink-0 items-center gap-3 rounded-2xl border px-4 py-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 lg:min-h-[3.6rem] lg:px-4 ${
                selected
                  ? "border-brand-950 bg-brand-950 text-white shadow-[0_18px_40px_-22px_rgb(20_8_34/0.8)]"
                  : "border-line bg-white text-ink hover:border-brand-700/30 hover:bg-brand-700/[0.03]"
              }`}
            >
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${selected ? "bg-white" : "bg-surface-muted"}`}>
                <Image src={market.icon} alt="" width={24} height={24} className="size-6 object-contain" />
              </span>
              <span className="text-sm font-semibold whitespace-nowrap lg:flex-1 lg:text-base">{market.title}</span>
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className={`hidden size-4 shrink-0 transition lg:block ${selected ? "text-gold-400" : "text-muted group-hover:translate-x-0.5"}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          );
        })}
      </div>

      <article
        key={item.title}
        id="market-panel"
        role="tabpanel"
        aria-labelledby={`market-tab-${active}`}
        className="theme-dark relative isolate grid overflow-hidden rounded-[2rem] bg-brand-950 [animation:platform-shot-in_.45s_ease-out_both] md:grid-cols-[1.1fr_0.9fr]"
      >
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(36rem_24rem_at_100%_100%,rgb(95_37_158/0.6),transparent_70%),radial-gradient(20rem_16rem_at_0%_0%,rgb(253_206_42/0.08),transparent_70%)]" />

        <div className="flex flex-col p-6 sm:p-8">
          <h3 className="text-2xl leading-tight font-bold text-white sm:text-3xl">{item.title}</h3>
          <p className="mt-3 max-w-md flex-1 text-sm leading-relaxed text-white/70 sm:text-[0.95rem]">{item.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {meta && (
              <a
                href={meta.href}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gold-400 px-5 text-sm font-bold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                {meta.label}
                <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
            <a
              href={links.register}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              Open Live Account
            </a>
          </div>
        </div>

        {/* 3D stage: a glossy sphere, a tilted orbit ring and the illustration extruded with stacked shadows, swaying in perspective. */}
        {meta && (
          <div className="relative grid place-items-center px-6 pt-2 pb-10 [perspective:900px] md:p-8">
            <div className="relative aspect-square w-full max-w-[10rem] md:max-w-[14rem]">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_26%,rgb(255_255_255/0.2),rgb(133_71_194/0.28)_38%,rgb(20_8_34/0.3)_72%)] shadow-[inset_-14px_-18px_40px_rgb(0_0_0/0.5),inset_10px_12px_30px_rgb(255_255_255/0.06),0_30px_60px_-28px_rgb(133_71_194/0.9)] ring-1 ring-white/10"
              />
              <div aria-hidden className="absolute -inset-[10%] [transform:rotateX(72deg)]">
                <div className="relative size-full animate-[hero-orbit_9s_linear_infinite] rounded-full border-2 border-dashed border-gold-400/45 motion-reduce:animate-none">
                  <span className="absolute top-0 left-1/2 size-3 -translate-1/2 rounded-full bg-gold-400 shadow-[0_0_12px_3px_rgb(253_206_42/0.8)]" />
                </div>
              </div>
              <div aria-hidden className="absolute -bottom-7 left-1/2 h-4 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/70 blur-md" />

              <div className="absolute inset-[12%] animate-icon-sway [transform-style:preserve-3d] motion-reduce:animate-none">
                <Image
                  src={meta.visual}
                  alt=""
                  fill
                  sizes="224px"
                  className="object-contain [filter:brightness(1.7)_drop-shadow(0_1px_0_#7c3aed)_drop-shadow(0_2px_0_#6d28d9)_drop-shadow(0_3px_0_#5b21b6)_drop-shadow(0_4px_0_#4c1d95)_drop-shadow(0_18px_16px_rgb(0_0_0/0.55))]"
                />
                {/* Glint masked to the illustration's own shape. */}
                <div
                  aria-hidden
                  className="absolute inset-0 overflow-hidden [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                  style={{ maskImage: `url(${meta.visual})` }}
                >
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/50 to-transparent motion-reduce:hidden" />
                </div>
              </div>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
