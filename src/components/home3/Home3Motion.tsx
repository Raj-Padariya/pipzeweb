"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { links, startSteps } from "@/content/site";
import { ArrowIcon, Chip, GuideFrame, Heading, container } from "@/components/home3/Home3Ui";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}

/** Sets data-in="true" once the element scrolls into view, which drives the .h3-in / .h3-pin CSS. */
export function InView({ children, className = "", threshold = 0.2, id }: { children: ReactNode; className?: string; threshold?: number; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} id={id} data-in={inView} className={className}>
      {children}
    </div>
  );
}

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

/* ---------- 4. How it works: lit grid + auto-advancing steps ---------- */

// The live "Sign Up" copy repeats the STP line, so that one step gets its own sentence.
const steps = startSteps.map((step) => (step.title === "Sign Up" ? { ...step, text: "Open your Pipze account online in a few minutes." } : step));

const litCells = [
  { col: 2, row: 1, d: 0 },
  { col: 5, row: 0, d: 1.2 },
  { col: 9, row: 2, d: 2.4 },
  { col: 12, row: 1, d: 0.6 },
  { col: 7, row: 3, d: 3.1 },
  { col: 15, row: 3, d: 1.8 },
];

export function Home3HowItWorks() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  const advance = () => {
    if (reduced) return;
    setActive((i) => (i + 1) % steps.length);
  };

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <InView className={container}>
        <div className="relative">
          <div
            aria-hidden
            className="absolute inset-x-0 -top-10 h-[26rem] bg-[linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
          >
            {litCells.map((c) => (
              <span
                key={`${c.col}-${c.row}`}
                className="h3-cell absolute size-14 border border-gold-400/70 bg-gold-400/10 shadow-[0_0_24px_rgb(253_206_42/0.35)]"
                style={{ left: c.col * 56, top: c.row * 56 + 56, ...delay(c.d) }}
              />
            ))}
          </div>
          <div className="h3-in relative">
            <Heading before="How does it" accent="work?" sub="Your pathway to trading on Pipze." />
          </div>
          <div className="relative mt-10 grid h-40 place-items-center">
            <div aria-hidden className="absolute size-56 rounded-full bg-brand-500/30 blur-3xl" />
            <p key={active} className="h3-rise h3-grad relative font-display text-8xl font-semibold tracking-tighter">
              0{active + 1}
            </p>
          </div>
        </div>

        <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const isActive = i === active;
            return (
              <li key={step.title} className="h3-in" style={delay(0.1 + i * 0.08)}>
                <button type="button" onClick={() => setActive(i)} aria-current={isActive} className="group w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
                  <span className="relative block h-px w-full bg-white/15">
                    {isActive && (
                      <span
                        key={`bar-${active}`}
                        onAnimationEnd={advance}
                        className="h3-progress absolute inset-0 bg-gold-400 shadow-[0_0_10px_#fdce2a] group-hover:[animation-play-state:paused]"
                        style={{ "--dur": "5s" } as CSSProperties}
                      />
                    )}
                  </span>
                  <span className={`mt-4 block text-xs tracking-[0.2em] uppercase transition ${isActive ? "text-gold-400" : "text-white/45"}`}>
                    {isActive ? `[ Step ${i + 1} ]` : `Step ${i + 1}`}
                  </span>
                  <span className={`mt-3 block font-display text-xl font-semibold transition ${isActive ? "text-white" : "text-white/50"}`}>{step.title}</span>
                  <span className={`mt-2 block text-sm leading-relaxed transition ${isActive ? "text-white/70" : "text-white/35"}`}>{step.text}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </InView>
    </section>
  );
}

/* ---------- 5. Blueprint frame with a light streak tracing its border ---------- */

const frameSlides = [
  { kicker: "STP execution", title: "Direct market access", text: "Your trades go straight to the market, no middleman involved." },
  { kicker: "STP execution", title: "Fast & smooth execution", text: "Trades are placed quickly, with less delay or slippage." },
  { kicker: "Pricing", title: "Spreads from 0.0 pips", text: "Enjoy ultra-tight spreads and cost-efficient trading on every order." },
  { kicker: "Protection", title: "Negative balance protection", text: "You never lose more than your deposit." },
];

export function Home3Frame() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const slide = frameSlides[index];

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % frameSlides.length), 4500);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="absolute top-0 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-gold-400/10 blur-3xl" />
      <InView className={container}>
        <p className="h3-in mx-auto max-w-md text-center text-sm text-white/60">
          Every Pipze account runs on STP execution, so your orders reach the market without a dealing desk in between.
        </p>
        <GuideFrame className="h3-in mx-auto mt-24 max-w-4xl" >
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] px-6 py-16 text-center sm:px-16 sm:py-20"
          >
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
              <rect
                x="1"
                y="1"
                rx="27"
                fill="none"
                stroke="#fdce2a"
                strokeWidth="2"
                pathLength={1}
                className="h3-trace"
                style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)", filter: "drop-shadow(0 0 6px #fdce2a)" }}
              />
            </svg>
            <div aria-hidden className="absolute -bottom-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
            <div key={index} className="relative" aria-live="polite">
              <Chip className="h3-rise">{slide.kicker}</Chip>
              <p className="h3-rise mt-6 font-display text-4xl font-semibold tracking-tight sm:text-6xl" style={delay(0.1)}>
                {slide.title}
              </p>
              <p className="h3-rise mx-auto mt-4 max-w-md text-base text-white/60" style={delay(0.2)}>
                {slide.text}
              </p>
            </div>
            <div className="relative mt-8 flex justify-center">
              {frameSlides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${s.title}`}
                  aria-current={i === index}
                  className="grid h-10 min-w-10 place-items-center px-1 focus-visible:outline-2 focus-visible:outline-gold-400"
                >
                  <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-white" : "w-3 bg-white/25 hover:bg-white/50"}`} />
                </button>
              ))}
            </div>
          </div>
        </GuideFrame>
      </InView>
    </section>
  );
}

