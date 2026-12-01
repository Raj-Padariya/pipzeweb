"use client";

import { useEffect, useState } from "react";
import { securityLayers } from "@/content/funding-funds-security";

const STEP_MS = 900;

// Fund security hero: a "security check" that ticks through the page's six protection layers; each row jumps to its section.
export function SecurityScanPanel() {
  const [checked, setChecked] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(
      () => {
        setChecked((n) => {
          const next = reduceMotion ? securityLayers.length : n + 1;
          if (next >= securityLayers.length) window.clearInterval(timer);
          return Math.min(next, securityLayers.length);
        });
      },
      reduceMotion ? 0 : STEP_MS,
    );
    return () => window.clearInterval(timer);
  }, []);

  const done = checked >= securityLayers.length;
  const progress = (checked / securityLayers.length) * 100;

  return (
    <div className="glass animate-pass-in rounded-[28px] border border-line p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Security check</p>
          <p className="mt-1 font-display text-lg font-bold text-ink" aria-live="polite">
            {done ? "Your funds are protected" : `Checking layer ${checked + 1} of ${securityLayers.length}…`}
          </p>
        </div>
        <span
          aria-hidden
          className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-500 ${done ? "bg-emerald-500 text-white" : "bg-brand-700/10 text-brand-700"}`}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
            {done && <path d="M8.5 12.5l2.5 2.5 4.5-5" />}
          </svg>
        </span>
      </div>

      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-muted">
        <div className="h-full rounded-full bg-gradient-to-r from-brand-700 to-gold-400 transition-[width] duration-700 ease-out" style={{ width: `${progress}%` }} />
      </div>

      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {securityLayers.map((layer, i) => {
          const isChecked = i < checked;
          const isActive = i === checked && !done;
          return (
            <li key={layer.id}>
              <a
                href={`#${layer.id}`}
                className={`flex min-h-11 items-center gap-2.5 rounded-xl border px-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  isChecked
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-400"
                    : isActive
                      ? "border-brand-700/30 bg-white text-ink"
                      : "border-line bg-white/70 text-muted hover:text-ink"
                }`}
              >
                <span
                  aria-hidden
                  className={`grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                    isChecked ? "bg-emerald-600 text-white" : isActive ? "animate-pulse bg-brand-700 text-white" : "bg-surface-muted text-muted"
                  }`}
                >
                  {isChecked ? "✓" : i + 1}
                </span>
                {layer.short}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
