"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { FlowRibbons } from "./FlowRibbons";

const REVEAL_AT = 0.5;
const BRUSH_RADIUS = 22;
const AUTO_SCRATCH_MS = 2400;
const AUTO_SCRATCH_ROWS = 6;

const drops = [
  { id: "am", time: "8 AM", hour: 8, name: "Morning" },
  { id: "pm", time: "8 PM", hour: 20, name: "Evening" },
] as const;
type DropId = (typeof drops)[number]["id"];

// Promo facts, straight from the offer copy.
const facts = [
  { value: "$50", label: "max credit" },
  { value: "2", label: "free cards a day" },
  { value: "$0", label: "deposit needed" },
];

const confettiColors = ["bg-gold-400", "bg-brand-500", "bg-[#b088ee]", "bg-white"];
const confetti = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const distance = 110 + (i % 3) * 40;
  return {
    tx: `${Math.round(Math.cos(angle) * distance)}px`,
    ty: `${Math.round(Math.sin(angle) * distance)}px`,
    rot: `${i * 53}deg`,
    color: confettiColors[i % confettiColors.length],
    round: i % 2 === 0,
  };
});

type Point = { x: number; y: number };
type Flake = { x: number; y: number; vx: number; vy: number; size: number; spin: number; life: number; color: string };

const FLAKE_COLORS = ["#fdce2a", "#f5b800", "#fff3c4", "#c99a06"];

function GiftIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

function SunIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function Coin({ className }: { className: string }) {
  return (
    <span aria-hidden className={`grid place-items-center rounded-full bg-gradient-to-br from-white via-gold-300 to-gold-500 font-display leading-none font-extrabold text-brand-800 shadow-[0_10px_20px_rgb(0_0_0/0.35),inset_0_-3px_0_rgb(166_122_5/0.6)] ring-2 ring-white/80 ${className}`}>
      $
    </span>
  );
}

// Gold holographic foil: metallic gradient, a lilac holo band, fine grain, sparkles, a "$" pattern and the call to scratch.
function paintFoil(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  const font = getComputedStyle(document.body).fontFamily;

  const metal = ctx.createLinearGradient(0, 0, w, h);
  metal.addColorStop(0, "#c8920a");
  metal.addColorStop(0.3, "#fdce2a");
  metal.addColorStop(0.5, "#fff3c4");
  metal.addColorStop(0.7, "#fdce2a");
  metal.addColorStop(1, "#b98207");
  ctx.fillStyle = metal;
  ctx.fillRect(0, 0, w, h);

  const holo = ctx.createLinearGradient(0, h, w, 0);
  holo.addColorStop(0, "rgb(176 136 238 / 0)");
  holo.addColorStop(0.5, "rgb(176 136 238 / 0.35)");
  holo.addColorStop(1, "rgb(176 136 238 / 0)");
  ctx.fillStyle = holo;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1;
  for (let x = -h; x < w; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.lineTo(x + h, 0);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 60; i += 1) {
    ctx.globalAlpha = 0.4 + (i % 4) * 0.15;
    ctx.beginPath();
    ctx.arc((i * 97) % w, (i * 53) % h, 0.6 + (i % 3) * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = "#3d1766";
  ctx.font = `800 14px ${font}`;
  ctx.textAlign = "center";
  for (let row = 0, y = 26; y < h; row += 1, y += 34) {
    for (let x = row % 2 ? 44 : 18; x < w; x += 52) ctx.fillText("$", x, y);
  }
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "rgb(61 23 102 / 0.4)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 6]);
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.restore();

  ctx.textAlign = "center";
  ctx.fillStyle = "#3d1766";
  ctx.font = `900 22px ${font}`;
  ctx.fillText("SCRATCH TO WIN", w / 2, h / 2 - 4);
  ctx.fillStyle = "#5f259e";
  ctx.font = `600 13px ${font}`;
  ctx.fillText("Free trading credit inside", w / 2, h / 2 + 18);
}

function scratchLine(canvas: HTMLCanvasElement, from: Point, to: Point) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineCap = "round";
  ctx.lineWidth = BRUSH_RADIUS * 2;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
}

function clearedFraction(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !canvas.width || !canvas.height) return 0;
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const stride = 4 * 24;
  let cleared = 0;
  let total = 0;
  for (let i = 3; i < data.length; i += stride) {
    total += 1;
    if (data[i] === 0) cleared += 1;
  }
  return total ? cleared / total : 0;
}

