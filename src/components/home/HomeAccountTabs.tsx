"use client";

import { useId, useState } from "react";
import { accounts, links } from "@/content/site";
import { Ribbons } from "./Platforms";
import { RollingAmount } from "./RollingAmount";

// Local account pages; Pro has no page of its own, so it points at the accounts overview.
const accountPages: Record<string, string> = {
  Standard: "/forex-trading-accounts/standard",
  Pro: "/forex-trading-accounts/overview",
  ECN: "/forex-trading-accounts/ecn",
  CENT: "/forex-trading-accounts/cent",
  "Swap-Free": "/forex-trading-accounts/swap-free",
  "Zero Spread": "/forex-trading-accounts/zero-spread",
};

const HEADLINE_SPECS = ["Spread", "Commission", "Maximum Leverage"];

const specValue = (specs: readonly (readonly [string, string])[], label: string) => specs.find(([l]) => l === label)?.[1];

const defaultIndex = Math.max(
  0,
  accounts.findIndex((a) => a.recommended),
);

// Rotating light that runs around the panel border: purple/gold for normal accounts, all gold for the recommended one.
const BORDER_SWEEP = {
  normal:
    "bg-[conic-gradient(from_0deg,transparent_0deg,rgb(133_71_194/0.95)_50deg,transparent_110deg,transparent_180deg,rgb(253_206_42/0.75)_230deg,transparent_290deg)]",
  recommended:
    "bg-[conic-gradient(from_0deg,transparent_0deg,rgb(253_206_42/1)_60deg,transparent_130deg,transparent_180deg,rgb(254_228_138/0.85)_240deg,transparent_310deg)]",
};

const CORNER_GLOW = {
  normal: "bg-[radial-gradient(30rem_20rem_at_0%_0%,rgb(95_37_158/0.7),transparent_70%),radial-gradient(26rem_20rem_at_100%_100%,rgb(95_37_158/0.35),transparent_70%)]",
  recommended:
    "bg-[radial-gradient(30rem_20rem_at_0%_0%,rgb(95_37_158/0.7),transparent_70%),radial-gradient(26rem_20rem_at_100%_100%,rgb(95_37_158/0.45),transparent_70%)]",
};

function CrownIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" />
    </svg>
  );
}

