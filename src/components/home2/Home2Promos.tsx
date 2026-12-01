"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { instruments, links, prizes } from "@/content/site";
import { PrizeArt } from "@/components/home/PrizeArt";
import { Reveal } from "@/components/ui/Reveal";
import { useMarketData, type QuoteCategory } from "@/components/market/MarketDataProvider";
import { overviewFaqs } from "@/content/trading-overview";
import { useReducedMotion } from "./Home2Dark";
import { Eyebrow, container } from "./Home2More";
import { Accent, DarkGlow, GhostLink, LightGrid, PillLink, Title } from "./Home2Ui";

/* ---------- Market index (instruments) ---------- */

type Glyph = "fx" | "indices" | "metals" | "energies" | "futures" | "crypto";

// Links, tags and the one real stat per market; tags are the instruments named in each market's own copy.
const marketMeta: Record<string, { short: string; href: string; tags: string[]; glyph: Glyph; stat?: [string, string] }> = {
  "Currency Exchange Trading": { short: "Forex", href: "/forex-markets/currency-pairs", tags: ["Majors", "Minors", "Exotics"], glyph: "fx", stat: ["120+", "currency pairs"] },
  "Global Indices": { short: "Indices", href: "/forex-markets/indices", tags: ["US30", "NASDAQ100", "GER40"], glyph: "indices" },
  Metals: { short: "Metals", href: "/gold-trading-in-forex-XAUUSD", tags: ["XAUUSD", "XAGUSD"], glyph: "metals", stat: ["0.01", "minimum lot"] },
  Energies: { short: "Energies", href: "/forex-markets/commodities", tags: ["WTI Crude", "Brent Crude", "Natural Gas"], glyph: "energies" },
  "CFD Futures": { short: "Futures", href: "/forex-trading/instruments", tags: ["Indices", "Commodities"], glyph: "futures" },
  Cryptocurrency: { short: "Crypto", href: "/forex-trading/instruments", tags: ["Bitcoin", "Ethereum"], glyph: "crypto", stat: ["24/7", "market access"] },
};

const markets = instruments.map((item) => ({ ...item, ...marketMeta[item.title] }));

const MARKET_CYCLE_MS = 5000;

