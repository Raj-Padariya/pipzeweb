"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { links, startSteps } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEP_COUNT = startSteps.length;
const SECONDS_PER_STEP = 120 / STEP_COUNT;
const STEP_MS = 3400;
const SWEEP = 360 / STEP_COUNT;
const ARC_GAP = 5;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Drawn step icons, in startSteps order: sign up, verify, deposit, trade.
const stepIcons: ReactNode[] = [
  <svg key="signup" viewBox="0 0 24 24" className="size-5" aria-hidden {...line}>
    <circle cx="10" cy="8" r="4" />
    <path d="M3 20c.8-3.6 3.6-6 7-6 1.4 0 2.7.4 3.8 1.1M18 14v6M15 17h6" />
  </svg>,
  <svg key="verify" viewBox="0 0 24 24" className="size-5" aria-hidden {...line}>
    <path d="M12 3 4.5 6v5.5c0 4.3 3.2 8 7.5 9 4.3-1 7.5-4.7 7.5-9V6L12 3Z" />
    <path d="m8.8 12 2.3 2.3 4.2-4.6" />
  </svg>,
  <svg key="deposit" viewBox="0 0 24 24" className="size-5" aria-hidden {...line}>
    <rect x="3" y="6" width="18" height="14" rx="3" />
    <path d="M3 10.5h18M15.5 15.5h2.5M7 3h10" />
  </svg>,
  <svg key="trade" viewBox="0 0 24 24" className="size-5" aria-hidden {...line}>
    <path d="M7 4v16M12 3v14M17 7v13" />
    <rect x="5" y="8" width="4" height="7" rx="1" fill="currentColor" />
    <rect x="10" y="6" width="4" height="6" rx="1" />
    <rect x="15" y="10" width="4" height="6" rx="1" fill="currentColor" />
  </svg>,
];

const checkIcon = (
  <svg viewBox="0 0 16 16" className="size-4" aria-hidden {...line} strokeWidth={2.5}>
    <path d="m3.5 8.5 3 3 6-7" />
  </svg>
);

// Stopwatch geometry, in the SVG's 240-unit space: angles run clockwise from 12 o'clock.
const CENTRE = 120;
const ARC_R = 94;

function point(deg: number, radius: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return `${(CENTRE + radius * Math.cos(rad)).toFixed(2)} ${(CENTRE + radius * Math.sin(rad)).toFixed(2)}`;
}

function segmentPath(index: number) {
  return `M${point(index * SWEEP + ARC_GAP, ARC_R)} A${ARC_R} ${ARC_R} 0 0 1 ${point((index + 1) * SWEEP - ARC_GAP, ARC_R)}`;
}

const ticks = Array.from({ length: 60 }, (_, i) => i);

type DialProps = { active: number; playing: boolean; running: boolean; onStepEnd: () => void };

