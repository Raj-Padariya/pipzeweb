"use client";

import { useEffect, useState } from "react";
import { startSteps } from "@/content/site";

/** Four expanding step panels; auto-advance pauses while the pointer or focus is inside. */
export function StepsShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % startSteps.length), 4000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="flex flex-col gap-3 lg:h-[360px] lg:flex-row lg:gap-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {startSteps.map((step, i) => {
        const open = i === active;
        const number = String(i + 1).padStart(2, "0");
        return (
          <button
            key={step.title}
            type="button"
            aria-expanded={open}
            onClick={() => setActive(i)}
            className={`relative overflow-hidden rounded-xl text-left text-white backdrop-blur-sm transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
              open ? "bg-brand-950/90 lg:flex-[3]" : "bg-brand-950/75 hover:bg-brand-950/90 lg:flex-1"
            }`}
          >
            <div
              className={`flex items-center gap-4 p-5 transition-opacity duration-300 lg:absolute lg:inset-0 lg:flex-col lg:justify-start lg:gap-7 lg:px-0 lg:py-8 ${
                open ? "lg:pointer-events-none lg:opacity-0" : "lg:opacity-100 lg:delay-300"
              }`}
            >
              <span className="font-display text-sm font-medium text-white/70">{number}.</span>
              <span className="font-display text-base font-medium whitespace-nowrap lg:[writing-mode:vertical-rl]">{step.title}</span>
            </div>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-500 lg:absolute lg:inset-0 lg:block lg:p-9 ${
                open ? "grid-rows-[1fr] opacity-100 lg:delay-300" : "grid-rows-[0fr] opacity-0 lg:pointer-events-none"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="px-5 pb-5 lg:w-[270px] lg:p-0">
                  <p className="hidden font-display text-6xl font-medium lg:block">{number}.</p>
                  <p className="mt-14 hidden font-display text-2xl font-semibold lg:block">{step.title}</p>
                  <p className="text-sm leading-relaxed text-white/70 lg:mt-5">{step.text}</p>
                </div>
              </div>
            </div>
            {open && !paused && (
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gold-400 [animation:h2-progress_4s_linear_both]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
