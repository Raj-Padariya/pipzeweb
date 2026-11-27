"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { links, prizes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const REVEAL_AT = 0.45;
const BRUSH_RADIUS = 22;
const COIN_FLIGHT_MS = 420;
const AUTO_SCRATCH_MS = 1700;

const drops = ["8 AM", "8 PM"];

const confettiColors = ["bg-gold-400", "bg-brand-500", "bg-[#b088ee]"];
const confetti = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const distance = 120 + (i % 3) * 45;
  return {
    tx: `${Math.round(Math.cos(angle) * distance)}px`,
    ty: `${Math.round(Math.sin(angle) * distance)}px`,
    rot: `${i * 53}deg`,
    color: confettiColors[i % confettiColors.length],
    round: i % 2 === 0,
  };
});

// Glints twinkling on the foil.
const glints = [
  { top: "18%", left: "16%", delay: "0s" },
  { top: "30%", left: "78%", delay: "0.8s" },
  { top: "68%", left: "24%", delay: "1.6s" },
  { top: "74%", left: "70%", delay: "0.4s" },
  { top: "12%", left: "52%", delay: "1.2s" },
];

type Flake = { x: number; y: number; vx: number; vy: number; size: number; spin: number; life: number; color: string };

const FLAKE_COLORS = ["#2c1248", "#4a1c7c", "#fdce2a", "#b088ee"];

function GiftIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Coin({ className }: { className: string }) {
  return (
    <span className={`grid place-items-center rounded-full bg-gradient-to-br from-white via-gold-300 to-gold-500 font-display leading-none font-extrabold text-brand-800 shadow-[0_8px_16px_rgb(0_0_0/0.45),inset_0_-3px_0_rgb(166_122_5/0.6)] ring-2 ring-white/80 ${className}`}>
      $
    </span>
  );
}