function Stopwatch({ active, playing, running, onStepEnd }: DialProps) {
  const playState = running ? "running" : "paused";
  const pointerFrom = active * SWEEP + ARC_GAP;
  const pointerTo = (active + 1) * SWEEP - ARC_GAP;
  const pointerStyle: CSSProperties = playing
    ? ({ "--from": `${pointerFrom}deg`, "--to": `${pointerTo}deg`, animation: `dial-turn ${STEP_MS}ms linear both`, animationPlayState: playState } as CSSProperties)
    : { transform: `rotate(${pointerTo}deg)` };

  return (
    <div className="relative mx-auto w-full max-w-[19rem]">
      <div aria-hidden className="absolute top-[55%] left-1/2 -z-10 aspect-square w-[125%] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(133_71_194/0.55),transparent)]" />
      <svg viewBox="0 -26 240 266" className="w-full overflow-visible drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]" aria-hidden>
        <defs>
          <linearGradient id="sw-bezel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7a68a0" />
            <stop offset="0.45" stopColor="#2a1f42" />
            <stop offset="1" stopColor="#5a4880" />
          </linearGradient>
          <radialGradient id="sw-face" cx="0.5" cy="0.35" r="0.75">
            <stop offset="0" stopColor="#35205a" />
            <stop offset="1" stopColor="#0f0819" />
          </radialGradient>
          <linearGradient id="sw-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="240" y2="240">
            <stop offset="0" stopColor="#fff1b0" />
            <stop offset="0.5" stopColor="#fdce2a" />
            <stop offset="1" stopColor="#e0a50e" />
          </linearGradient>
        </defs>

        {/* Crown and side pusher */}
        <rect x="111" y="-12" width="18" height="16" rx="3" fill="url(#sw-bezel)" />
        <rect x="102" y="-24" width="36" height="14" rx="5" fill="url(#sw-bezel)" />
        <rect x="113" y="-12" width="14" height="14" rx="3" fill="url(#sw-bezel)" transform={`rotate(45 ${CENTRE} ${CENTRE})`} />

        <circle cx={CENTRE} cy={CENTRE} r="118" fill="url(#sw-bezel)" />
        <circle cx={CENTRE} cy={CENTRE} r="112" fill="url(#sw-face)" />
        <circle cx={CENTRE} cy={CENTRE} r="112" fill="none" stroke="#ffffff" strokeOpacity="0.08" />

        {ticks.map((i) => {
          const quarter = i % 15 === 0;
          const major = i % 5 === 0;
          return (
            <line
              key={i}
              x1={point(i * 6, 108).split(" ")[0]}
              y1={point(i * 6, 108).split(" ")[1]}
              x2={point(i * 6, quarter ? 100 : major ? 103 : 105).split(" ")[0]}
              y2={point(i * 6, quarter ? 100 : major ? 103 : 105).split(" ")[1]}
              stroke={quarter ? "#fdce2a" : "#ffffff"}
              strokeOpacity={quarter ? 0.9 : major ? 0.35 : 0.15}
              strokeWidth={quarter ? 2 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {startSteps.map((step, i) => (
          <path key={`track-${step.title}`} d={segmentPath(i)} fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="11" strokeLinecap="round" />
        ))}
        {startSteps.map((step, i) => {
          if (i > active) return null;
          const filling = i === active && playing;
          return (
            <path
              key={filling ? `fill-${active}` : `done-${step.title}`}
              d={segmentPath(i)}
              fill="none"
              stroke="url(#sw-gold)"
              strokeWidth="11"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={filling ? 100 : undefined}
              style={filling ? { animation: `dial-fill ${STEP_MS}ms linear both`, animationPlayState: playState } : undefined}
              onAnimationEnd={filling ? onStepEnd : undefined}
            />
          );
        })}

        {/* Pointer riding the head of the gold arc */}
        <g key={`pointer-${active}-${playing}`} style={{ ...pointerStyle, transformBox: "view-box", transformOrigin: `${CENTRE}px ${CENTRE}px` }}>
          <circle cx={CENTRE} cy={CENTRE - ARC_R} r="9" fill="#fdce2a" opacity="0.3" />
          <circle cx={CENTRE} cy={CENTRE - ARC_R} r="5.5" fill="#ffffff" stroke="#fdce2a" strokeWidth="2.5" />
        </g>
      </svg>

      <div className="absolute top-[54.9%] left-1/2 flex w-[62%] -translate-1/2 flex-col items-center text-center">
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-white/75 uppercase">
          Step {active + 1} of {STEP_COUNT}
        </span>
        <span className="mt-2 font-display text-5xl leading-none font-black text-white tabular-nums sm:text-6xl">{clock((active + 1) * SECONDS_PER_STEP)}</span>
        <span className="mt-1 text-xs font-semibold text-white/55">of 2:00 min</span>
        <span className="mt-2 font-display text-base font-bold text-gold-400">{startSteps[active].title}</span>
      </div>
    </div>
  );
}

function Onboarding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(reducedMotionQuery).matches, () => false);
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playing = autoplay && !reducedMotion;
  const pick = (index: number) => {
    setAutoplay(false);
    setActive(index);
  };

  return (
    <div ref={rootRef} className="relative isolate overflow-hidden rounded-[2rem] bg-brand-950 p-6 shadow-[0_40px_80px_-40px_rgb(26_12_51/0.8)] sm:p-10 lg:p-12">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(34rem_24rem_at_15%_40%,rgb(110_51_176/0.5),transparent_70%),radial-gradient(30rem_18rem_at_100%_0%,rgb(253_206_42/0.1),transparent_70%),radial-gradient(28rem_20rem_at_90%_100%,rgb(133_71_194/0.35),transparent_70%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />

      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Stopwatch active={active} playing={playing} running={inView} onStepEnd={() => setActive((a) => (a + 1) % STEP_COUNT)} />

        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase">From sign up to first trade</p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2" aria-label="Steps to start trading">
            {startSteps.map((step, i) => {
              const current = i === active;
              const done = i < active;
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={current ? "step" : undefined}
                    className={`flex h-full w-full flex-col items-stretch rounded-2xl border p-5 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                      current
                        ? "border-gold-400/60 bg-white/[0.08] shadow-[0_24px_50px_-24px_rgb(253_206_42/0.45)]"
                        : "border-white/10 bg-white/[0.03] hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span
                        className={`grid size-11 place-items-center rounded-xl transition-colors duration-500 ${
                          current ? "bg-gold-400 text-brand-950 shadow-[0_10px_24px_-8px_rgb(253_206_42/0.8)]" : done ? "bg-brand-700 text-white" : "bg-white/10 text-white/80"
                        }`}
                      >
                        {done ? checkIcon : stepIcons[i]}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 font-display text-xs font-bold tabular-nums ${current ? "bg-gold-400 text-brand-950" : "bg-white/10 text-white/70"}`}>
                        {clock((i + 1) * SECONDS_PER_STEP)}
                      </span>
                    </span>
                    <span className="mt-4 font-display text-lg font-bold text-white">{step.title}</span>
                    <span className="mt-1 flex-1 text-sm leading-relaxed text-white/65">{step.text}</span>
                    <span aria-hidden className="mt-4 block h-1 overflow-hidden rounded-full bg-white/10">
                      {current && playing ? (
                        <span
                          key={active}
                          className="block h-full origin-left rounded-full bg-gold-400"
                          style={{ animation: `row-progress ${STEP_MS}ms linear both`, animationPlayState: inView ? "running" : "paused" }}
                        />
                      ) : (
                        <span className={`block h-full rounded-full ${current ? "bg-gold-400" : done ? "bg-brand-700" : ""}`} />
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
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

      <Reveal delay={120} className="mt-14">
        <Onboarding />
      </Reveal>

      <div className="mt-12 flex justify-center">
        <ButtonLink href={links.register} className="rounded-full">
          Get started
        </ButtonLink>
      </div>
    </Section>
  );
}