function MarketGlyph({ kind }: { kind: Glyph }) {
  return (
    <svg aria-hidden viewBox="0 0 160 160" className="size-full">
      <circle cx="80" cy="80" r="72" fill="#ede4fa" />
      <circle cx="80" cy="80" r="72" fill="none" stroke="#b088ee" strokeDasharray="3 7" />
      {kind === "fx" && (
        <g fontFamily="inherit" fontWeight="700" textAnchor="middle">
          <circle cx="64" cy="68" r="30" fill="#5f259e" />
          <text x="64" y="80" fontSize="32" fill="#fdce2a">$</text>
          <circle cx="98" cy="94" r="30" fill="#fdce2a" stroke="#ede4fa" strokeWidth="5" />
          <text x="98" y="106" fontSize="32" fill="#140822">€</text>
          <path d="M42 112c14 14 40 18 60 8" fill="none" stroke="#8547c2" strokeWidth="4" strokeLinecap="round" />
          <path d="m96 112 8 7-9 5" fill="none" stroke="#8547c2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === "indices" && (
        <g>
          {[60, 78, 70, 92, 106].map((h, i) => (
            <rect key={h} x={36 + i * 18} y={124 - h} width="12" height={h} rx="3" fill={i === 4 ? "#fdce2a" : "#5f259e"} opacity={i === 4 ? 1 : 0.55 + i * 0.1} />
          ))}
          <path d="M34 92 60 70l18 10 26-26 22-12" fill="none" stroke="#140822" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === "metals" && (
        <g strokeLinejoin="round">
          <path d="M34 118h44l-8-22H42z" fill="#d6a321" />
          <path d="M82 118h44l-8-22H90z" fill="#fdce2a" />
          <path d="M58 92h44l-8-22H66z" fill="#fde38a" stroke="#d6a321" strokeWidth="2" />
          <path d="M66 82h28" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <path d="M112 44l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#8547c2" />
        </g>
      )}
      {kind === "energies" && (
        <g>
          <path d="M60 34s24 26 24 46a24 24 0 0 1-48 0c0-20 24-46 24-46Z" fill="#5f259e" />
          <path d="M52 82a10 10 0 0 0 10 10" fill="none" stroke="#d4b3f5" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M108 62c10 12 20 24 20 40a22 22 0 0 1-44 0c0-12 8-20 12-30 4 8 8 10 12 10 0-8 0-14 0-20Z" fill="#fdce2a" />
          <path d="M106 100c4 4 6 8 6 12a6 6 0 0 1-12 0c0-4 2-8 6-12Z" fill="#fff6d1" />
        </g>
      )}
      {kind === "futures" && (
        <g>
          <rect x="36" y="42" width="88" height="80" rx="12" fill="#fff" stroke="#5f259e" strokeWidth="3.5" />
          <path d="M36 62h88" stroke="#5f259e" strokeWidth="3.5" />
          <path d="M58 34v16m44-16v16" stroke="#5f259e" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 106 66 90l12 8 26-24" fill="none" stroke="#fdce2a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="104" cy="74" r="5" fill="#140822" />
        </g>
      )}
      {kind === "crypto" && (
        <g fontWeight="700" textAnchor="middle">
          <circle cx="80" cy="80" r="40" fill="#fdce2a" />
          <circle cx="80" cy="80" r="31" fill="none" stroke="#d6a321" strokeWidth="3" />
          <text x="80" y="94" fontSize="40" fill="#140822">₿</text>
          <path d="M28 46h14M24 58h10M122 104h12M118 116h14" stroke="#8547c2" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function MarketIndex() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const market = markets[active];

  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % markets.length), MARKET_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [autoplay]);

  const pick = (index: number) => {
    setAutoplay(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const back = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!forward && !back) return;
    event.preventDefault();
    const target = (active + (forward ? 1 : -1) + markets.length) % markets.length;
    pick(target);
    document.getElementById(`market-tab-${target}`)?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] lg:gap-12">
      <div
        role="tablist"
        aria-label="Markets"
        onKeyDown={onKeyDown}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-line lg:px-0"
      >
        {markets.map((m, i) => {
          const selected = i === active;
          return (
            <button
              key={m.title}
              id={`market-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="market-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => pick(i)}
              className={`relative flex min-h-11 shrink-0 items-center gap-4 rounded-full border px-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 lg:min-h-0 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:px-1 lg:py-5 ${
                selected ? "border-brand-950 bg-brand-950 text-white lg:text-brand-700" : "border-line bg-white text-ink/70 hover:text-ink"
              }`}
            >
              <span aria-hidden className={`hidden size-2.5 shrink-0 rounded-full transition lg:block ${selected ? "scale-125 bg-gold-400" : "bg-ink/15"}`} />
              <span className="font-display text-sm font-semibold whitespace-nowrap lg:text-[1.65rem] lg:tracking-tight">{m.title}</span>
              <span aria-hidden className={`ml-auto hidden text-lg transition lg:block ${selected ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}>
                →
              </span>
              {selected && autoplay && (
                <span
                  key={active}
                  aria-hidden
                  className="absolute bottom-[-1px] left-0 hidden h-0.5 w-full origin-left bg-brand-700 motion-reduce:hidden lg:block"
                  style={{ animation: `row-progress ${MARKET_CYCLE_MS}ms linear both` }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id="market-panel"
        role="tabpanel"
        aria-labelledby={`market-tab-${active}`}
        className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-[linear-gradient(160deg,#f6f0fd_0%,#ffffff_60%)] p-7 shadow-[0_40px_80px_-50px_rgb(61_23_102/0.55)] sm:p-10"
      >
        <div aria-hidden className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(253_206_42/0.25),transparent)]" />
        <div key={market.title} className="animate-pass-in motion-reduce:animate-none">
          <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.24em] text-brand-700 uppercase">True STP market</p>
              <h3 className="mt-3 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">{market.title}</h3>
            </div>
            <div className="size-28 shrink-0 sm:size-36">
              <MarketGlyph kind={market.glyph} />
            </div>
          </div>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{market.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {market.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-brand-700/20 bg-white px-3 py-1.5 text-xs font-semibold text-brand-800">
                {tag}
              </li>
            ))}
          </ul>
          {market.stat && (
            <p className="mt-7 flex items-baseline gap-2 border-t border-line pt-6">
              <span className="font-display text-4xl font-semibold tracking-tight text-ink">{market.stat[0]}</span>
              <span className="font-serif text-lg text-brand-700 italic">{market.stat[1]}</span>
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink href={market.href}>Explore {market.short}</PillLink>
            <GhostLink href={links.register} tone="light">
              Open Live Account
            </GhostLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Scratch & Win ---------- */

// Promo facts, straight from the offer copy.
const scratchFacts = [
  { value: "$50", label: "Credit up to" },
  { value: "2× Daily", label: "8 AM & 8 PM" },
  { value: "$0", label: "Deposit needed" },
];

const SunIcon = (
  <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = (
  <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);

type ScratchDrop = {
  time: string;
  label: string;
  icon: ReactNode;
  /** Foil gradient stops, light to dark. */
  foil: [string, string, string];
  ink: string;
  tilt: string;
};

const scratchDrops: ScratchDrop[] = [
  { time: "8 AM", label: "Morning card", icon: SunIcon, foil: ["#fff3bf", "#fdce2a", "#d99a00"], ink: "#22103a", tilt: "sm:-rotate-3 sm:-translate-y-5" },
  { time: "8 PM", label: "Evening card", icon: MoonIcon, foil: ["#d4b3f5", "#8547c2", "#3d1766"], ink: "#fdce2a", tilt: "sm:rotate-3 sm:translate-y-5" },
];

const BRUSH_RADIUS = 22;
const REVEAL_AT = 0.45;
const SPARK_COLORS = ["#fdce2a", "#ffffff", "#d4b3f5"];
const sparks = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const distance = 80 + (i % 3) * 28;
  return { dx: Math.round(Math.cos(angle) * distance), dy: Math.round(Math.sin(angle) * distance), color: SPARK_COLORS[i % 3] };
});

function paintFoil(canvas: HTMLCanvasElement, foil: ScratchDrop["foil"], ink: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  const ratio = width / canvas.clientWidth;

  ctx.globalCompositeOperation = "source-over";
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, foil[0]);
  gradient.addColorStop(0.5, foil[1]);
  gradient.addColorStop(1, foil[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgb(255 255 255 / 0.16)";
  ctx.lineWidth = ratio;
  for (let x = -height; x < width; x += 8 * ratio) {
    ctx.beginPath();
    ctx.moveTo(x, height);
    ctx.lineTo(x + height, 0);
    ctx.stroke();
  }

  ctx.fillStyle = "rgb(255 255 255 / 0.6)";
  for (let i = 0; i < 90; i += 1) {
    ctx.fillRect(Math.random() * width, Math.random() * height, 1.6 * ratio, 1.6 * ratio);
  }

  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${12 * ratio}px ${getComputedStyle(canvas).fontFamily}`;
  ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 + 40 * ratio);
}

function ScratchTicket({ time, label, icon, foil, ink, tilt }: ScratchDrop) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coinRef = useRef<HTMLSpanElement>(null);
  const prizeRef = useRef<HTMLParagraphElement>(null);
  const sparksRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const strokeCount = useRef(0);
  const revealedRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [touched, setTouched] = useState(false);

  // Repaint the foil whenever the card is covered again or resized (resizing a canvas wipes it).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const paint = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      paintFoil(canvas, foil, ink);
    };
    paint();
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [revealed, foil, ink]);

  useEffect(() => {
    const coin = coinRef.current;
    if (!coin || reduced) return;
    const wiggle = coin.animate(
      [
        { transform: "translateX(-26px) rotate(-14deg)" },
        { transform: "translateX(26px) rotate(14deg)" },
      ],
      { duration: 1300, direction: "alternate", iterations: Infinity, easing: "ease-in-out" },
    );
    return () => wiggle.cancel();
  }, [reduced]);

  const celebrate = () => {
    if (reduced) return;
    prizeRef.current?.animate([{ transform: "scale(0.6)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], {
      duration: 650,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
    Array.from(sparksRef.current?.children ?? []).forEach((spark, i) => {
      const { dx, dy } = sparks[i];
      spark.animate(
        [
          { transform: "translate(-50%, -50%) scale(0)", opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1)`, opacity: 0 },
        ],
        { duration: 900, delay: i * 12, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    });
  };

  const reveal = () => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    celebrate();
  };

  const cover = () => {
    revealedRef.current = false;
    strokeCount.current = 0;
    setTouched(false);
    setRevealed(false);
  };

  const checkCleared = (canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx || !canvas.width) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let sampled = 0;
    for (let i = 3; i < data.length; i += 4 * 23) {
      sampled += 1;
      if (data[i] < 128) cleared += 1;
    }
    if (cleared / sampled >= REVEAL_AT) reveal();
  };

  const scratchAt = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = canvas.width / rect.width;
    const point = { x: (event.clientX - rect.left) * ratio, y: (event.clientY - rect.top) * ratio };
    const from = lastPoint.current ?? { x: point.x - 0.1, y: point.y };
    ctx.globalCompositeOperation = "destination-out";
    // destination-out erases by the stroke's alpha, so the brush must be fully opaque.
    ctx.strokeStyle = "#000";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH_RADIUS * 2 * ratio;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastPoint.current = point;
    strokeCount.current += 1;
    if (strokeCount.current % 12 === 0) checkCleared(canvas);
  };

  const resetTilt = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
    if (sheenRef.current) sheenRef.current.style.opacity = "0";
  };

  const handleTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || dragging.current || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    if (cardRef.current) cardRef.current.style.transform = `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg)`;
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.backgroundPosition = `${(50 - px * 120).toFixed(1)}% 0`;
    }
  };

  return (
    <div onPointerMove={handleTilt} onPointerLeave={resetTilt} className={`w-full transition duration-500 sm:hover:translate-y-0 sm:hover:rotate-0 ${tilt}`}>
      <div
        ref={cardRef}
        className="relative rounded-[1.6rem] bg-[#f7f2ff] p-3 text-ink shadow-[0_40px_70px_-30px_rgb(0_0_0/0.85)] transition-transform duration-300 ease-out select-none"
      >
        <div className="flex items-center justify-between px-2 pt-1 pb-3">
          <span className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-brand-700 uppercase">
            {icon}
            {label}
          </span>
          <span className="rounded-full bg-brand-700 px-2.5 py-1 text-[11px] font-bold text-gold-400">{time}</span>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_45%,#8547c2,#3d1766_75%)]">
          <div
            aria-hidden
            className="h2d-aurora absolute -inset-1/2"
            style={{ background: "repeating-conic-gradient(from 0deg, rgb(253 206 42 / 0.14) 0 9deg, transparent 9deg 18deg)" }}
          />
          <div className="absolute inset-0 grid place-content-center text-center text-white">
            <p className="text-[10px] font-medium tracking-[0.22em] text-white/65 uppercase">Win up to</p>
            <p ref={prizeRef} className="font-display text-5xl font-semibold text-gold-400 drop-shadow-[0_0_24px_rgb(253_206_42/0.55)]">
              $50
            </p>
            <p className="mt-1 text-xs text-white/75">free trading credit</p>
            <a
              href={links.scratchAndWin}
              tabIndex={revealed ? 0 : -1}
              className="mx-auto mt-3 inline-flex min-h-9 items-center rounded-full bg-gold-400 px-4 text-xs font-bold text-brand-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              Claim your card
            </a>
          </div>
          <div ref={sparksRef} aria-hidden className="pointer-events-none absolute inset-0">
            {sparks.map((spark, i) => (
              <span key={i} className="absolute top-1/2 left-1/2 size-2 rounded-full opacity-0" style={{ background: spark.color }} />
            ))}
          </div>

          <canvas
            ref={canvasRef}
            aria-hidden
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              dragging.current = true;
              lastPoint.current = null;
              resetTilt();
              setTouched(true);
              scratchAt(event);
            }}
            onPointerMove={(event) => {
              if (dragging.current) scratchAt(event);
            }}
            onPointerUp={(event) => {
              dragging.current = false;
              lastPoint.current = null;
              checkCleared(event.currentTarget);
            }}
            onPointerCancel={() => {
              dragging.current = false;
              lastPoint.current = null;
            }}
            className={`absolute inset-0 size-full cursor-grab touch-none transition-opacity duration-500 active:cursor-grabbing ${
              revealed ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          />
          {!revealed && (
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 overflow-hidden">
              <div className="h2d-sweep h-full w-full -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
            </div>
          )}
          <span
            ref={coinRef}
            aria-hidden
            className={`pointer-events-none absolute top-[38%] left-1/2 -ml-6 grid size-12 place-items-center rounded-full border-2 border-white/70 bg-[radial-gradient(circle_at_35%_30%,#fff6cf,#fdce2a_45%,#c98a00)] font-display text-lg font-bold text-brand-950 shadow-[0_10px_20px_-8px_rgb(0_0_0/0.6)] transition-opacity duration-300 ${
              touched || revealed ? "opacity-0" : "opacity-100"
            }`}
          >
            p
          </span>
        </div>

        <div aria-hidden className="relative my-3 h-px">
          <span className="absolute inset-x-3 top-0 border-t-2 border-dashed border-brand-700/20" />
          <span className="absolute top-1/2 -left-6 size-6 -translate-y-1/2 rounded-full bg-brand-800" />
          <span className="absolute top-1/2 -right-6 size-6 -translate-y-1/2 rounded-full bg-brand-800" />
        </div>

        <div className="flex items-center justify-between gap-3 px-2 pb-1">
          <p className="text-xs leading-tight text-ink/60">
            Drops daily
            <span className="block font-semibold text-ink">No deposit needed</span>
          </p>
          <button
            type="button"
            aria-pressed={revealed}
            onClick={revealed ? cover : reveal}
            className="inline-flex min-h-11 items-center rounded-full bg-brand-700 px-5 text-sm font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            {revealed ? "Cover again" : "Reveal"}
          </button>
        </div>

        <div
          ref={sheenRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[1.6rem] opacity-0 mix-blend-overlay transition-opacity duration-300"
          style={{
            background: "linear-gradient(105deg, transparent 30%, rgb(255 255 255 / 0.7) 45%, rgb(212 179 245 / 0.6) 52%, rgb(253 206 42 / 0.5) 58%, transparent 72%) 50% 0 / 250% 100%",
          }}
        />
      </div>
    </div>
  );
}

/** Sun-to-moon arc behind the two tickets: one card at 8 AM, one at 8 PM. */
function DayArc() {
  const reduced = useReducedMotion();
  return (
    <svg aria-hidden viewBox="0 0 600 220" className="absolute inset-x-0 -top-14 -z-10 hidden w-full overflow-visible sm:block">
      <path id="h2s-day-arc" d="M40 210A260 180 0 0 1 560 210" fill="none" stroke="#fdce2a" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 9" className="h2d-dash" />
      <circle cx="40" cy="210" r="7" fill="#fdce2a" />
      <circle cx="560" cy="210" r="7" fill="#b088ee" />
      {!reduced && (
        <circle r="5" fill="#ffffff">
          <animateMotion dur="7s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear">
            <mpath href="#h2s-day-arc" />
          </animateMotion>
          <animate attributeName="fill" values="#fdce2a;#d4b3f5;#fdce2a" dur="7s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
}

export function Home2ScratchWin() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-[#2a0f50] py-20 text-white lg:py-28">
      <DarkGlow />
      <div className={container}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <Reveal className="flex flex-col items-start">
            <Eyebrow>Scratch &amp; Win</Eyebrow>
            <span className="mt-6 inline-flex rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-400">
              Lucky Promotion · No Deposit · Daily Credit
            </span>
            <Title className="mt-5">
              2 Free Cards Every Day!
              <span className="mt-2 block">
                Scratch &amp; Win <Accent>Trading Credit.</Accent>
              </span>
            </Title>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
              Scratch &amp; win up to $50 free trading credit daily at 8 AM &amp; 8 PM. No deposit required start trading before you fund your account!
            </p>
            <dl className="mt-8 grid w-full max-w-lg grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
              {scratchFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end gap-1 px-3 py-4 sm:px-5">
                  <dt className="text-xs text-white/65 sm:text-sm">{fact.label}</dt>
                  <dd className="font-display text-xl font-semibold whitespace-nowrap text-gold-400 sm:text-2xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <PillLink href={links.scratchAndWin}>Start Scratching Now</PillLink>
              <GhostLink href={links.scratchTerms}>View T&amp;C</GhostLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative grid justify-items-center gap-6 py-6 sm:grid-cols-2 sm:gap-6">
              <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[34rem] max-w-full -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(253_206_42/0.2),transparent)]" />
              <DayArc />
              {scratchDrops.map((drop) => (
                <div key={drop.time} className="w-full max-w-[19rem]">
                  <ScratchTicket {...drop} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Trade & Win ---------- */

const rewardFlow = ["Trade lots on your live account", "Hit a reward milestone", "Reward credited automatically"];

// Trips are the headline rewards, so they get the large tiles.
const prizeTiles = [...prizes]
  .sort((a, b) => Number(b.label.includes("lots")) - Number(a.label.includes("lots")))
  .map((prize, i) => {
    const [name, lots] = prize.label.split(" · ");
    return { ...prize, name, lots, span: i < 2 ? "col-span-2 row-span-2" : "" };
  });

export function Home2TradeWin() {
  const [focus, setFocus] = useState<string | null>(null);
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 py-20 text-white lg:py-28">
      <DarkGlow />
      <div className={container}>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
          <Reveal className="flex flex-col items-start">
            <Eyebrow>Trade &amp; Win</Eyebrow>
            <Title className="mt-5">
              Trade more. <Accent>Win more.</Accent>
            </Title>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Every lot you trade unlocks real rewards instant cash vouchers, Pipze merch, and fully-paid trips to Goa &amp; Thailand. Automatically credited as you hit each milestone.
            </p>
            <ol className="relative mt-9 space-y-5 border-l border-dashed border-gold-400/40 pl-7">
              {rewardFlow.map((step, i) => (
                <li key={step} className="relative text-base font-medium text-white/90">
                  <span
                    aria-hidden
                    className={`absolute top-1/2 -left-[2.15rem] size-3.5 -translate-y-1/2 rounded-full border-2 border-gold-400 ${i === rewardFlow.length - 1 ? "bg-gold-400" : "bg-brand-950"}`}
                  />
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <PillLink href={links.tradeAndWinStart}>Get Started Now</PillLink>
              <GhostLink href={links.tradeAndWin}>See all rewards</GhostLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ul className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-4 sm:gap-4">
              {prizeTiles.map((prize) => {
                const big = prize.span.includes("row-span-2");
                const dimmed = focus !== null && focus !== prize.label;
                return (
                  <li
                    key={prize.label}
                    tabIndex={0}
                    onMouseEnter={() => setFocus(prize.label)}
                    onMouseLeave={() => setFocus(null)}
                    onFocus={() => setFocus(prize.label)}
                    onBlur={() => setFocus(null)}
                    className={`group relative isolate flex overflow-hidden rounded-[1.4rem] border border-white/10 bg-[linear-gradient(160deg,#3d1766,#22103a)] p-4 transition duration-300 outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${prize.span} ${
                      dimmed ? "opacity-50" : "opacity-100"
                    } ${prize.lots ? "ring-1 ring-gold-400/30" : ""}`}
                  >
                    <PrizeArt
                      art={prize.art}
                      className={`absolute -z-10 transition duration-500 group-hover:scale-105 ${big ? "inset-x-6 top-4 bottom-20 m-auto max-h-[70%]" : "top-3 right-3 size-20 sm:size-24"}`}
                    />
                    <div className="mt-auto">
                      {prize.lots && (
                        <span className="mb-2 inline-flex rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-bold text-ink">{prize.lots}</span>
                      )}
                      <p className={`font-display font-semibold text-white ${big ? "text-2xl sm:text-3xl" : "text-base"}`}>{prize.name}</p>
                      {prize.lots && <p className="mt-0.5 text-xs text-white/65">Fully-paid trip</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

// Same topic grouping of the real pipze.com questions as the main home page FAQ.
const faqCategories = [
  { label: "Accounts", questions: ["What is a Forex Trading Account?", "How do I open a trading account with PIPZE?", "What is the minimum deposit required to start trading?"] },
  { label: "Platforms", questions: ["What platforms can I use to trade?", "Can I trade on mobile?", "What instruments can I trade on PIPZE?"] },
  { label: "Trading", questions: ["What are spreads and how do they work?", "What is leverage and how does it work?", "What are the trading hours?"] },
  { label: "Funds & Safety", questions: ["Is my money safe with PIPZE?", "How do I withdraw funds from my trading account?", "What are the fees for withdrawing funds?"] },
  { label: "Support", questions: ["Do you offer educational resources for beginners?", "Do you offer customer support?"] },
];

// Tinted light band: Security of Funds above is dark and Start Trading below is white with a purple card.
export function Home2Faq() {
  const [active, setActive] = useState(0);
  const items = overviewFaqs.filter((item) => faqCategories[active].questions.includes(item.q));
  const [openQuestion, setOpenQuestion] = useState<string | null>(items[0]?.q ?? null);

  function selectCategory(index: number) {
    setActive(index);
    setOpenQuestion(faqCategories[index].questions[0]);
  }

  return (
    <section className="relative isolate overflow-hidden bg-[#f4effa] py-20 text-ink lg:py-28">
      <LightGrid />
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-2xl">
            <Eyebrow tone="light">FAQ</Eyebrow>
            <Title tone="light" className="mt-5">
              Frequently Asked <Accent tone="light">Questions.</Accent>
            </Title>
            <p className="mt-5 text-lg leading-relaxed text-muted">Quick answers about accounts, platforms, trading and your funds.</p>
          </Reveal>
          <Reveal delay={120}>
            <PillLink href={links.faq}>View all FAQs</PillLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-14">
          <div role="tablist" aria-label="FAQ categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
            {faqCategories.map((category, i) => {
              const selected = i === active;
              return (
                <button
                  key={category.label}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="home2-faq-panel"
                  onClick={() => selectCategory(i)}
                  className={`flex min-h-11 shrink-0 items-center justify-between gap-4 rounded-full border px-5 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 lg:min-h-13 ${
                    selected ? "border-brand-950 bg-brand-950 text-white" : "border-ink/10 bg-white text-ink/75 hover:border-brand-700/40 hover:text-ink"
                  }`}
                >
                  {category.label}
                  <span className={`text-xs ${selected ? "text-gold-400" : "text-muted"}`}>{category.questions.length}</span>
                </button>
              );
            })}
          </div>

          <div id="home2-faq-panel" role="tabpanel" className="border-t border-ink/10">
            {items.map((item, i) => {
              const isOpen = openQuestion === item.q;
              const answerId = `home2-faq-answer-${active}-${i}`;
              return (
                <div key={item.q} className="border-b border-ink/10">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold text-ink transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 sm:text-xl"
                    >
                      {item.q}
                      <span
                        aria-hidden
                        className={`grid size-10 shrink-0 place-items-center rounded-full border transition duration-300 ${
                          isOpen ? "rotate-45 border-gold-400 bg-gold-400 text-brand-950" : "border-ink/15 bg-white text-brand-700"
                        }`}
                      >
                        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M8 3v10M3 8h10" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  {/* 0fr -> 1fr grid rows animate to the answer's real height without measuring it. */}
                  <div
                    id={answerId}
                    role="region"
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pb-7 text-base leading-relaxed text-muted">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Live quotes ---------- */

const tabs: { key: QuoteCategory; label: string }[] = [
  { key: "currency", label: "Currency" },
  { key: "metals", label: "Metals" },
  { key: "indices", label: "Global Indices" },
  { key: "shares", label: "Shares" },
];

const COLLAPSED_ROWS = 6;

function spreadTone(spread: number) {
  if (spread <= 5) return "bg-emerald-50 text-emerald-700";
  if (spread <= 15) return "bg-amber-50 text-amber-700";
  return "bg-rose-50 text-rose-700";
}

export function Home2LiveQuotes() {
  const { quotes, status } = useMarketData();
  const [active, setActive] = useState<QuoteCategory>("currency");
  const [expanded, setExpanded] = useState(false);
  const rows = quotes.filter((q) => q.category === active);
  const visibleRows = expanded ? rows : rows.slice(0, COLLAPSED_ROWS);

  const statusLabel = status === "connected" ? "Live market data connected" : status === "connecting" ? "Connecting to live market data..." : "Disconnected from live data";
  const statusDot = status === "connected" ? "animate-pulse bg-emerald-500" : status === "connecting" ? "bg-amber-400" : "bg-rose-500";

  return (
    <section id="live-quote" className="relative isolate overflow-hidden bg-surface-muted py-20 lg:py-28">
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <Reveal>
            <Eyebrow tone="light">Live Rates</Eyebrow>
            <Title tone="light" className="mt-5">
              Live Quotes With <Accent tone="light">Guaranteed Lowest Spread</Accent>.
            </Title>
          </Reveal>
          <Reveal delay={120}>
            <p className="font-display text-lg font-semibold text-ink">Empowering Traders Worldwide</p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Trade some of the most popular instruments with spread starting as low as 0.0 pips. We ensure transparent transactions, swift execution, and the reliable support you need
              to become a successful forex trader.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-12">
          <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_30px_60px_-40px_rgb(61_23_102/0.45)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-3 sm:p-4">
              <div role="tablist" aria-label="Market category" className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-surface-muted p-1">
                {tabs.map((tab) => {
                  const selected = tab.key === active;
                  const count = quotes.filter((q) => q.category === tab.key).length;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => {
                        setActive(tab.key);
                        setExpanded(false);
                      }}
                      className={`flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
                        selected ? "bg-brand-950 text-white" : "text-muted hover:text-ink"
                      }`}
                    >
                      {tab.label}
                      {count > 0 && <span className={`text-xs font-medium tabular-nums ${selected ? "text-gold-400" : "text-muted"}`}>{count}</span>}
                    </button>
                  );
                })}
              </div>
              <p className="flex items-center gap-2 px-2 text-xs font-medium text-muted">
                <span className={`size-2 rounded-full ${statusDot}`} />
                {statusLabel}
              </p>
            </div>

            <div className="hidden grid-cols-[minmax(0,1.6fr)_1fr_1fr_5rem_7rem] gap-4 border-b border-line px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase sm:grid">
              <span>Instrument</span>
              <span>Bid</span>
              <span>Ask</span>
              <span>Spread</span>
              <span className="sr-only">Trade</span>
            </div>

            <ul className={`divide-y divide-line ${expanded ? "max-h-[34rem] overflow-y-auto" : ""}`}>
              {rows.length === 0
                ? Array.from({ length: COLLAPSED_ROWS }, (_, i) => <li key={i} className="h-[4.5rem] animate-pulse bg-surface-muted/70" />)
                : visibleRows.map((q) => {
                    const flash = q.direction === "up" ? "animate-flash-up" : q.direction === "down" ? "animate-flash-down" : "";
                    const bidTone = q.direction === "up" ? "text-up" : q.direction === "down" ? "text-down" : "text-ink";
                    const spreadChip = (
                      <span className={`inline-flex min-w-10 justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${spreadTone(q.spread)}`} title="Spread (points)">
                        {q.spread}
                      </span>
                    );
                    return (
                      <li
                        key={q.symbol}
                        className="grid grid-cols-2 items-center gap-3 px-4 py-4 transition hover:bg-surface-muted/60 sm:grid-cols-[minmax(0,1.6fr)_1fr_1fr_5rem_7rem] sm:gap-4 sm:px-6"
                      >
                        <div className="col-span-2 flex min-w-0 items-center gap-3 sm:col-span-1">
                          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-950 text-[10px] font-bold text-gold-400">{q.symbol.slice(0, 3)}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-semibold text-ink">{q.name}</span>
                            <span className="block truncate text-xs text-muted">{q.symbol}</span>
                          </span>
                          <span className="sm:hidden">{spreadChip}</span>
                        </div>
                        <span key={`bid-${q.tick}`} className={`rounded-lg bg-surface-muted px-3 py-2 sm:bg-transparent sm:px-2 sm:py-1 ${flash}`}>
                          <span className="block text-[11px] text-muted sm:hidden">Bid</span>
                          <span className={`block font-mono text-sm font-semibold tabular-nums ${bidTone}`}>{q.bid.toFixed(q.digits)}</span>
                        </span>
                        <span key={`ask-${q.tick}`} className={`rounded-lg bg-surface-muted px-3 py-2 sm:bg-transparent sm:px-2 sm:py-1 ${flash}`}>
                          <span className="block text-[11px] text-muted sm:hidden">Ask</span>
                          <span className="block font-mono text-sm font-semibold text-ink tabular-nums">{q.ask.toFixed(q.digits)}</span>
                        </span>
                        <span className="hidden sm:block">{spreadChip}</span>
                        <a
                          href={links.login}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="col-span-2 inline-flex min-h-10 items-center justify-center rounded-full border border-line text-xs font-bold tracking-wide text-brand-700 transition hover:border-brand-700 hover:bg-brand-700 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-700 sm:col-span-1"
                        >
                          TRADE
                        </a>
                      </li>
                    );
                  })}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-4 sm:px-6">
              <p className="max-w-md text-xs leading-relaxed text-muted">Prices are streamed live from the Pipze trading server and are indicative only.</p>
              <div className="flex flex-wrap gap-3">
                {rows.length > COLLAPSED_ROWS && (
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setExpanded((open) => !open)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-5 text-sm font-semibold text-ink transition hover:border-brand-700 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                  >
                    {expanded ? "Show less" : `View more (${rows.length})`}
                    <svg aria-hidden viewBox="0 0 16 16" className={`size-3.5 transition ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                )}
                <a
                  href={links.register}
                  className="inline-flex min-h-11 items-center rounded-full bg-brand-950 px-5 text-sm font-semibold text-white transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                >
                  Open Live Account
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
