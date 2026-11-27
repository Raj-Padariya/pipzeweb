"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { links, startSteps } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";


type Point = { x: number; y: number };

// Track drawn in a 1200x200 box; checkpoints sit under the centres of a 4-column grid.
const CHECKPOINTS: Point[] = [
  { x: 150, y: 140 },
  { x: 450, y: 60 },
  { x: 750, y: 140 },
  { x: 1050, y: 60 },
];
const SEGMENTS = CHECKPOINTS.length - 1;
const CURVE = 150;
const RUN_MS = 9000;
const HOLD_MS = 2200;
const JOURNEY_SECONDS = 5 * 60;

const lerp = (a: Point, b: Point, t: number): Point => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const pt = (p: Point) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;

function segment(i: number): [Point, Point, Point, Point] {
  const a = CHECKPOINTS[i];
  const b = CHECKPOINTS[i + 1];
  return [a, { x: a.x + CURVE, y: a.y }, { x: b.x - CURVE, y: b.y }, b];
}

const TRACK = `M${pt(CHECKPOINTS[0])}` + Array.from({ length: SEGMENTS }, (_, i) => {
  const [, c1, c2, b] = segment(i);
  return ` C${pt(c1)} ${pt(c2)} ${pt(b)}`;
}).join("");

// The travelled part of the track and the runner's position, by splitting the current curve (de Casteljau).
function travelled(progress: number) {
  const scaled = progress * SEGMENTS;
  const index = Math.min(Math.floor(scaled), SEGMENTS - 1);
  const t = scaled - index;
  let d = `M${pt(CHECKPOINTS[0])}`;
  for (let i = 0; i < index; i++) {
    const [, c1, c2, b] = segment(i);
    d += ` C${pt(c1)} ${pt(c2)} ${pt(b)}`;
  }
  const [a, c1, c2, b] = segment(index);
  const q0 = lerp(a, c1, t);
  const q1 = lerp(c1, c2, t);
  const q2 = lerp(c2, b, t);
  const r0 = lerp(q0, q1, t);
  const r1 = lerp(q1, q2, t);
  const runner = lerp(r0, r1, t);
  d += ` C${pt(q0)} ${pt(r0)} ${pt(runner)}`;
  return { d, runner };
}

