"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { whyChoose } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

// Badge text for the advantages whose own copy states a figure (keyed by whyChoose index); the rest show their icon.
const badges: Record<number, string> = {
  0: "0.0 Pips",
  4: "100% STP",
  6: "24/7",
  7: "99.9%",
};

export const WHY_COLUMNS = 4;
export const PULSE_CYCLE_S = 4;

// When the connector pulse for this card's column arrives (top row), plus a short hop down to the second row.
const hitDelay = (index: number) => {
  const column = index % WHY_COLUMNS;
  const row = Math.floor(index / WHY_COLUMNS);
  return `${column + 1 + row * 0.35}s`;
};

export function WhyChooseGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  // Every card tracks the pointer, so the light spills across neighbouring card borders too.
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    gridRef.current?.querySelectorAll<HTMLElement>("[data-spot]").forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    });
  };

  return (
    <div ref={gridRef} onPointerMove={handleMove} className="group/grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {whyChoose.map((item, i) => {
        const badge = badges[i];
        const delay = hitDelay(i);
        return (
          <Reveal key={item.title} delay={(i % WHY_COLUMNS) * 80} className="h-full">
            <article
              data-spot
              className="group relative isolate flex h-full min-h-64 flex-col overflow-hidden rounded-[1.5rem] bg-white/[0.03] p-6 transition duration-300 [--spot-x:-999px] [--spot-y:-999px] hover:-translate-y-1 sm:p-7"
            >
              <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/10 ring-inset" />

              {/* Pointer spotlight: a soft fill inside the card and a bright 1px border light around it. */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(20rem_circle_at_var(--spot-x)_var(--spot-y),rgb(133_71_194/0.2),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover/grid:opacity-100"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(14rem_circle_at_var(--spot-x)_var(--spot-y),rgb(253_206_42/0.95),rgb(133_71_194/0.6)_45%,transparent_75%)] p-px opacity-0 transition-opacity duration-300 [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] group-hover/grid:opacity-100"
              />

              {/* Lights up when the connector pulse lands on this card (desktop). */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 shadow-[inset_0_0_50px_-12px_rgb(253_206_42/0.55)] ring-1 ring-gold-400/70 ring-inset motion-reduce:hidden lg:animate-card-hit"
                style={{ animationDelay: delay }}
              >
                <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent" />
              </span>
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-[radial-gradient(18rem_12rem_at_0%_0%,rgb(95_37_158/0.4),transparent_70%)]"
              />

              {badge ? (
                <span
                  className="w-fit rounded-full border border-gold-400/70 px-3.5 py-1.5 text-xs font-bold text-gold-400 shadow-[0_0_18px_-6px_rgb(253_206_42/0.6)] motion-reduce:animate-none lg:animate-badge-pop"
                  style={{ animationDelay: delay }}
                >
                  {badge}
                </span>
              ) : (
                <span
                  className="grid size-10 place-items-center rounded-full border border-gold-400/50 shadow-[0_0_18px_-6px_rgb(253_206_42/0.6)] transition duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:animate-none lg:animate-badge-pop"
                  style={{ animationDelay: delay }}
                >
                  <Image src={item.icon} alt="" width={20} height={20} className="size-5 object-contain brightness-0 invert" />
                </span>
              )}

              <h3 className="mt-6 font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{item.text}</p>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