// Foil shavings: fall with gravity, spin and fade. Coordinates are CSS px; the canvas is drawn at device ratio.
function drawFlakes(canvas: HTMLCanvasElement, flakes: Flake[]) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const ratio = canvas.width / (canvas.clientWidth || 1);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const f of flakes) {
    f.vy += 0.35;
    f.x += f.vx;
    f.y += f.vy;
    f.spin += f.vx * 0.08;
    f.life -= 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, f.life / 25));
    ctx.translate(f.x * ratio, f.y * ratio);
    ctx.rotate(f.spin);
    ctx.fillStyle = f.color;
    ctx.fillRect((-f.size * ratio) / 2, (-f.size * ratio) / 4, f.size * ratio, (f.size * ratio) / 2);
    ctx.restore();
  }
}

// Current time, set after mount so server and client markup match.
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);
  return now;
}

function formatWait(minutes: number) {
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

const DAY = 24 * 60;
const AM_OPEN = drops[0].hour * 60;
const PM_OPEN = drops[1].hour * 60;

// The morning card is live 8 AM–8 PM, the evening card 8 PM–8 AM.
function liveDropAt(minutes: number): DropId {
  return minutes >= AM_OPEN && minutes < PM_OPEN ? "am" : "pm";
}

const minutesUntil = (target: number, now: number) => (target - now + DAY) % DAY || DAY;

// Notched ticket edges so each drop reads as a tear-off coupon.
const TICKET_MASK =
  "[mask:radial-gradient(circle_at_left,transparent_11px,black_12px)_left/51%_100%_no-repeat,radial-gradient(circle_at_right,transparent_11px,black_12px)_right/51%_100%_no-repeat]";

// The two daily drops as tear-off tickets; the live one glows gold and counts down to its close.
function DropTickets() {
  const now = useNow();
  const nowMinutes = now ? now.getHours() * 60 + now.getMinutes() : null;
  const liveId = nowMinutes === null ? null : liveDropAt(nowMinutes);

  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      {drops.map((d) => {
        const isNext = d.id === liveId;
        let status = "Daily drop";
        if (nowMinutes !== null) {
          const closesAt = d.id === "am" ? PM_OPEN : AM_OPEN;
          status = isNext ? `Live now · closes in ${formatWait(minutesUntil(closesAt, nowMinutes))}` : `Opens in ${formatWait(minutesUntil(d.hour * 60, nowMinutes))}`;
        }
        return (
          <div
            key={d.id}
            className={`relative flex items-stretch overflow-hidden rounded-2xl ${TICKET_MASK} ${
              isNext ? "bg-[linear-gradient(120deg,#fdce2a_0%,#fff3c4_50%,#f5b800_100%)] text-brand-950" : "bg-white/[0.07] text-white ring-1 ring-white/10 ring-inset"
            }`}
          >
            {isNext && <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/70 to-transparent motion-reduce:hidden" />}
            <div className="relative grid w-16 shrink-0 place-items-center">
              <span className={`grid size-10 place-items-center rounded-full ${isNext ? "bg-brand-800 text-gold-400" : "bg-gold-400/15 text-gold-400"}`}>
                {d.id === "am" ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
              </span>
            </div>
            <span aria-hidden className={`my-3 border-l-2 border-dashed ${isNext ? "border-brand-800/30" : "border-white/15"}`} />
            <div className="relative flex min-w-0 flex-col justify-center py-3.5 pr-5 pl-4">
              <span className={`text-[10px] font-bold tracking-[0.18em] uppercase ${isNext ? "text-brand-700" : "text-white/50"}`}>
                {d.name} card{isNext ? " · live" : ""}
              </span>
              <span className="font-display text-2xl leading-tight font-extrabold">{d.time}</span>
              <span className={`flex items-center gap-1.5 text-xs font-semibold ${isNext ? "text-brand-800" : "text-white/60"}`}>
                {isNext && <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-brand-700" />}
                {status}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// The Lucky Card: a gold holo foil you scratch with a finger or mouse (or tap to auto-scratch).
// Rotating gold frame, 3D tilt on hover, foil shavings, a shimmer and a demo coin before the first scratch,
// then a flash, sun-burst rays, a prize pop and confetti on reveal.
function LuckyCard() {
  const [drop, setDrop] = useState<DropId>("am");
  const [revealed, setRevealed] = useState(false);
  const [autoScratching, setAutoScratching] = useState(false);
  const [touched, setTouched] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const foilRef = useRef<HTMLCanvasElement>(null);
  const flakeRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<Point | null>(null);
  const moves = useRef(0);
  const frame = useRef(0);
  const flakeFrame = useRef(0);
  const flakes = useRef<Flake[]>([]);
  const coinRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // Until the visitor touches the card it scratches itself on a loop, so the effect is visible at a glance.
  const demo = useRef(true);
  const demoStep = useRef<() => void>(() => {});
  const [inView, setInView] = useState(false);

  // Open on whichever card is live right now (after mount, so server and client markup match).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const now = new Date();
      setDrop(liveDropAt(now.getHours() * 60 + now.getMinutes()));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const foil = foilRef.current;
    if (foil) paintFoil(foil);
    const layer = flakeRef.current;
    if (layer) {
      const ratio = window.devicePixelRatio || 1;
      layer.width = Math.round(layer.clientWidth * ratio);
      layer.height = Math.round(layer.clientHeight * ratio);
    }
  }, [drop]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      cancelAnimationFrame(flakeFrame.current);
    },
    [],
  );

  const spawnFlakes = useCallback((p: Point) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 3; i += 1) {
      flakes.current.push({
        x: p.x,
        y: p.y,
        vx: (Math.random() - 0.5) * 5,
        vy: -Math.random() * 3,
        size: 3 + Math.random() * 4,
        spin: Math.random() * 6,
        life: 40 + Math.random() * 20,
        color: FLAKE_COLORS[Math.floor(Math.random() * FLAKE_COLORS.length)],
      });
    }
    if (flakeFrame.current) return;
    function runFlakes() {
      const layer = flakeRef.current;
      if (!layer) {
        flakeFrame.current = 0;
        return;
      }
      flakes.current = flakes.current.filter((f) => f.life > 0 && f.y < layer.clientHeight + 20);
      drawFlakes(layer, flakes.current);
      flakeFrame.current = flakes.current.length ? requestAnimationFrame(runFlakes) : 0;
    }
    flakeFrame.current = requestAnimationFrame(runFlakes);
  }, []);

  const checkProgress = useCallback(() => {
    const foil = foilRef.current;
    if (!foil) return;
    const cleared = clearedFraction(foil);
    setProgress(Math.min(1, cleared / REVEAL_AT));
    if (cleared >= REVEAL_AT) setRevealed(true);
  }, []);

  const pointFrom = (e: ReactPointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealed || autoScratching) return;
    demo.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = pointFrom(e);
    lastPoint.current = p;
    setTouched(true);
    setTilt({ x: 0, y: 0 });
    scratchLine(e.currentTarget, p, p);
    spawnFlakes(p);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!lastPoint.current) return;
    const p = pointFrom(e);
    scratchLine(e.currentTarget, lastPoint.current, p);
    spawnFlakes(p);
    lastPoint.current = p;
    moves.current += 1;
    if (moves.current % 8 === 0) checkProgress();
  };

  const onPointerUp = () => {
    if (!lastPoint.current) return;
    lastPoint.current = null;
    checkProgress();
  };

  const autoScratch = (fromDemo = false) => {
    const foil = foilRef.current;
    if (!foil || revealed || autoScratching) return;
    if (!fromDemo) demo.current = false;
    setTouched(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      setRevealed(true);
      return;
    }
    setAutoScratching(true);
    const w = foil.clientWidth;
    const h = foil.clientHeight;
    // Zig-zag across the foil row by row, like a coin scratching.
    const along = (t: number): Point => {
      const seg = t * AUTO_SCRATCH_ROWS;
      const row = Math.min(AUTO_SCRATCH_ROWS - 1, Math.floor(seg));
      const f = seg - row;
      return { x: row % 2 === 0 ? f * w : (1 - f) * w, y: ((row + 0.5) / AUTO_SCRATCH_ROWS) * h };
    };
    const start = performance.now();
    let prev = along(0);
    const step = (time: number) => {
      const t = Math.min(1, (time - start) / AUTO_SCRATCH_MS);
      const p = along(t);
      scratchLine(foil, prev, p);
      spawnFlakes(p);
      if (coinRef.current) coinRef.current.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${Math.round(t * 540)}deg)`;
      prev = p;
      setProgress(t);
      if (t < 1) {
        frame.current = requestAnimationFrame(step);
        return;
      }
      setAutoScratching(false);
      setRevealed(true);
    };
    frame.current = requestAnimationFrame(step);
  };

  const resetCard = (id: DropId, byUser = true) => {
    if (autoScratching) return;
    if (byUser) demo.current = false;
    setRevealed(false);
    setTouched(false);
    setProgress(0);
    setDrop(id);
    if (id === drop && foilRef.current) paintFoil(foilRef.current);
  };

  const onTilt = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || lastPoint.current || autoScratching) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 10, y: -py * 8 });
  };

  useEffect(() => {
    demoStep.current = () => {
      if (!demo.current) return;
      if (revealed) resetCard(drop, false);
      else autoScratch(true);
    };
  });

  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  // Demo loop: scratch 1.2s after coming into view, show the prize for a few seconds, re-foil, repeat.
  useEffect(() => {
    if (!inView || autoScratching || !demo.current) return;
    const timer = window.setTimeout(() => demoStep.current(), revealed ? 3800 : 1200);
    return () => window.clearTimeout(timer);
  }, [inView, revealed, autoScratching]);

  const current = drops.find((d) => d.id === drop) ?? drops[0];
  const percent = Math.round(progress * 100);

  return (
    <div ref={cardRef} className="relative mx-auto w-full max-w-[25rem]">
      {/* Sun-burst rays and a gold glow behind the card. */}
      <span aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[38rem] -translate-1/2 animate-[tap-border_60s_linear_infinite] rounded-full bg-[repeating-conic-gradient(from_0deg,rgb(253_206_42/0.12)_0deg_7deg,transparent_7deg_20deg)] [mask-image:radial-gradient(closest-side,black,transparent)] motion-reduce:animate-none" />
      <span aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-80 -translate-1/2 rounded-full bg-gold-400/20 blur-3xl" />
      <Coin className="animate-float absolute top-10 -left-4 z-20 size-12 text-xl motion-reduce:animate-none sm:-left-10" />
      <Coin className="animate-float absolute -right-3 bottom-40 z-20 size-10 text-base [animation-delay:-3s] motion-reduce:animate-none sm:-right-8" />
      <Coin className="animate-float absolute -bottom-3 left-10 z-20 size-8 text-sm [animation-delay:-5s] motion-reduce:animate-none" />

      <div className="[perspective:1400px]" onPointerMove={onTilt} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
        <div
          className="relative overflow-hidden rounded-[2rem] p-[3px] shadow-[0_50px_100px_-40px_rgb(0_0_0/0.85)] transition-transform duration-300 ease-out"
          style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
        >
          {/* Rotating gold-and-purple light running round the frame. */}
          <span aria-hidden className="absolute top-1/2 left-1/2 size-[220%] -translate-1/2 animate-[tap-border_6s_linear_infinite] bg-[conic-gradient(from_0deg,#fdce2a,#8547c2,#fff3c4,#5f259e,#fdce2a)] motion-reduce:animate-none" />

          <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-10 place-items-center rounded-xl bg-gold-400 text-brand-950 shadow-[0_8px_20px_-8px_rgb(253_206_42/0.8)]">
                  <GiftIcon className="size-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-gold-400 uppercase">Pipze</p>
                  <p className="font-display text-lg leading-tight font-bold text-white">Lucky Card</p>
                </div>
              </div>
              <div role="group" aria-label="Choose a card" className="flex rounded-full bg-white/10 p-1 ring-1 ring-white/15">
                {drops.map((d) => {
                  const isActive = d.id === drop;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => resetCard(d.id)}
                      aria-pressed={isActive}
                      aria-label={`${d.name} card, ${d.time}`}
                      className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                        isActive ? "bg-gold-400 text-brand-950" : "text-white/70 hover:text-white"
                      }`}
                    >
                      {d.id === "am" ? <SunIcon className="size-3.5" /> : <MoonIcon className="size-3.5" />}
                      {d.time}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-gold-400/50">
              {/* Prize underneath the foil. */}
              <div className="absolute inset-0 grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#6e33b0_0%,#3d1766_60%,#22103a_100%)]">
                <span aria-hidden className="absolute top-1/2 left-1/2 size-[170%] -translate-1/2 animate-[tap-border_18s_linear_infinite] bg-[repeating-conic-gradient(from_0deg,rgb(253_206_42/0.2)_0deg_10deg,transparent_10deg_24deg)] motion-reduce:animate-none" />
                <div key={revealed ? "shown" : "hidden"} className={`relative flex flex-col items-center px-4 text-center ${revealed ? "animate-prize-pop" : ""}`}>
                  <Coin className="size-14 text-2xl" />
                  <p className="mt-3 text-[11px] font-bold tracking-[0.2em] text-gold-300 uppercase">Free trading credit</p>
                  <p className="font-display text-5xl leading-none font-extrabold text-white drop-shadow-[0_0_18px_rgb(253_206_42/0.5)]">$50</p>
                  <p className="mt-2 text-xs text-white/70">Up to $50 · no deposit needed</p>
                </div>
              </div>

              <canvas
                ref={foilRef}
                aria-hidden
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                className={`absolute inset-0 h-full w-full cursor-crosshair touch-none transition-opacity duration-500 ${revealed ? "pointer-events-none opacity-0" : "opacity-100"}`}
              />
              <canvas ref={flakeRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />

              {!touched && !revealed && (
                <>
                  <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                    <span className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/60 to-transparent motion-reduce:hidden" />
                  </span>
                  <span aria-hidden className="pointer-events-none absolute top-[70%] left-1/2 -ml-5 animate-scratch-hint motion-reduce:hidden">
                    <Coin className="size-10 text-lg" />
                  </span>
                </>
              )}

              {autoScratching && (
                <span ref={coinRef} aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 -mt-6 -ml-6 will-change-transform">
                  <Coin className="size-12 text-xl" />
                </span>
              )}
              {revealed && <span aria-hidden className="pointer-events-none absolute inset-0 animate-scratch-flash bg-white motion-reduce:hidden" />}
              {revealed &&
                confetti.map((piece) => (
                  <span
                    key={piece.rot}
                    aria-hidden
                    className={`pointer-events-none absolute top-1/2 left-1/2 animate-confetti motion-reduce:hidden ${piece.color} ${piece.round ? "size-2.5 rounded-full" : "h-3 w-1.5 rounded-sm"}`}
                    style={{ ["--tx" as string]: piece.tx, ["--ty" as string]: piece.ty, ["--rot" as string]: piece.rot }}
                  />
                ))}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500 transition-[width] duration-300" style={{ width: `${percent}%` }} />
              </div>
              <span className="shrink-0 text-xs font-semibold text-white/70">{revealed ? "Revealed!" : `${percent}% scratched`}</span>
            </div>

            <button
              type="button"
              onClick={revealed ? () => resetCard(drop) : () => autoScratch()}
              disabled={autoScratching}
              className={`relative mt-4 flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gold-400 text-sm font-bold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 disabled:opacity-80 ${
                autoScratching ? "" : "animate-tap-ring motion-reduce:animate-none"
              }`}
            >
              <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/70 to-transparent motion-reduce:hidden" />
              <span className="relative [perspective:200px]">
                <Coin className="size-7 animate-tap-coin text-sm motion-reduce:animate-none" />
              </span>
              <span className="relative">{revealed ? "Scratch again" : autoScratching ? "Scratching…" : "Tap to scratch"}</span>
              {!revealed && !autoScratching && (
                <span aria-hidden className="relative flex text-base leading-none">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="animate-tap-chevron motion-reduce:animate-none" style={{ animationDelay: `${i * 0.15}s` }}>
                      ›
                    </span>
                  ))}
                </span>
              )}
            </button>
            <p className="mt-2 text-center text-[11px] text-white/50">or scratch the foil with your finger or mouse</p>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {revealed ? `${current.name} card revealed: free trading credit up to $50.` : ""}
      </p>
    </div>
  );
}

