"use client";

import Image from "next/image";
import { useState } from "react";
import { links } from "@/content/site";

const img = (file: string) => `/images/platform/windows/${file}`;

const TARGETS = [
  { id: "windows", label: "Windows", icon: img("windows-icon.webp"), w: 24, h: 24, file: "pipzemarket5setup.exe", note: "Desktop installer for Windows PC", href: links.mt5Windows, cta: "Download App" },
  { id: "mac", label: "Mac", icon: img("mac-icon.webp"), w: 28, h: 26, file: "MetaTrader5.pkg.zip", note: "Desktop package for macOS", href: links.mt5Mac, cta: "Download MT5 MacOs" },
  { id: "ios", label: "iOS", icon: img("apple-icon.webp"), w: 25, h: 30, file: "App Store", note: "MT5 for iPhone & iPad", href: links.mt5Ios, cta: "Get on App Store" },
  { id: "android", label: "Android", icon: img("android-icon.webp"), w: 24, h: 28, file: "metatrader5.apk", note: "MT5 for Android phones & tablets", href: links.mt5Android, cta: "Download for Android" },
] as const;

const STEPS = ["Download the installer", "Log in to PipzeMarket-Server", "Start trading"];

// The live Android icon is white (made for a dark footer); darken it to match the other OS icons.
const iconTone = (id: string) => (id === "android" ? "brightness-0" : "");

export function WindowsDownloadPanel() {
  const [activeId, setActiveId] = useState<(typeof TARGETS)[number]["id"]>("windows");
  const active = TARGETS.find((t) => t.id === activeId) ?? TARGETS[0];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute inset-x-[-6%] top-[10%] bottom-[-4%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />
      <div className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-brand-700/8 sm:p-6">
        <p className="font-display text-lg font-bold text-ink">Download Pipze MT5</p>
        <p className="mt-1 text-sm text-muted">Pick your device — one account works on all of them.</p>

        <div role="tablist" aria-label="Operating system" className="mt-5 grid grid-cols-4 gap-1.5 rounded-2xl bg-surface-muted p-1.5">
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
                <Image src={t.icon} alt="" width={t.w} height={t.h} className={`h-5 w-auto ${iconTone(t.id)}`} />
                {t.label}
              </button>
            );
          })}
        </div>

        <div id="os-download-panel" role="tabpanel" className="mt-5 rounded-2xl border border-line p-4">
          <div key={active.id} className="flex items-center gap-4 motion-safe:animate-[platform-shot-in_0.4s_ease-out]">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-700/8">
              <Image src={active.icon} alt="" width={active.w} height={active.h} className={`h-6 w-auto ${iconTone(active.id)}`} />
            </span>
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-bold text-ink">{active.file}</p>
              <p className="text-xs text-muted">{active.note}</p>
            </div>
          </div>
          <a
            href={active.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gold-400 px-4 text-sm font-bold text-ink transition hover:bg-gold-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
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
              <span className="grid size-7 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white">{i + 1}</span>
              <span className="text-[11px] leading-snug text-muted">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
