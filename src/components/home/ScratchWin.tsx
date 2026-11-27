"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { links, prizes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const REVEAL_AT = 0.45;
const BRUSH_RADIUS = 22;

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
    return () => cancelAnimationFrame(frame.current);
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

  const moveCoin = (x: number, y: number, tilted: boolean) => {
    const coin = coinRef.current;
    if (!coin) return;
    coin.style.opacity = "1";
    coin.style.transform = `translate(${x}px, ${y}px) rotate(${tilted ? -24 : 0}deg)`;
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

  // "Tap to scratch": the coin sweeps the foil in a zig-zag, then the prize is revealed.
  const autoScratch = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed || autoScratching) return;
    const { width, height } = canvas.getBoundingClientRect();
    const points: { x: number; y: number }[] = [];
    const rows = 5;
    for (let row = 0; row < rows; row += 1) {
      const y = height * (0.12 + row * 0.19);
      for (let s = 0; s <= 16; s += 1) {
        const t = s / 16;
        points.push({ x: width * (0.06 + 0.88 * (row % 2 === 0 ? t : 1 - t)), y: y + Math.sin(t * Math.PI * 2) * 8 });
      }
    }

    setAutoScratching(true);
    setTouched(true);
    lastPoint.current = null;
    let index = 0;
    const step = () => {
      for (const point of points.slice(index, index + 2)) {
        moveCoin(point.x, point.y, true);
        scratchAt(point.x, point.y);
      }
      index += 2;
      if (index < points.length) {
        requestAnimationFrame(step);
        return;
      }
      lastPoint.current = null;
      if (coinRef.current) coinRef.current.style.opacity = "0";
      setAutoScratching(false);
      setRevealed(true);
    };
    requestAnimationFrame(step);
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
          <p className="text-[11px] font-semibold tracking-[0.2em] text-brand-700 uppercase">Promotion rewards</p>
          <div className="flex rounded-full bg-brand-950 p-1" role="group" aria-label="Daily card">
            {drops.map((time, i) => (
              <button
                key={time}
                type="button"
                aria-pressed={i === drop}
                onClick={() => pickDrop(i)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${i === drop ? "bg-gold-400 text-brand-950" : "text-white/70 hover:text-white"}`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#fff8dc] via-white to-[#ece2fa] shadow-[inset_0_2px_10px_rgb(31_10_56/0.15)]">
          {/* Prize under the foil. */}
          <div aria-hidden className="absolute -inset-1/2 animate-hero-orbit bg-[repeating-conic-gradient(rgb(253_206_42/0.16)_0_8deg,transparent_8deg_16deg)] [animation-duration:40s] motion-reduce:animate-none" />
          <div className={`relative grid size-full place-items-center text-center transition-transform duration-700 ${revealed ? "scale-110" : "scale-95"}`}>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.3em] text-brand-700 uppercase">Up to</p>
              <p className="bg-gradient-to-b from-brand-500 to-brand-950 bg-clip-text font-display text-6xl leading-none font-extrabold text-transparent drop-shadow-[0_6px_16px_rgb(253_206_42/0.45)] sm:text-8xl">$50</p>
              <p className="mt-2 text-sm font-medium text-brand-950/70">Free trading credit · {drops[drop]}</p>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            aria-label={`Scratch the ${drops[drop]} card to reveal your trading credit`}
            className={`absolute inset-0 size-full touch-none transition-opacity duration-700 ${revealed ? "pointer-events-none opacity-0" : "cursor-none opacity-100"}`}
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
              <span aria-hidden className={`pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 transition-opacity duration-500 ${touched ? "opacity-0" : "opacity-100"}`}>
                <span className="absolute inset-0 animate-ping-slow rounded-full ring-2 ring-gold-400/50 motion-reduce:hidden" />
                <span className="grid size-24 animate-float place-items-center rounded-full bg-brand-950/85 text-white/85 shadow-[0_12px_30px_rgb(0_0_0/0.45)] ring-1 ring-white/10 motion-reduce:animate-none">
                  <GiftIcon className="size-9" />
                </span>
              </span>
              <span aria-hidden className="pointer-events-none absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-950/85 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white ring-1 ring-white/15">
                <GiftIcon className="size-3.5" />
                Scratch to reveal
              </span>
              <span ref={coinRef} aria-hidden className="pointer-events-none absolute top-0 left-0 opacity-0 transition-opacity duration-200">
                <span className="block size-11 -translate-1/2 rounded-full bg-gradient-to-br from-white via-gold-300 to-gold-500 shadow-[0_8px_16px_rgb(0_0_0/0.45),inset_0_-3px_0_rgb(166_122_5/0.6)] ring-2 ring-white/80" />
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
              className="group/tap flex w-full items-center justify-between rounded-full bg-brand-950 py-2 pr-2 pl-6 font-semibold text-white shadow-[0_14px_30px_-14px_rgb(31_10_56/0.9)] transition hover:bg-[#2c1248] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-wait"
            >
              {autoScratching ? "Scratching…" : "Tap to scratch"}
              <span className="grid size-10 place-items-center rounded-full bg-white/90 text-brand-950 transition-transform group-hover/tap:translate-x-0.5">
                <ArrowIcon />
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

export function ScratchWin() {
  const perks = prizes.map((p) => p.label);
  return (
    <Section tone="dark" glow="center" className="pb-0 sm:pb-0">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex flex-col items-start gap-6">
          <span className="text-base font-semibold tracking-wide text-gold-400 sm:text-lg">Lucky Promotion · No Deposit · Daily Credit</span>
          <h2 className="font-display text-[2.2rem] leading-[1.05] font-bold text-ink sm:text-6xl">
            2 Free Cards Every Day!
            <span className="mt-3 block bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">Scratch &amp; Win Trading Credit.</span>
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Scratch &amp; win up to $50 free trading credit daily at 8 AM &amp; 8 PM. No deposit required start trading before you fund your account!
          </p>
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