// Soft purple and gold glows only; the ribbons carry the rest of the background.
function ScratchWinBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-y-16 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden sm:-inset-y-20">
      <span className="absolute top-1/2 right-[8%] size-[34rem] -translate-y-1/2 rounded-full bg-gold-400/10 blur-3xl" />
      <span className="absolute -bottom-40 -left-32 size-[30rem] rounded-full bg-brand-500/25 blur-3xl" />
    </div>
  );
}

export function ScratchWin() {
  return (
    <Section tone="dark" glow="center">
      <ScratchWinBackdrop />
      <FlowRibbons flip />
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-gold-400">
            <GiftIcon className="size-4" />
            Lucky Promotion · No Deposit · Daily Credit
          </span>
          <h2 className="font-display text-[2rem] leading-[1.1] font-bold text-balance text-ink sm:text-[2.6rem] xl:text-5xl">
            2 Free Cards Every Day!
            <span className="mt-2 block bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">Scratch &amp; Win Trading Credit.</span>
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Scratch &amp; win up to $50 free trading credit daily at 8 AM &amp; 8 PM. No deposit required start trading before you fund your account!
          </p>
          <DropTickets />
          <dl className="flex flex-wrap items-center gap-3">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline gap-2 rounded-xl bg-gold-400/10 px-4 py-2.5 ring-1 ring-gold-400/35 shadow-[0_10px_30px_-12px_rgb(253_206_42/0.45)] ring-inset"
              >
                <dt className="order-2 text-sm font-medium text-white/80">{fact.label}</dt>
                <dd className="font-display text-2xl leading-none font-extrabold text-gold-400 drop-shadow-[0_0_12px_rgb(253_206_42/0.45)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={links.scratchAndWin} variant="primary" className="rounded-full">
              Start Scratching Now
            </ButtonLink>
            <ButtonLink href={links.scratchTerms} variant="outline" className="rounded-full">
              View T&amp;C
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={120} className="w-full">
          <LuckyCard />
        </Reveal>
      </div>
    </Section>
  );
}