export function HomeAccountTabs() {
  // Pro (the recommended account) is selected on load and stays put until the visitor picks another.
  const [active, setActive] = useState(defaultIndex);
  const strokeId = `account-stroke-${useId().replace(/:/g, "")}`;
  const account = accounts[active];
  const recommended = account.recommended === true;
  const tone = recommended ? "recommended" : "normal";
  const headline = HEADLINE_SPECS.map((label) => [label, specValue(account.specs, label)] as const);
  const detailSpecs = account.specs.filter(([label]) => label !== "Minimum Deposits" && !HEADLINE_SPECS.includes(label));

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Account types" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {accounts.map((a, i) => {
          const selected = i === active;
          return (
            <button
              key={a.name}
              type="button"
              role="tab"
              id={`account-tab-${i}`}
              aria-selected={selected}
              aria-controls="account-panel"
              onClick={() => setActive(i)}
              className={`group relative flex min-h-[5.5rem] flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected
                  ? a.recommended
                    ? "-translate-y-1 border-gold-400 bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-[0_22px_44px_-16px_rgb(253_206_42/0.8)] ring-4 ring-gold-400/30 hover:-translate-y-1"
                    : "-translate-y-1 border-brand-700 bg-brand-700 text-white shadow-[0_22px_40px_-18px_rgb(95_37_158/0.95)] ring-4 ring-brand-700/20 hover:-translate-y-1"
                  : a.recommended
                    ? "border-gold-400 bg-[#fffaeb] text-ink shadow-[0_0_0_3px_rgb(253_206_42/0.25),0_14px_30px_-18px_rgb(253_206_42/0.8)] hover:shadow-[0_0_0_4px_rgb(253_206_42/0.4)]"
                    : "border-line bg-white text-ink hover:border-brand-700/40 hover:shadow-[0_14px_30px_-22px_rgb(95_37_158/0.6)]"
              }`}
            >
              {/* Light sweep: always on the selected tab, on hover for the rest. */}
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent to-transparent ${
                  selected ? "via-white/25 animate-reel-glint" : "via-brand-700/10 opacity-0 transition-opacity group-hover:animate-reel-glint group-hover:opacity-100"
                }`}
              />
              <span className="relative flex items-center justify-between gap-2">
                <span className="font-display text-lg font-bold">{a.name}</span>
                {a.recommended && (
                  <span className="relative flex items-center gap-1 overflow-hidden rounded-full bg-gold-400 px-2 py-0.5 text-[11px] font-bold text-brand-950 shadow-[0_0_14px_rgb(253_206_42/0.7)]">
                    <span aria-hidden className="absolute inset-y-0 left-0 w-1/2 animate-reel-glint bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                    <CrownIcon className="relative size-3" />
                    <span className="relative">Recommended</span>
                  </span>
                )}
              </span>
              <span className={`relative text-xs ${selected ? "text-white/80" : "text-muted"}`}>
                From {specValue(a.specs, "Minimum Deposits")} · Spread {specValue(a.specs, "Spread")?.replace(/^From /, "")}
              </span>
              {selected && <span aria-hidden className={`absolute inset-x-0 bottom-0 h-1 ${a.recommended ? "bg-gold-400" : "bg-gold-300"}`} />}
            </button>
          );
        })}
      </div>

      {/* Thin frame: the rotating conic light shows through as an animated border. */}
      <div
        key={account.name}
        className={`relative mt-4 overflow-hidden rounded-[2rem] [animation:platform-shot-in_.45s_ease-out_both] ${
          recommended ? "p-[2px] shadow-[0_40px_90px_-45px_rgb(95_37_158/0.8)]" : "p-px shadow-[0_40px_90px_-45px_rgb(95_37_158/0.8)]"
        }`}
      >
        <div aria-hidden className={`absolute inset-0 ${recommended ? "bg-gold-400/60" : "bg-white/10"}`} />
        <div
          aria-hidden
          className={`absolute top-1/2 left-1/2 -mt-[60rem] -ml-[60rem] size-[120rem] animate-[hero-orbit_7s_linear_infinite] motion-reduce:animate-none ${BORDER_SWEEP[tone]}`}
        />

        <article
          id="account-panel"
          role="tabpanel"
          aria-labelledby={`account-tab-${active}`}
          className={`theme-dark relative isolate grid overflow-hidden rounded-[calc(2rem-2px)] lg:grid-cols-[0.85fr_1.15fr] ${
            recommended ? "bg-gradient-to-br from-brand-700 via-brand-800 to-[#2a0f50]" : "bg-gradient-to-br from-brand-800 via-brand-900 to-[#2a0f50]"
          }`}
        >
          <div aria-hidden className={`absolute inset-0 -z-10 ${CORNER_GLOW[tone]}`} />
          {/* Diagonal swoosh and curved ribbon, the same backdrop as the PipPro App card. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <Ribbons id="account-panel" tone="dark" className="inset-0 h-full w-full" />
          </div>

          {/* Diagonal corner ribbon so the recommended account is obvious at a glance. */}
          {recommended && (
            <div
              aria-hidden
              className="pointer-events-none absolute top-9 -right-14 z-10 w-60 rotate-45 overflow-hidden bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 py-1.5 text-center text-[11px] font-bold tracking-[0.25em] text-brand-950 uppercase shadow-[0_8px_20px_-8px_rgb(253_206_42/0.8)]"
            >
              <span className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              <span className="relative">Recommended</span>
            </div>
          )}

          {/* Glint that sweeps across the whole panel every few seconds. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <span className={`absolute inset-y-0 left-0 w-1/4 animate-reel-glint bg-gradient-to-r from-transparent to-transparent ${recommended ? "via-gold-300/15" : "via-white/[0.07]"}`} />
          </div>

          {/* Light streak down the right edge, like a glare on the panel's rim. */}
          <div aria-hidden className="pointer-events-none absolute inset-y-10 right-0 -z-10 w-24 animate-pulse motion-reduce:animate-none">
            <span className={`absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent to-transparent ${recommended ? "via-gold-300" : "via-brand-300"}`} />
            <span className={`absolute inset-y-[15%] right-0 w-16 bg-gradient-to-b from-transparent to-transparent blur-2xl ${recommended ? "via-gold-400/30" : "via-brand-500/40"}`} />
          </div>

          <div className="@container flex flex-col p-7 sm:p-8 lg:border-r lg:border-white/10 lg:pb-7">
            {recommended ? (
              <p className="relative w-fit">
                <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-300 px-4 py-1.5 text-xs font-extrabold tracking-[0.14em] text-brand-950 uppercase">
                  <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                  <CrownIcon className="relative size-4" />
                  <span className="relative">Recommended account</span>
                </span>
              </p>
            ) : (
              <p className="text-sm font-semibold tracking-[0.16em] text-gold-400 uppercase">Account type</p>
            )}
            <h3 className="mt-3 text-4xl font-bold [animation:fadeIn_.6s_.05s_ease-out_both] sm:text-5xl">
              <span
                className={`animate-text-shine bg-[length:200%_100%] bg-clip-text text-transparent ${
                  recommended
                    ? "bg-[linear-gradient(100deg,#fff_0%,#fff_35%,#fdce2a_50%,#fff_65%,#fff_100%)]"
                    : "bg-[linear-gradient(100deg,#fff_0%,#fff_35%,#d4b3f5_45%,#fdce2a_50%,#d4b3f5_55%,#fff_65%,#fff_100%)]"
                }`}
              >
                {account.name}
              </span>
              {recommended && (
                <span aria-hidden className="relative ml-3 inline-block align-top">
                  <span className="absolute top-0 left-0 animate-twinkle text-xl text-gold-400 motion-reduce:animate-none">✦</span>
                  <span className="absolute top-6 left-5 animate-twinkle text-sm text-gold-300 [animation-delay:.7s] motion-reduce:animate-none">✦</span>
                </span>
              )}
            </h3>
            <p className="mt-2 max-w-sm text-base leading-relaxed text-white/70 [animation:fadeIn_.6s_.12s_ease-out_both]">{account.tagline}</p>

            <p className="mt-5 text-sm text-white/60">Minimum deposit</p>
            <RollingAmount
              value={specValue(account.specs, "Minimum Deposits") ?? ""}
              className={`font-display text-5xl leading-none font-bold sm:text-6xl ${recommended ? "text-gold-400" : "text-white"}`}
            />

            <dl className="mt-5 grid grid-cols-3 gap-3">
              {headline.map(([label, value], i) => (
                <div
                  key={label}
                  className="animate-pass-in rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition duration-300 hover:-translate-y-0.5 hover:border-gold-400/50 hover:bg-white/[0.07]"
                  style={{ animationDelay: `${250 + i * 70}ms` }}
                >
                  <dt className="text-xs text-white/60">{label === "Maximum Leverage" ? "Leverage" : label}</dt>
                  <dd className="mt-1 text-sm font-bold text-gold-400">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Outlined account name along the bottom-left, sized to the column so long names still fit. */}
            <svg
              aria-hidden
              className="pointer-events-none mt-auto hidden h-[0.8em] w-full shrink-0 overflow-visible pt-0 select-none lg:block"
              style={{ fontSize: `min(7rem, ${(100 / (0.66 * account.name.length)).toFixed(1)}cqw)` }}
            >
              <defs>
                <linearGradient id={strokeId} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor={recommended ? "rgb(253 206 42 / 0.22)" : "rgb(176 136 238 / 0.18)"} />
                  <stop offset="0.4" stopColor={recommended ? "rgb(253 206 42 / 0.35)" : "rgb(133 71 194 / 0.6)"} />
                  <stop offset="0.5" stopColor={recommended ? "#fee48a" : "#fdce2a"} />
                  <stop offset="0.6" stopColor={recommended ? "rgb(253 206 42 / 0.35)" : "rgb(133 71 194 / 0.6)"} />
                  <stop offset="1" stopColor={recommended ? "rgb(253 206 42 / 0.22)" : "rgb(176 136 238 / 0.18)"} />
                  <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0" dur="4s" repeatCount="indefinite" />
                </linearGradient>
              </defs>
              <text
                x="0"
                y="0.76em"
                fill="none"
                stroke={`url(#${strokeId})`}
                strokeWidth="2"
                className="font-display font-extrabold drop-shadow-[0_0_12px_rgb(253_206_42/0.35)]"
              >
                {account.name}
              </text>
            </svg>
          </div>

          <div className="flex flex-col border-t border-white/10 lg:border-t-0">
            <dl className="grid content-start pt-4 sm:grid-cols-2 lg:pt-6">
              {detailSpecs.map(([label, value], i) => (
                <div
                  key={label}
                  className="animate-pass-in border-b border-white/10 px-7 py-3 transition-colors duration-300 hover:bg-white/[0.04] sm:px-8 sm:odd:border-r sm:last:odd:col-span-2 sm:last:odd:border-r-0"
                  style={{ animationDelay: `${150 + i * 55}ms` }}
                >
                  <dt className="text-[11px] tracking-wide text-white/60 uppercase">{label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white sm:text-[0.95rem]">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-wrap gap-3 px-7 py-6 sm:px-8">
              <span className="relative inline-flex">
                {/* Pool of light under the button's bottom edge. */}
                <span aria-hidden className="pointer-events-none absolute inset-x-3 -bottom-3 h-5 animate-pulse rounded-full bg-gold-300/70 blur-xl motion-reduce:animate-none" />
              <a
                href={links.register}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-gold-400 px-6 text-sm font-bold text-brand-950 shadow-[0_12px_30px_-12px_rgb(253_206_42/0.9)] transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                <span className="relative">Open Live Account</span>
                <svg aria-hidden viewBox="0 0 16 16" className="relative size-3.5 transition-transform group-hover/cta:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              </span>
              <a
                href={accountPages[account.name] ?? "/forex-trading-accounts/overview"}
                className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                View full specs
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
