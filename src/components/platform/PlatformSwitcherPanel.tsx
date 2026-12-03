"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AppScreen, PhoneMock, ScreenMock, TerminalScreen, lightCard } from "@/components/platform/PlatformArt";
import type { PlatformShot } from "@/content/platform-overview";

type PlatformSwitcherPanelProps = {
  shots: PlatformShot[];
  actions: Record<PlatformShot["id"], { label: string; href: string; external?: boolean }>;
};

const ROTATE_MS = 4500;

export function PlatformSwitcherPanel({ shots, actions }: PlatformSwitcherPanelProps) {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (pinned || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % shots.length), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [pinned, shots.length]);

  const select = (index: number) => {
    setPinned(true);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (active + step + shots.length) % shots.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  const shot = shots[active];
  const action = actions[shot.id];

  return (
    <div className={`p-4 sm:p-6 ${lightCard}`}>
      <div role="tablist" aria-label="Pipze platforms" onKeyDown={onKeyDown} className="grid grid-cols-3 gap-1 rounded-full bg-surface-muted p-1">
        {shots.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`platform-tab-${s.id}`}
              aria-selected={selected}
              aria-controls="platform-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`relative min-h-10 overflow-hidden rounded-full text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? "bg-white text-brand-700 shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              {s.label}
              {selected && !pinned && (
                <span
                  key={active}
                  aria-hidden
                  className="absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-gold-400 motion-safe:animate-[platform-progress_4.5s_linear]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div id="platform-panel" role="tabpanel" aria-labelledby={`platform-tab-${shot.id}`} className="mt-4">
        <div className="relative grid h-64 place-items-center overflow-hidden rounded-[1.25rem] bg-[linear-gradient(160deg,rgb(95_37_158/0.08),rgb(253_206_42/0.1))] sm:h-72">
          <div key={shot.id} role="img" aria-label={shot.caption} className="flex h-full w-full items-center justify-center p-4 motion-safe:animate-[platform-shot-in_0.5s_ease-out]">
            {shot.id === "mobile" ? (
              <PhoneMock className="w-28 sm:w-32">
                <AppScreen kind="quotes" />
              </PhoneMock>
            ) : (
              <ScreenMock kind={shot.id === "web" ? "browser" : "desktop"} title={shot.caption} className="w-full max-w-sm">
                <TerminalScreen seed={shot.id === "web" ? 4 : 9} />
              </ScreenMock>
            )}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-base font-bold text-ink">{shot.caption}</p>
          <a
            href={action.href}
            {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gold-400 px-5 text-sm font-bold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            {action.label}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
