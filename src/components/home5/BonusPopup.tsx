"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { links } from "@/content/site";

const highlights = [
  { value: "100%", label: "Tradable bonus" },
  { value: "$25,000", label: "Maximum bonus" },
  { value: "2×", label: "Extra margin" },
];

const STYLES = `
@keyframes bp-sheen { 0% { transform: translateX(-120%) skewX(-20deg); } 60%,100% { transform: translateX(260%) skewX(-20deg); } }
@keyframes bp-pop { from { transform: scale(.9) translateY(12px); opacity: 0; } to { transform: none; opacity: 1; } }
.bp-pop { animation: bp-pop .55s cubic-bezier(.2,.9,.25,1.2) both; }
@media (prefers-reduced-motion: reduce) { .bp-anim, .bp-pop { animation: none !important; } }`;

// Promo popup shown each time the page loads; closes on ×, Escape or a click outside the card.
export function BonusPopup() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => ref.current?.showModal(), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="bonus-popup-title"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[min(60rem,calc(100%-1.5rem))] overflow-visible bg-transparent p-0 backdrop:bg-[#160b26]/55 backdrop:backdrop-blur-md"
    >
      <style>{STYLES}</style>
      <div className="bp-pop relative isolate grid overflow-hidden rounded-[2rem] bg-white text-ink shadow-[0_50px_120px_-20px_rgb(22_11_38/0.6)] ring-1 ring-brand-300/60 md:grid-cols-[1fr_0.8fr]">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 z-30 grid size-10 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/40 backdrop-blur transition hover:rotate-90 hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        </button>

        {/* Art side */}
        <div className="relative order-1 aspect-[934/1164] max-h-[22rem] w-full md:order-2 md:aspect-auto md:max-h-none md:min-h-[32rem]">
          <Image
            src="/images/home/bonus/christmas-bonus-trees.webp"
            alt="Christmas Bonus: 100% bonus on every deposit, up to $25,000 extra trading margin"
            fill
            sizes="(min-width: 768px) 420px, 100vw"
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Copy side */}
        <div className="relative order-2 flex flex-col justify-center px-6 py-8 sm:px-10 md:order-1 md:py-14">
          <span aria-hidden className="absolute -top-20 -left-20 -z-10 size-72 rounded-full bg-brand-300/30 blur-3xl" />
          <p className="inline-flex items-center gap-2 self-start rounded-full bg-[#d62839]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#b01f2e] ring-1 ring-[#d62839]/30">
            <span aria-hidden className="relative flex size-2">
              <span className="bp-anim absolute inset-0 animate-ping rounded-full bg-[#d62839]" />
              <span className="relative size-2 rounded-full bg-[#d62839]" />
            </span>
            Christmas offer · Live now
          </p>
          <h2 id="bonus-popup-title" className="mt-4 font-display text-[2.4rem] leading-[1.02] font-extrabold tracking-tight text-brand-950 sm:text-5xl">
            This Christmas,
            <span className="block bg-gradient-to-r from-brand-700 via-brand-500 to-[#c48f14] bg-clip-text text-transparent">trade with double.</span>
          </h2>
          <p className="mt-4 text-sm text-muted sm:text-base">
            Unwrap a <span className="font-bold text-brand-950">100% tradable bonus</span> up to $25,000 and use it as extra margin.
          </p>

          <dl className="mt-7 grid grid-cols-3 divide-x divide-line rounded-2xl bg-surface-muted py-4 ring-1 ring-line">
            {highlights.map((h) => (
              <div key={h.label} className="flex flex-col-reverse items-center px-2 text-center">
                <dt className="mt-1 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">{h.label}</dt>
                <dd className="font-display text-xl font-extrabold text-brand-800 sm:text-2xl">{h.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={links.register}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="group relative mt-7 inline-flex items-center justify-center gap-2 self-start overflow-hidden rounded-full bg-gold-400 px-7 py-3.5 text-sm font-extrabold text-brand-950 shadow-[0_14px_34px_-10px_rgb(253_206_42/0.9)] transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            <span
              aria-hidden
              className="bp-anim absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              style={{ animation: "bp-sheen 2.6s ease-in-out infinite" }}
            />
            <span className="relative">Unwrap my 100% bonus</span>
            <span aria-hidden className="relative transition-transform group-hover:translate-x-1">→</span>
          </a>
          <p className="mt-4 text-[11px] text-muted">Bonus is not withdrawable. Terms apply. Trading involves risks.</p>
        </div>
      </div>
    </dialog>
  );
}