// Foil shavings: fall with gravity, spin and fade. Coordinates are CSS px; the canvas is drawn at device ratio.
function drawFlakes(canvas: HTMLCanvasElement, flakes: Flake[]) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const ratio = canvas.width / (canvas.clientWidth || 1);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const f of flakes) {
    f.vy += 0.4;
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

// Promotion rewards card: dark glitter foil over the prize, "Tap to scratch" scratches it automatically.
function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flakesRef = useRef<HTMLCanvasElement>(null);
  const coinRef = useRef<HTMLSpanElement>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const flakes = useRef<Flake[]>([]);
  const frame = useRef(0);
  const scratchFrame = useRef(0);
  const autoTimer = useRef(0);
  const [drop, setDrop] = useState(0);
  const [touched, setTouched] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [autoScratching, setAutoScratching] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { width, height } = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.scale(ratio, ratio);

    const flakeCanvas = flakesRef.current;
    if (flakeCanvas) {
      const box = flakeCanvas.getBoundingClientRect();
      flakeCanvas.width = box.width * ratio;
      flakeCanvas.height = box.height * ratio;
    }

    const foil = ctx.createLinearGradient(0, 0, width, height);
    foil.addColorStop(0, "#2c1248");
    foil.addColorStop(0.5, "#1b0b30");
    foil.addColorStop(1, "#10061d");
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, width, height);

    // Fine wavy lines, like the guilloche on a voucher.
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let y = 10; y < height; y += 18) {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 8) {
        const wave = y + Math.sin(x / 40 + y / 30) * 4;
        if (x === 0) ctx.moveTo(x, wave);
        else ctx.lineTo(x, wave);
      }
      ctx.stroke();
    }

    const glitter = ["rgba(253, 206, 42, 0.7)", "rgba(176, 136, 238, 0.6)", "rgba(255, 255, 255, 0.55)"];
    for (let i = 0; i < 320; i += 1) {
      ctx.fillStyle = glitter[i % glitter.length];
      const size = 0.8 + Math.random() * 1.8;
      ctx.fillRect(Math.random() * width, Math.random() * height, size, size);
    }
  }, []);

  useEffect(() => {
    paintFoil();
    return () => {
      cancelAnimationFrame(frame.current);
      cancelAnimationFrame(scratchFrame.current);
      window.clearTimeout(autoTimer.current);
    };
  }, [paintFoil]);

  const runFlakes = () => {
    if (frame.current) return;
    const step = () => {
      const canvas = flakesRef.current;
      flakes.current = flakes.current.filter((f) => f.life > 0);
      if (!canvas || flakes.current.length === 0) {
        canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
        frame.current = 0;
        return;
      }
      drawFlakes(canvas, flakes.current);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const moveCoin = (x: number, y: number, tilted: boolean, wobble = 0) => {
    const coin = coinRef.current;
    if (!coin) return;
    coin.style.opacity = "1";
    coin.style.transform = `translate(${x}px, ${y}px) rotate(${tilted ? -24 + wobble : 0}deg)`;
  };

  // Scratch a continuous stroke (canvas-local px) from the last point, rough up its edge and shed foil flakes.
  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const from = lastPoint.current ?? { x, y };

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH_RADIUS * 2;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    for (let i = 0; i < 10; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const reach = BRUSH_RADIUS * (0.9 + Math.random() * 0.4);
      ctx.beginPath();
      ctx.arc(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach, 1 + Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPoint.current = { x, y };

    const canvasBox = canvas.getBoundingClientRect();
    const flakeBox = flakesRef.current?.getBoundingClientRect() ?? canvasBox;
    const offsetX = canvasBox.left - flakeBox.left;
    const offsetY = canvasBox.top - flakeBox.top;
    const count = Math.min(6, 1 + Math.floor(Math.hypot(x - from.x, y - from.y) / 6));
    for (let i = 0; i < count; i += 1) {
      flakes.current.push({
        x: x + offsetX + (Math.random() - 0.5) * BRUSH_RADIUS,
        y: y + offsetY + (Math.random() - 0.5) * BRUSH_RADIUS,
        vx: (Math.random() - 0.5) * 3,
        vy: -Math.random() * 2.5,
        size: 3 + Math.random() * 4,
        spin: Math.random() * 6,
        life: 30 + Math.random() * 25,
        color: FLAKE_COLORS[(i + flakes.current.length) % FLAKE_COLORS.length],
      });
    }
    runFlakes();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || revealed) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < pixels.length; i += 64) if (pixels[i] === 0) cleared += 1;
    if (cleared / (pixels.length / 64) > REVEAL_AT) setRevealed(true);
  };

  const stopScratching = () => {
    drawing.current = false;
    lastPoint.current = null;
    checkProgress();
  };

  // "Tap to scratch": the coin flies up from the button into the card, then scratches it in loose hand-like sweeps.
  const autoScratch = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed || autoScratching) return;
    const { width, height } = canvas.getBoundingClientRect();
    const points: { x: number; y: number }[] = [];
    const rows = 6;
    for (let row = 0; row < rows; row += 1) {
      const top = height * (0.1 + row * 0.16);
      for (let s = 0; s <= 14; s += 1) {
        const t = s / 14;
        points.push({
          x: width * (0.05 + 0.9 * (row % 2 === 0 ? t : 1 - t)),
          y: top + t * height * 0.08 + Math.sin(t * Math.PI * 3) * 6 + (Math.random() - 0.5) * 4,
        });
      }
    }

    setAutoScratching(true);
    setTouched(true);
    lastPoint.current = null;

    const coin = coinRef.current;
    const first = points[0];
    if (coin) {
      coin.style.transition = "none";
      coin.style.opacity = "1";
      coin.style.transform = `translate(${width / 2}px, ${height + 60}px) rotate(0deg) scale(0.6)`;
      // Commit the start position so the flight below actually transitions.
      coin.getBoundingClientRect();
      coin.style.transition = `transform ${COIN_FLIGHT_MS}ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 200ms`;
      coin.style.transform = `translate(${first.x}px, ${first.y}px) rotate(-24deg)`;
    }

    autoTimer.current = window.setTimeout(() => {
      if (coin) coin.style.transition = "opacity 200ms";
      const start = performance.now();
      let index = 0;
      const step = (now: number) => {
        // rAF's timestamp is the frame start, which can precede `start`; a negative progress would index points[-1].
        const progress = Math.min(1, Math.max(0, (now - start) / AUTO_SCRATCH_MS));
        const target = Math.floor(progress * (points.length - 1));
        for (; index <= target; index += 1) scratchAt(points[index].x, points[index].y);
        moveCoin(points[target].x, points[target].y, true, Math.sin(now / 55) * 12);
        if (progress < 1) {
          scratchFrame.current = requestAnimationFrame(step);
          return;
        }
        lastPoint.current = null;
        if (coin) coin.style.opacity = "0";
        setAutoScratching(false);
        setRevealed(true);
      };
      scratchFrame.current = requestAnimationFrame(step);
    }, COIN_FLIGHT_MS);
  };

  const resetFoil = () => {
    setRevealed(false);
    setTouched(false);
    paintFoil();
  };

  const pickDrop = (index: number) => {
    if (index === drop || autoScratching) return;
    setDrop(index);
    resetFoil();
  };

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#f1e9fc] via-[#e3d3f7] to-[#cdb5ee] p-5 shadow-[0_40px_70px_-30px_rgb(95_37_158/0.6)] ring-1 ring-white sm:p-8">
        <div aria-hidden className="absolute inset-0 bg-[repeating-radial-gradient(ellipse_at_0%_0%,rgb(95_37_158/0.07)_0_1px,transparent_1px_18px)]" />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-brand-950 text-gold-400 shadow-[0_8px_18px_-8px_rgb(31_10_56/0.8)]">
              <GiftIcon className="size-5" />
              <span aria-hidden className="absolute -top-1 -right-1 grid size-3 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-gold-400/70 motion-reduce:hidden" />
                <span className="relative size-2.5 rounded-full bg-gold-400 ring-2 ring-[#efe5fb]" />
              </span>
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-sm font-bold text-brand-950 sm:text-base">Daily scratch card</p>
              <p className="truncate text-xs font-medium text-brand-700/80">Promotion rewards</p>
            </div>
          </div>
          <div className="relative grid shrink-0 grid-cols-2 rounded-full bg-white/70 p-1 shadow-[inset_0_1px_3px_rgb(31_10_56/0.12)] ring-1 ring-brand-950/10" role="group" aria-label="Daily card">
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-brand-950 shadow-[0_6px_14px_-6px_rgb(31_10_56/0.9)] transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(${drop * 100}%)` }}
            />
            {drops.map((time, i) => (
              <button
                key={time}
                type="button"
                aria-pressed={i === drop}
                onClick={() => pickDrop(i)}
                className={`relative flex items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:px-3 ${i === drop ? "text-gold-400" : "text-brand-700 hover:text-brand-950"}`}
              >
                <svg viewBox="0 0 24 24" className="hidden size-3.5 sm:block" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {i === 0 ? <path d="M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" /> : <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />}
                </svg>
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#fff8dc] via-white to-[#ece2fa] shadow-[inset_0_2px_10px_rgb(31_10_56/0.15)]">
          {/* Prize under the foil. */}
          <div
            aria-hidden
            className={`absolute -inset-1/2 animate-hero-orbit bg-[repeating-conic-gradient(rgb(253_206_42/0.16)_0_8deg,transparent_8deg_16deg)] transition-opacity duration-700 [animation-duration:40s] motion-reduce:animate-none ${revealed ? "opacity-100" : "opacity-60"}`}
          />
          <div className="relative grid size-full place-items-center text-center">
            <div key={revealed ? `won-${drop}` : "hidden"} className={revealed ? "animate-prize-pop motion-reduce:animate-none" : "scale-95"}>
              <p className="text-[11px] font-semibold tracking-[0.3em] text-brand-700 uppercase">Up to</p>
              <p className="bg-gradient-to-b from-brand-500 to-brand-950 bg-clip-text font-display text-6xl leading-none font-extrabold text-transparent drop-shadow-[0_6px_16px_rgb(253_206_42/0.45)] sm:text-8xl">$50</p>
              <p className="mt-2 text-sm font-medium text-brand-950/70">Free trading credit · {drops[drop]}</p>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            aria-label={`Scratch the ${drops[drop]} card to reveal your trading credit`}
            className={`absolute inset-0 size-full touch-none transition-[opacity,transform,filter] duration-700 ${revealed ? "pointer-events-none scale-110 opacity-0 blur-sm" : "cursor-none opacity-100"}`}
            onPointerDown={(e) => {
              if (autoScratching) return;
              drawing.current = true;
              setTouched(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              moveCoin(x, y, true);
              scratchAt(x, y);
            }}
            onPointerMove={(e) => {
              if (autoScratching) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              moveCoin(x, y, drawing.current);
              if (drawing.current) scratchAt(x, y);
            }}
            onPointerUp={stopScratching}
            onPointerCancel={stopScratching}
            onPointerLeave={() => {
              if (coinRef.current && !autoScratching) coinRef.current.style.opacity = "0";
            }}
          />

          {revealed && (
            <span
              key={`flash-${drop}`}
              aria-hidden
              className="pointer-events-none absolute inset-0 animate-scratch-flash bg-[radial-gradient(circle_at_50%_50%,rgb(255_255_255/0.95),rgb(253_206_42/0.45)_40%,transparent_72%)] motion-reduce:hidden"
            />
          )}
          {!revealed && (
            <>
              {glints.map((g) => (
                <span
                  key={g.left}
                  aria-hidden
                  className="pointer-events-none absolute size-1.5 animate-twinkle rounded-full bg-gold-300 shadow-[0_0_10px_3px_rgb(253_206_42/0.6)] motion-reduce:hidden"
                  style={{ top: g.top, left: g.left, animationDelay: g.delay }}
                />
              ))}
              {/* Idle demo: a coin swipes back and forth over a faint scratched streak. */}
              <span aria-hidden className={`pointer-events-none absolute top-1/2 left-1/2 transition-opacity duration-500 ${touched ? "opacity-0" : "opacity-100"}`}>
                <span className="absolute top-0 left-0 h-7 w-36 -translate-1/2 rounded-full bg-white/10 blur-[3px]" />
                <span className="block animate-scratch-hint motion-reduce:animate-none">
                  <Coin className="size-14 -translate-1/2 text-2xl" />
                </span>
              </span>
              <span aria-hidden className="pointer-events-none absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-950/85 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white ring-1 ring-white/15">
                <GiftIcon className="size-3.5" />
                Scratch to reveal
              </span>
              <span ref={coinRef} aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 opacity-0 transition-opacity duration-200">
                <Coin className="size-11 -translate-1/2 text-lg" />
              </span>
            </>
          )}
          {!touched && (
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-reel-glint bg-gradient-to-r from-transparent via-white/15 to-transparent motion-reduce:hidden" />
          )}
        </div>

        <div className="relative mt-4">
          {revealed ? (
            <div className="flex flex-col items-center gap-2">
              <a
                href={links.scratchAndWin}
                className="flex w-full items-center justify-between rounded-full bg-gold-400 py-2 pr-2 pl-6 font-semibold text-brand-950 shadow-[0_14px_30px_-12px_rgb(253_206_42/0.8)] transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
              >
                Claim your credit
                <span className="grid size-10 place-items-center rounded-full bg-brand-950 text-gold-400">
                  <ArrowIcon />
                </span>
              </a>
              <button
                type="button"
                onClick={resetFoil}
                className="rounded-full px-3 py-1 text-xs font-semibold text-brand-700 transition hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-brand-500"
              >
                Scratch again
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={autoScratch}
              disabled={autoScratching}
              className={`group/tap relative isolate block w-full overflow-hidden rounded-full bg-brand-700/40 p-[2px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500 disabled:cursor-wait ${autoScratching ? "" : "animate-tap-ring motion-reduce:animate-none"}`}
            >
              {/* A light runs round the border while the button waits to be tapped. */}
              {!autoScratching && (
                <span aria-hidden className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[130%] -translate-1/2 animate-tap-border bg-[conic-gradient(transparent_0deg_250deg,#fdce2a_320deg,#fff6c8_345deg,transparent_360deg)] motion-reduce:hidden" />
              )}
              <span className="relative flex items-center justify-between overflow-hidden rounded-full bg-brand-950 py-2 pr-2 pl-6 transition-colors group-hover/tap:bg-[#2c1248]">
                {!autoScratching && (
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/20 to-transparent motion-reduce:hidden" />
                )}
                <span className="relative font-semibold text-white">{autoScratching ? "Scratching…" : "Tap to scratch"}</span>
                <span className="relative flex items-center gap-3">
                  {!autoScratching && (
                    <span aria-hidden className="flex text-gold-400">
                      {["0s", "0.15s", "0.3s"].map((delay) => (
                        <svg key={delay} viewBox="0 0 24 24" className="-mx-1 size-4 animate-tap-chevron motion-reduce:animate-none" style={{ animationDelay: delay }} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      ))}
                    </span>
                  )}
                  {/* The coin leaves its slot and flies into the card while it scratches. */}
                  {autoScratching ? (
                    <span aria-hidden className="size-10 rounded-full border-2 border-dashed border-white/30" />
                  ) : (
                    <span aria-hidden className="[perspective:400px]">
                      <span className="block animate-tap-coin motion-reduce:animate-none">
                        <Coin className="size-10 text-lg transition-transform group-hover/tap:scale-110" />
                      </span>
                    </span>
                  )}
                </span>
              </span>
            </button>
          )}
        </div>
      </div>

      <canvas ref={flakesRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[120%] w-full" />

      {revealed &&
        confetti.map((piece) => (
          <span
            key={piece.rot}
            aria-hidden
            className={`pointer-events-none absolute top-[42%] left-1/2 animate-confetti motion-reduce:hidden ${piece.color} ${piece.round ? "size-2.5 rounded-full" : "h-3 w-1.5 rounded-sm"}`}
            style={{ ["--tx" as string]: piece.tx, ["--ty" as string]: piece.ty, ["--rot" as string]: piece.rot }}
          />
        ))}
    </div>
  );
}

// Promo facts, straight from the offer copy.
const facts = [
  { value: "$50", label: "Credit up to" },
  { value: "2× Daily", label: "8 AM & 8 PM" },
  { value: "$0", label: "Deposit needed" },
];

export function ScratchWin() {
  const perks = prizes.map((p) => p.label);
  return (
    <Section tone="dark" glow="center" className="pb-0 sm:pb-0">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-gold-400">
            <GiftIcon className="size-4" />
            Lucky Promotion · No Deposit · Daily Credit
          </span>
          <h2 className="font-display text-[2.2rem] leading-[1.05] font-bold text-balance text-ink sm:text-5xl xl:text-[3.5rem]">
            2 Free Cards Every Day!
            <span className="mt-3 block bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">Scratch &amp; Win Trading Credit.</span>
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Scratch &amp; win up to $50 free trading credit daily at 8 AM &amp; 8 PM. No deposit required start trading before you fund your account!
          </p>
          <dl className="grid w-full max-w-lg grid-cols-3 divide-x divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse gap-1 px-4 py-3 sm:px-5">
                <dt className="text-xs text-muted sm:text-sm">{fact.label}</dt>
                <dd className="font-display text-lg font-bold text-white sm:text-2xl">{fact.value}</dd>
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
          <ScratchCard />
        </Reveal>
      </div>

      {/* Perks marquee from the Trade & Win prize list. */}
      <div className="relative mt-16 -mx-4 overflow-hidden border-y border-gold-400/25 py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:-mx-6 lg:-mx-8">
        <ul className="flex w-max animate-marquee items-center motion-reduce:animate-none">
          {[...perks, ...perks, ...perks].map((perk, i) => (
            <li key={perk + i} aria-hidden={i >= perks.length} className="flex items-center gap-8 pr-8 font-display text-lg font-semibold whitespace-nowrap text-ink sm:text-xl">
              {perk}
              <span aria-hidden className="size-2.5 rotate-45 rounded-[2px] bg-gold-400" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
