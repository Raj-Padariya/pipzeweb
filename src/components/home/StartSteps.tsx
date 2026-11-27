"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { links, startSteps } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEP_COUNT = startSteps.length;
const SECONDS_PER_STEP = 120 / STEP_COUNT;
const STEP_MS = 1900;
const FINISH_MS = 3200; // the coin celebrates on the top stair before the climb restarts
// Desktop stair heights (rem), lowest first; the coin lands on top of each one.
const STAIR_REM = [16, 19.5, 23, 26.5];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// Centre of grid column i in a 4-column grid with a 1rem gap.
const columnCentre = (i: number) => `calc((100% - 3rem) / 4 * ${i + 0.5} + ${i}rem)`;

// A staircase to the first trade: a gold coin hops up one stair per step; the stair it lands on lights up.
function StairClimb() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(reducedMotionQuery).matches, () => false);
  // 0..3 = standing on that step; STEP_COUNT = finished (celebrating on the last stair).
  const [stage, setStage] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const timer = window.setTimeout(() => setStage((s) => (s >= STEP_COUNT ? 0 : s + 1)), stage >= STEP_COUNT ? FINISH_MS : STEP_MS);
    return () => window.clearTimeout(timer);
  }, [inView, reducedMotion, stage]);

  const shown = reducedMotion ? STEP_COUNT : stage;
  const finished = shown >= STEP_COUNT;
  const coinStair = Math.min(shown, STEP_COUNT - 1);
  const seconds = finished ? 120 : (shown + 1) * SECONDS_PER_STEP;

  return (
    <div ref={rootRef} className="relative lg:h-[32rem]">
      {/* Clock fills the empty corner above the low stairs. */}
      <div className="mb-6 lg:absolute lg:top-0 lg:left-0 lg:mb-0">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">From sign up to first trade</p>
        <p className="mt-2 flex items-baseline gap-2">
          <span key={seconds} className="animate-pass-in font-display text-5xl leading-none font-black text-ink tabular-nums motion-reduce:animate-none sm:text-6xl">
            {clock(seconds)}
          </span>
          <span className="text-base font-semibold text-brand-700">/ 2:00 min</span>
        </p>
        <p
          className={`mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors duration-300 ${
            finished ? "bg-gold-400 text-brand-950" : "bg-brand-700/10 text-brand-700"
          }`}
        >
          <span className={`size-1.5 rounded-full ${finished ? "bg-brand-950" : "animate-pulse bg-brand-700"}`} />
          {finished ? "You're live: first trade placed" : `Step ${shown + 1} of ${STEP_COUNT} · ${startSteps[shown].title}`}
        </p>
      </div>

      {/* Coin (desktop): left eases across, bottom overshoots, which together read as a hop. */}
      <span
        aria-hidden
        className="absolute z-10 hidden -translate-x-1/2 [transition:left_.55s_ease-in-out,bottom_.55s_cubic-bezier(.3,1.9,.55,1),opacity_.3s] lg:block"
        style={{ left: columnCentre(coinStair), bottom: `calc(${STAIR_REM[coinStair]}rem + 0.5rem)`, opacity: shown === 0 && stage === 0 && !inView ? 0 : 1 }}
      >
        <span className={`grid size-14 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff3b0,#fdce2a_45%,#c8901a)] font-display text-xl font-black text-brand-950 shadow-[0_10px_24px_-6px_rgb(200_144_26/0.9),inset_0_-3px_0_rgb(0_0_0/0.15)] ring-2 ring-white ${finished ? "animate-bob" : ""}`}>
          $
        </span>
        <span className="absolute -bottom-2 left-1/2 h-2 w-10 -translate-x-1/2 rounded-[50%] bg-brand-950/25 blur-[2px]" />
      </span>

      <ol className="grid gap-3 lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid-cols-4 lg:items-end lg:gap-4">
        {startSteps.map((step, i) => {
          const done = i < shown;
          const current = !finished && i === shown;
          const lit = done || current;
          const last = i === STEP_COUNT - 1;
          return (
            <li
              key={step.title}
              style={{ "--stair": `${STAIR_REM[i]}rem` } as React.CSSProperties}
              className={`relative flex flex-col overflow-hidden rounded-[1.5rem] border p-5 transition duration-500 lg:h-[var(--stair)] lg:rounded-b-none lg:border-b-0 ${
                lit
                  ? "theme-dark border-brand-700 bg-[linear-gradient(160deg,#5f259e,#1a0c33)] text-white"
                  : "border-line bg-white text-ink"
              } ${current ? "shadow-[0_-20px_50px_-20px_rgb(253_206_42/0.75)] ring-2 ring-gold-400" : ""}`}
            >
              {current && <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gold-400" />}
              <div className="flex items-start justify-between gap-3">
                <span className={`relative grid size-12 place-items-center rounded-2xl ${lit ? "bg-white" : "bg-surface-muted"}`}>
                  <Image src={step.icon} alt="" width={28} height={28} className="size-6 object-contain" />
                  {done && (
                    <span aria-hidden className="absolute -right-1.5 -bottom-1.5 grid size-5 place-items-center rounded-full bg-gold-400 text-brand-950 ring-2 ring-brand-900">
                      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3.5 8.5 3 3 6-7" />
                      </svg>
                    </span>
                  )}
                </span>
                <span className={`rounded-full px-2.5 py-1 font-display text-xs font-bold tabular-nums ${lit ? "bg-gold-400 text-brand-950" : "bg-surface-muted text-muted"}`}>
                  {clock((i + 1) * SECONDS_PER_STEP)}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className={`mt-1 text-sm leading-relaxed ${lit ? "text-white/70" : "text-muted"}`}>{step.text}</p>
              {/* Big step number anchored to the stair's base. */}
              <span aria-hidden className={`mt-auto hidden pt-3 font-display text-6xl leading-none font-black lg:block ${lit ? "text-white/10" : "text-brand-700/[0.07]"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {last && (
                <span
                  aria-hidden
                  className={`absolute top-5 right-16 hidden items-center gap-1 text-[11px] font-bold tracking-wide uppercase transition-opacity lg:flex ${finished ? "text-gold-400 opacity-100" : "opacity-0"}`}
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
                    <path d="M3 1.5h1.2v13H3zM4.2 2h8.3l-2 3 2 3H4.2z" />
                  </svg>
                  Live
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {/* Floor line the stairs stand on. */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 hidden h-px bg-gradient-to-r from-transparent via-brand-700/40 to-transparent lg:block" />
    </div>
  );
}

export function StartSteps() {
  return (
    <Section tone="light">
      <SectionHeading
        align="center"
        eyebrow="Fast & Powerful Trading Platform"
        title={
          <>
            Start trading in Minutes with <span>Pipze Forex Trading Broker</span>.
          </>
        }
      />

      <Reveal delay={120} className="mt-12">
        <StairClimb />
      </Reveal>

      <div className="mt-10 flex justify-center">
        <ButtonLink href={links.register} className="rounded-full">
          Get started
        </ButtonLink>
      </div>
    </Section>
  );
}