/* ---------- 7. Promo planet: the horizon sinks as you scroll, revealing the offer ---------- */

const stars = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 47) % 100,
  top: 6 + ((i * 29) % 70),
  size: i % 4 === 0 ? 3 : 2,
  d: (i * 0.37) % 3.6,
}));

export function Home3Planet() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * 0.9 + rect.height * 0.35)));
      node.style.setProperty("--p", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <section ref={ref} className="relative isolate h-[44rem] overflow-hidden sm:h-[48rem]" style={{ "--p": 1 } as CSSProperties}>
      {stars.map((s) => (
        <span
          key={`${s.left}-${s.top}`}
          aria-hidden
          className="h3-twinkle absolute rounded-full bg-white"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, ...delay(s.d) }}
        />
      ))}

      <div className="relative z-0 flex flex-col items-center px-5 pt-16 text-center">
        <Chip>Pipze Deposit Bonus</Chip>
        <p className="h3-glow-text mt-28 font-display text-5xl leading-none font-semibold tracking-tight sm:mt-32 sm:text-7xl lg:text-8xl">50% on deposits</p>
        <p className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
          up to <span className="h3-grad">$40,000*</span>
        </p>
      </div>

      <div
        aria-hidden
        className="absolute top-[34%] left-1/2 z-10 aspect-square w-[180%] rounded-full bg-[radial-gradient(circle_at_50%_0%,#2a1246,#0d0618_38%)] shadow-[0_-2px_0_rgb(253_206_42/0.75),0_-18px_60px_rgb(253_206_42/0.25),0_-60px_140px_rgb(133_71_194/0.55)] sm:w-[130%]"
        style={{ transform: "translate(-50%, calc(var(--p) * 15rem))" }}
      />

      <div className="absolute inset-x-0 bottom-12 z-20 flex flex-col items-center gap-4 px-5 text-center">
        <a
          href={links.depositBonus}
          className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-gold-400 py-1.5 pr-1.5 pl-6 text-sm font-semibold text-brand-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Claim the bonus
          <span className="grid size-9 place-items-center rounded-full bg-brand-950 text-gold-400 transition-transform group-hover:translate-x-0.5">
            <ArrowIcon />
          </span>
        </a>
        <p className="text-xs text-white/50">*Tradable &amp; withdrawable. Terms apply.</p>
      </div>
    </section>
  );
}

/* ---------- 2. Stats grid with a cursor-following crosshair ---------- */

const stats = [
  { value: "0.0", accent: " pips", label: "Spreads from, on the ECN account" },
  { value: "1:", accent: "500", label: "Maximum leverage on MetaTrader 5" },
  { value: "50", accent: "%", label: "Deposit bonus, up to $40,000" },
  { value: "120", accent: "+", label: "Currency pairs: majors, minors and exotics" },
  { value: "6", accent: "", label: "Account types, built for every trading style" },
  { value: "24", accent: "/7", label: "Professional customer support" },
];

export function Home3Stats() {
  const gridRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    const rect = grid.getBoundingClientRect();
    grid.style.setProperty("--x", `${event.clientX - rect.left}px`);
    grid.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <section id="h3-stats" className="relative py-24 lg:py-32">
      <InView className={container}>
        <div className="h3-in">
          <Heading before="Trading conditions that" accent="speak for themselves" sub="What you get on Pipze accounts, on MetaTrader 5." />
        </div>

        <div
          ref={gridRef}
          onPointerMove={handleMove}
          className="group relative mx-auto mt-16 max-w-4xl"
          style={{ "--x": "50%", "--y": "50%" } as CSSProperties}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-40 transition-opacity duration-500 group-hover:opacity-100">
            <span className="absolute h-px w-72 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-400 to-transparent shadow-[0_0_12px_#fdce2a]" style={{ left: "var(--x)", top: "var(--y)" }} />
            <span className="absolute h-72 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold-400 to-transparent shadow-[0_0_12px_#fdce2a]" style={{ left: "var(--x)", top: "var(--y)" }} />
            <span className="absolute size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-3xl" style={{ left: "var(--x)", top: "var(--y)" }} />
          </div>

          <ul className="relative grid grid-cols-2 border-r border-b border-white/[0.08] lg:grid-cols-3">
            {stats.map((stat, i) => (
              <li
                key={stat.label}
                className={`h3-in min-h-40 border-t border-l border-white/[0.08] p-5 sm:p-8 ${i % 3 === 1 ? "lg:translate-y-14" : ""}`}
                style={delay(0.1 + i * 0.08)}
              >
                <p className="font-display text-3xl font-medium tracking-tight sm:text-5xl">
                  {stat.value}
                  <span className="text-gold-400">{stat.accent}</span>
                </p>
                <p className="mt-3 max-w-[14rem] text-sm leading-snug text-white/60">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </InView>
    </section>
  );
}