function clock(progress: number) {
  const seconds = Math.round(progress * JOURNEY_SECONDS);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

const CHECK = "m3.5 8.5 3 3 6-7";

export function StartSteps() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  // Run the journey only while the section is on screen; restart it each time it scrolls back in.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = (now - start) % (RUN_MS + HOLD_MS);
      setProgress(Math.min(elapsed / RUN_MS, 1));
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (reduceMotion) {
          setProgress(1);
          return;
        }
        if (entry.isIntersecting) {
          start = 0;
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const { d: trail, runner } = travelled(progress);
  const current = Math.min(Math.floor(progress * SEGMENTS + 1e-6), SEGMENTS);
  const finished = progress >= 1;

  return (
    <Section tone="light">
      {/* Heading sits on the frame's top border, like a fieldset legend. */}
      <div ref={containerRef} className="relative mt-6 rounded-[2.5rem] border-2 border-brand-700/15 bg-white px-5 pt-0 pb-8 sm:px-10 sm:pb-10">
        <div className="relative -mt-6 mb-8 flex justify-center">
          <div className="max-w-4xl bg-white px-4 text-center sm:px-8">
            <p className="text-base font-semibold text-brand-700 sm:text-lg">Fast &amp; Powerful Trading Platform</p>
            <h2 className="section-title mt-2 text-[1.8rem] leading-[1.12] font-bold text-ink sm:text-[2.4rem]">
              Start trading in Minutes with <span>Pipze Forex Trading Broker</span>.
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-700 text-white">
              <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="13" r="8" />
                <path d="M12 9v4l2.5 2 M10 2h4" />
              </svg>
              {!finished && <span className="absolute -top-1 -right-1 size-3 animate-pulse rounded-full bg-gold-400 ring-2 ring-white" />}
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">From sign up to first trade</p>
              <p className="font-display text-3xl font-bold text-ink tabular-nums" aria-hidden>
                {clock(progress)} <span className="text-base font-semibold text-muted">/ 5:00 min</span>
              </p>
            </div>
          </div>
          <p className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${finished ? "bg-[#1f9d55]/10 text-[#1a7f45]" : "bg-surface-muted text-brand-700"}`}>
            {finished ? "You're ready to trade" : `Step ${current + 1} of ${startSteps.length} · ${startSteps[current].title}`}
          </p>
        </div>

        {/* Desktop: a gold runner travels the curved track, lighting each checkpoint it reaches. */}
        <svg aria-hidden viewBox="0 30 1200 140" className="mt-6 hidden w-full overflow-visible lg:block">
          <path d={TRACK} fill="none" stroke="var(--color-line)" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
          <path d={trail} fill="none" stroke="var(--color-gold-400)" strokeWidth="4" strokeLinecap="round" />
          {CHECKPOINTS.map((p, i) => {
            const reached = i <= current;
            return (
              <g key={p.x}>
                {i === current && <circle cx={p.x} cy={p.y} r="22" fill="var(--color-brand-700)" opacity="0.12" />}
                <circle cx={p.x} cy={p.y} r="15" fill={reached ? "var(--color-brand-700)" : "white"} stroke={reached ? "var(--color-brand-700)" : "var(--color-line)"} strokeWidth="2" />
                <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill={reached ? "white" : "var(--color-muted)"}>
                  {i + 1}
                </text>
              </g>
            );
          })}
          {!finished && (
            <g transform={`translate(${runner.x} ${runner.y})`}>
              <circle r="16" fill="var(--color-gold-400)" opacity="0.3" className="origin-center animate-ping-slow [transform-box:fill-box]" />
              <circle r="8" fill="var(--color-gold-400)" stroke="white" strokeWidth="3" />
            </g>
          )}
        </svg>

        {/* Phone/tablet: a plain progress bar. */}
        <div aria-hidden className="mt-6 h-1.5 overflow-hidden rounded-full bg-surface-muted lg:hidden">
          <span className="block h-full rounded-full bg-gold-400" style={{ width: `${progress * 100}%` }} />
        </div>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-2 lg:grid-cols-4">
          {startSteps.map((step, i) => {
            const isCurrent = i === current && !finished;
            const isDone = i < current || finished;
            const isFinal = finished && i === startSteps.length - 1;
            return (
              <li
                key={step.title}
                className={`flex flex-col rounded-[1.5rem] p-5 transition duration-500 ${
                  isFinal
                    ? "bg-brand-700 text-white shadow-[0_24px_50px_-28px_rgb(95_37_158/0.9)]"
                    : isCurrent
                      ? "-translate-y-1 bg-white shadow-[0_24px_50px_-30px_rgb(20_8_34/0.55)] ring-2 ring-brand-700"
                      : isDone
                        ? "bg-surface-muted"
                        : "border border-dashed border-line bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`grid size-14 place-items-center rounded-full transition ${isFinal ? "bg-white/10" : "bg-surface-muted ring-1 ring-line"} ${!isDone && !isCurrent ? "opacity-50" : ""}`}>
                    <Image src={step.icon} alt="" width={28} height={28} className="size-7 object-contain" />
                  </span>
                  {isDone ? (
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${isFinal ? "bg-gold-400 text-brand-950" : "bg-gold-400/25 text-brand-950"}`}>
                      <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d={CHECK} />
                      </svg>
                      Done
                    </span>
                  ) : (
                    <span className={`text-xs font-semibold tracking-[0.18em] ${isCurrent ? "text-brand-700" : "text-muted"}`}>STEP {String(i + 1).padStart(2, "0")}</span>
                  )}
                </div>
                <h3 className={`mt-5 font-display text-xl font-bold ${isFinal ? "text-white" : "text-ink"}`}>{step.title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${isFinal ? "text-white/80" : "text-muted"}`}>{step.text}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex justify-center">
          <ButtonLink href={links.register} size="lg" className="rounded-full">
            Get started
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
