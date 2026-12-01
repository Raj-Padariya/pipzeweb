"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";

const MAX_TILT = 14;
const REST = { x: 0, y: 0, gx: 50, gy: 40 };

const brushed =
  "bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.07)_0,rgb(255_255_255/0.07)_1px,rgb(0_0_0/0.06)_1px,rgb(0_0_0/0.06)_2px),repeating-linear-gradient(90deg,rgb(255_255_255/0.04)_0,rgb(255_255_255/0.04)_1px,transparent_1px,transparent_3px)]";
const vignette = "bg-[radial-gradient(120%_90%_at_50%_50%,transparent_55%,rgb(60_40_0/0.3)_100%)]";

// Gold partner pass: tilts toward the pointer with a gloss that follows it, flips on click / Enter / Space.
export function IbPartnerCard() {
  const [pose, setPose] = useState(REST);
  const [flipped, setFlipped] = useState(false);

  const handleMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setPose({ x: -(py - 0.5) * MAX_TILT, y: (px - 0.5) * MAX_TILT, gx: px * 100, gy: py * 100 });
  };

  const transform = `rotateX(${pose.x}deg) rotateY(${pose.y + (flipped ? 180 : 0)}deg)`;
  // On the back face the card is mirrored, so the gloss has to mirror too to stay under the pointer.
  const gloss = (mirrored: boolean) => ({
    background: `radial-gradient(circle at ${mirrored ? 100 - pose.gx : pose.gx}% ${pose.gy}%, rgb(255 255 255 / 0.8) 0%, rgb(255 255 255 / 0.2) 20%, transparent 48%)`,
  });

  return (
    <div className="relative [perspective:1400px]">
      {/* Warm pool of light on the "floor" under the card. */}
      <div aria-hidden className="pointer-events-none absolute -inset-x-[20%] top-[calc(100%+8px)] h-32 bg-[radial-gradient(50%_60%_at_50%_30%,rgb(253_206_42/0.36),transparent_70%)] blur-lg" />

      <button
        type="button"
        aria-pressed={flipped}
        aria-label={flipped ? "Show the front of the Pipze partner card" : "Flip the Pipze partner card"}
        onPointerMove={handleMove}
        onPointerLeave={() => setPose(REST)}
        onClick={() => setFlipped((f) => !f)}
        className="relative block aspect-[1.586] w-full max-w-md rounded-[1.4rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
      >
        <div
          className="relative size-full rounded-[1.4rem] transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-reduce:transition-none"
          style={{ transform }}
        >
          {/* Front: brushed gold. */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.4rem] bg-[linear-gradient(112deg,#8f6b1c_0%,#d9b55a_16%,#f5dc8c_30%,#c99e3a_48%,#efd07c_64%,#b8892b_82%,#e6c06a_100%)] p-6 text-left text-brand-950 shadow-[0_40px_80px_-30px_rgb(253_206_42/0.6),0_18px_40px_-20px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.6)] [backface-visibility:hidden] sm:p-7">
            <span aria-hidden className={`absolute inset-0 ${brushed}`} />
            <span aria-hidden className={`absolute inset-0 ${vignette}`} />
            <span aria-hidden className="absolute inset-0 mix-blend-overlay transition-[background] duration-150" style={gloss(false)} />
            <span aria-hidden className="absolute inset-0 animate-card-sheen bg-[linear-gradient(105deg,transparent_38%,rgb(255_255_255/0.28)_47%,rgb(255_255_255/0.65)_50%,rgb(255_255_255/0.28)_53%,transparent_62%)] mix-blend-overlay motion-reduce:hidden" />

            <div className="relative flex items-start justify-between">
              <Image src="/images/logo-dark.svg" alt="" width={120} height={29} className="h-7 w-auto mix-blend-multiply sm:h-8" />
              <span className="text-[10px] font-bold tracking-[0.3em]">PARTNER</span>
            </div>

            <div className="relative flex items-center gap-4">
              <span aria-hidden className="relative grid h-10 w-13 grid-cols-3 gap-px overflow-hidden rounded-md bg-[linear-gradient(135deg,#f6e3a3,#c59e3f_40%,#f3d98a_70%,#a67f24)] p-px shadow-[inset_0_0_0_1px_rgb(122_85_24/0.5)] sm:h-11 sm:w-14">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} className="rounded-[2px] border border-[#8a6420]/40" />
                ))}
              </span>
              <svg aria-hidden viewBox="0 0 24 24" className="size-6 opacity-70" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M8 7c2.5 3 2.5 7 0 10M12 5c3.5 4 3.5 10 0 14M16 3c4.5 5 4.5 13 0 18" />
              </svg>
            </div>

            <div className="relative">
              <p className="font-mono text-base tracking-[0.22em] sm:text-lg">•••• •••• •••• IB</p>
              <div className="mt-2 flex items-end justify-between">
                <div>
                  <p className="text-[8px] font-semibold tracking-[0.25em] opacity-60">PROGRAM</p>
                  <p className="text-[11px] font-bold tracking-[0.2em]">INTRODUCING BROKER</p>
                </div>
                <p className="text-[9px] font-bold tracking-[0.2em] opacity-70">PIPZE</p>
              </div>
            </div>
          </div>

          {/* Back: brushed gold with a magnetic stripe, signature panel and a spinning hologram. */}
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.4rem] bg-[linear-gradient(292deg,#8f6b1c_0%,#d2ad52_18%,#eccf80_34%,#c29734_52%,#e7c76f_70%,#b08327_88%)] text-left text-brand-950 shadow-[0_40px_80px_-30px_rgb(253_206_42/0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span aria-hidden className={`absolute inset-0 ${brushed}`} />
            <span aria-hidden className={`absolute inset-0 ${vignette}`} />
            <span aria-hidden className="relative mt-7 h-11 w-full bg-[linear-gradient(#171310,#2a2118_50%,#171310)]" />
            <div className="relative flex items-center gap-3 px-6 pt-5 sm:px-7">
              <span aria-hidden className="h-8 flex-1 rounded-sm bg-[repeating-linear-gradient(45deg,#f7ecc9_0,#f7ecc9_6px,#ead9a3_6px,#ead9a3_12px)]" />
              <span aria-hidden className="relative size-10 overflow-hidden rounded-full ring-1 ring-black/10">
                <span className="absolute -inset-2 animate-[hero-orbit_6s_linear_infinite] bg-[conic-gradient(from_0deg,#f8e7b0,#d9b55a,#fff6d6,#c99e3a,#f3d98a,#ffffff,#d9b55a)] motion-reduce:animate-none" />
              </span>
            </div>
            <div className="relative flex flex-1 flex-col justify-end p-6 sm:p-7">
              <p className="font-display text-2xl leading-tight font-bold">Earn More. Grow Faster.</p>
              <p className="mt-1 text-[10px] font-bold tracking-[0.25em] opacity-70">PIPZE PARTNER PROGRAM</p>
            </div>
            <span aria-hidden className="absolute inset-0 mix-blend-overlay transition-[background] duration-150" style={gloss(true)} />
          </div>
        </div>
      </button>
    </div>
  );
}
