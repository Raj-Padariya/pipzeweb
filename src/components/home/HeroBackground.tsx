"use client";

import { useEffect, useRef } from "react";

// Price path for the background chart (viewBox 0 0 1200 300; lower y = higher price): an uptrend with pullbacks.
const PRICES = [210, 190, 200, 168, 182, 150, 162, 176, 140, 118, 134, 108, 124, 94, 106, 80, 100, 70, 86, 58, 74, 48, 64, 38, 52];
const LINE = PRICES.map((y, i) => `${i === 0 ? "M" : "L"}${i * 50} ${y}`).join(" ");
const AREA = `${LINE} L1200 300 L0 300 Z`;
const CHART_CYCLE_S = 9;

// Fixed (not random) so server and client render the same markup.
const SPARKS = [
  { left: "8%", top: "22%", delay: "0s" },
  { left: "22%", top: "64%", delay: "1.2s" },
  { left: "41%", top: "14%", delay: "2.1s" },
  { left: "57%", top: "48%", delay: "0.6s" },
  { left: "68%", top: "18%", delay: "2.7s" },
  { left: "83%", top: "58%", delay: "1.6s" },
  { left: "93%", top: "28%", delay: "3.2s" },
];
const EMBERS = [
  { left: "6%", delay: "0s", duration: "11s" },
  { left: "18%", delay: "4s", duration: "13s" },
  { left: "31%", delay: "7s", duration: "10s" },
  { left: "47%", delay: "2s", duration: "14s" },
  { left: "62%", delay: "9s", duration: "12s" },
  { left: "74%", delay: "5s", duration: "11s" },
  { left: "88%", delay: "1s", duration: "13s" },
  { left: "96%", delay: "6s", duration: "10s" },
];

const GRID_LINES = "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)";

// Animated hero backdrop: a grid that keeps drifting (and lights up gold around the pointer), drifting aurora glows,
// light beams sweeping across, a price chart drawing itself, twinkling sparks and rising embers.
export function HeroBackground({ chart = true }: { chart?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = root?.parentElement;
    if (!root || !host) return;
    const move = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      root.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      root.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    const leave = () => {
      root.style.setProperty("--mx", "-999px");
      root.style.setProperty("--my", "-999px");
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [--mx:-999px] [--my:-999px]">
      {/* Aurora glows drifting slowly. */}
      <span className="absolute -top-40 -left-40 size-[42rem] rounded-full bg-brand-600/40 blur-[120px] [--dx:12rem] [--dy:6rem] [animation:hero-aurora_18s_ease-in-out_infinite] motion-reduce:[animation:none]" />
      <span className="absolute top-1/3 -right-48 size-[36rem] rounded-full bg-brand-500/30 blur-[120px] [--dx:-10rem] [--dy:-5rem] [animation:hero-aurora_22s_ease-in-out_infinite] motion-reduce:[animation:none]" />
      <span className="absolute -bottom-40 left-1/3 size-[30rem] rounded-full bg-gold-400/12 blur-[120px] [--dx:8rem] [--dy:-8rem] [animation:hero-aurora_26s_ease-in-out_infinite] motion-reduce:[animation:none]" />

      {/* Drifting grid, faded toward the bottom. */}
      <span
        className="absolute inset-0 text-white/[0.06] [animation:hero-grid-pan_6s_linear_infinite] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_20%,#000,transparent)] motion-reduce:[animation:none]"
        style={{ backgroundImage: GRID_LINES, backgroundSize: "72px 72px" }}
      />
      {/* The same grid in gold, only visible in a circle around the pointer. */}
      <span
        className="absolute inset-0 text-gold-400/70 [animation:hero-grid-pan_6s_linear_infinite] [mask-image:radial-gradient(280px_circle_at_var(--mx)_var(--my),#000,transparent)] motion-reduce:[animation:none]"
        style={{ backgroundImage: GRID_LINES, backgroundSize: "72px 72px" }}
      />
      <span className="absolute size-[30rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(133_71_194/0.25),transparent)]" style={{ left: "var(--mx)", top: "var(--my)" }} />

      {/* Light beams sweeping across. */}
      <span className="absolute -top-1/4 left-0 h-[150%] w-40 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent [animation:hero-beam_9s_ease-in-out_infinite] motion-reduce:hidden" />
      <span className="absolute -top-1/4 left-0 h-[150%] w-24 bg-gradient-to-r from-transparent via-gold-300/[0.08] to-transparent [animation:hero-beam_9s_ease-in-out_4.5s_infinite] motion-reduce:hidden" />

      {/* Price chart drawing itself along the lower half. */}
      {chart && (
      <svg
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-16 h-64 w-full opacity-40 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"
      >
        <defs>
          <linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgb(253 206 42 / 0.22)" />
            <stop offset="1" stopColor="rgb(253 206 42 / 0)" />
          </linearGradient>
          <clipPath id="hero-chart-reveal">
            <rect x="0" y="0" width="1200" height="300">
              <animate attributeName="width" values="0;1200;1200" keyTimes="0;0.75;1" dur={`${CHART_CYCLE_S}s`} repeatCount="indefinite" />
            </rect>
          </clipPath>
        </defs>
        <g className="motion-reduce:hidden">
          <path d={AREA} fill="url(#hero-chart-fill)" clipPath="url(#hero-chart-reveal)" />
          <path d={LINE} fill="none" stroke="#fdce2a" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1">
            <animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.75;1" dur={`${CHART_CYCLE_S}s`} repeatCount="indefinite" />
          </path>
          <circle r="6" fill="#fff6c9" stroke="#fdce2a" strokeWidth="3" vectorEffect="non-scaling-stroke">
            <animateMotion path={LINE} keyPoints="0;1;1" keyTimes="0;0.75;1" calcMode="linear" dur={`${CHART_CYCLE_S}s`} repeatCount="indefinite" />
          </circle>
        </g>
        <g className="hidden motion-reduce:block">
          <path d={AREA} fill="url(#hero-chart-fill)" />
          <path d={LINE} fill="none" stroke="#fdce2a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      )}

      {SPARKS.map((spark) => (
        <span key={spark.left} className="absolute animate-twinkle text-gold-300 motion-reduce:animate-none" style={{ left: spark.left, top: spark.top, animationDelay: spark.delay }}>
          <svg viewBox="0 0 16 16" className="size-3" fill="currentColor">
            <path d="M8 0c.4 4.2 1.8 6.6 8 8-6.2 1.4-7.6 3.8-8 8-.4-4.2-1.8-6.6-8-8 6.2-1.4 7.6-3.8 8-8Z" />
          </svg>
        </span>
      ))}
      {EMBERS.map((ember) => (
        <span
          key={ember.left}
          className="absolute bottom-0 size-1.5 rounded-full bg-gold-300 shadow-[0_0_10px_2px_rgb(253_206_42/0.6)] [animation:hero-rise_linear_infinite_both] motion-reduce:hidden"
          style={{ left: ember.left, animationDelay: ember.delay, animationDuration: ember.duration }}
        />
      ))}
    </div>
  );
}
