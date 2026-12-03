"use client";

import { useState } from "react";
import { GlyphTile, OsMark, lightCard } from "@/components/platform/PlatformArt";
import { links } from "@/content/site";

const TARGETS = [
  { id: "windows", label: "Windows", os: "windows", file: "pipzemarket5setup.exe", note: "Desktop installer for Windows PC", href: links.mt5Windows, cta: "Download App" },
  { id: "mac", label: "Mac", os: "apple", file: "MetaTrader5.pkg.zip", note: "Desktop package for macOS", href: links.mt5Mac, cta: "Download MT5 MacOs" },
  { id: "ios", label: "iOS", os: "apple", file: "App Store", note: "MT5 for iPhone & iPad", href: links.mt5Ios, cta: "Get on App Store" },
  { id: "android", label: "Android", os: "android", file: "metatrader5.apk", note: "MT5 for Android phones & tablets", href: links.mt5Android, cta: "Download for Android" },
] as const;

const STEPS = ["Download the installer", "Log in to PipzeMarket-Server", "Start trading"];

export function WindowsDownloadPanel() {
  const [activeId, setActiveId] = useState<(typeof TARGETS)[number]["id"]>("windows");
  const active = TARGETS.find((t) => t.id === activeId) ?? TARGETS[0];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute inset-x-[-6%] top-[10%] bottom-[-4%] -z-10 rounded-[3rem] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />
      <div className={`p-5 sm:p-6 ${lightCard}`}>
        <p className="font-display text-lg font-bold text-ink">Download Pipze MT5</p>
        <p className="mt-1 text-sm text-muted">Pick your device — one account works on all of them.</p>

        <div role="tablist" aria-label="Operating system" className="mt-5 grid grid-cols-4 gap-1.5 rounded-[1.25rem] bg-surface-muted p-1.5">
          {TARGETS.map((t) => {
            const selected = t.id === activeId;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="os-download-panel"
                onClick={() => setActiveId(t.id)}
                className={`flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  selected ? "bg-white text-brand-700 shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                <OsMark os={t.os} className="size-5" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div id="os-download-panel" role="tabpanel" className="mt-5 rounded-[1.25rem] p-4 ring-1 ring-brand-300/40">
          <div key={active.id} className="flex items-center gap-4 motion-safe:animate-[platform-shot-in_0.4s_ease-out]">
            <GlyphTile os={active.os} size="md" />
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-bold text-ink">{active.file}</p>
              <p className="text-xs text-muted">{active.note}</p>
            </div>
          </div>
          <a
            href={active.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-4 text-sm font-bold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            {active.cta}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
              <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
            </svg>
          </a>
        </div>

        <ol className="mt-5 grid grid-cols-3 gap-2 text-center">
          {STEPS.map((step, i) => (
            <li key={step} className="flex flex-col items-center gap-1.5">
              <span className="grid size-7 place-items-center rounded-full bg-gold-400 text-xs font-bold text-brand-950">{i + 1}</span>
              <span className="text-[11px] leading-snug text-muted">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
