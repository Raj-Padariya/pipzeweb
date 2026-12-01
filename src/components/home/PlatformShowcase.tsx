"use client";

import Image from "next/image";
import { useState } from "react";
import { platformShots } from "@/content/platform-overview";

const ROW_MS = 5000;

// Feature rows on the left auto-advance (the active row's underline is the timer); the matching mockup shows on the right.
export function PlatformShowcase() {
  const [active, setActive] = useState(0);
  const shot = platformShots[active];

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div role="tablist" aria-label="Pipze platforms" aria-orientation="vertical" className="flex flex-col">
        {platformShots.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`platform-row-${item.id}`}
              aria-selected={selected}
              aria-controls="platform-shot"
              onClick={() => setActive(i)}
              className="group relative border-b border-white/10 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className={`font-display text-2xl font-bold transition-colors sm:text-3xl ${selected ? "text-ink" : "text-muted group-hover:text-ink"}`}>{item.label}</span>
                <span className={`text-sm transition-colors ${selected ? "text-gold-400" : "text-muted"}`}>{item.caption}</span>
              </span>
              {selected && (
                <span
                  aria-hidden
                  key={`bar-${active}`}
                  onAnimationEnd={() => setActive((active + 1) % platformShots.length)}
                  className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gold-400 motion-reduce:hidden"
                  style={{ animation: `row-progress ${ROW_MS}ms linear both` }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id="platform-shot"
        role="tabpanel"
        aria-labelledby={`platform-row-${shot.id}`}
        className="relative grid min-h-[20rem] place-items-center rounded-[2rem] bg-gradient-to-br from-brand-700/40 via-brand-900/40 to-transparent p-6 ring-1 ring-white/10 sm:min-h-[26rem]"
      >
        <Image
          key={shot.id}
          src={shot.image}
          alt={shot.caption}
          width={shot.width}
          height={shot.height}
          className="h-auto max-h-[24rem] w-auto max-w-full object-contain [animation:platform-shot-in_.6s_ease-out_both]"
        />
      </div>
    </div>
  );
}
