"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { links } from "@/content/site";

const STILL = "motion-reduce:[animation:none]";

const phones = [
  { src: "/images/home/hero/phone-prices.webp", alt: "PipPro app showing live forex prices", label: "Live prices" },
  { src: "/images/home/hero/phone-chart.webp", alt: "PipPro app showing a XAUUSD chart with buy and sell buttons", label: "One-tap chart trading" },
  { src: "/images/home/hero/phone-position.webp", alt: "PipPro app showing an open XAUUSD position", label: "Track positions" },
];

// Slot 0 = left, 1 = front, 2 = right.
const slots = [
  { transform: "translateX(calc(-50% - 78%)) perspective(1400px) rotateY(28deg) scale(0.8)", z: 0, hideOnPhone: true },
  { transform: "translateX(-50%) scale(1)", z: 20, hideOnPhone: false },
  { transform: "translateX(calc(-50% + 78%)) perspective(1400px) rotateY(-28deg) scale(0.8)", z: 0, hideOnPhone: true },
];

export function HeroPhones() {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % phones.length), 4000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="relative mt-16 text-left" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-[30rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(133_71_194/0.6),rgb(253_206_42/0.14)_45%,transparent_70%)] blur-2xl sm:size-[44rem]" />

      <div className="relative mx-auto h-[26rem] sm:h-[32rem] xl:h-[38rem]">
        {/* Podium: a lit elliptical base the phones stand on. */}
        <div aria-hidden className="absolute bottom-0 left-1/2 h-20 w-[min(46rem,95%)] -translate-x-1/2 rounded-[100%] border-t-2 border-gold-400/70 bg-[radial-gradient(closest-side,rgb(253_206_42/0.35),rgb(133_71_194/0.35)_55%,transparent)] shadow-[0_-10px_60px_-10px_rgb(253_206_42/0.6)]" />
        <div aria-hidden className="absolute bottom-3 left-1/2 h-10 w-[min(30rem,70%)] -translate-x-1/2 rounded-[100%] border border-white/20" />

        {phones.map((phone, i) => {
          const slot = slots[(i - active + 1 + phones.length) % phones.length];
          const front = slot.z > 0;
          return (
            <button
              key={phone.src}
              type="button"
              aria-label={`Show ${phone.label}`}
              tabIndex={front ? -1 : 0}
              onClick={() => setActive(i)}
              className={`absolute bottom-10 left-1/2 aspect-[900/1898] h-[calc(100%-2.5rem)] origin-bottom transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] focus-visible:outline-none ${front ? "cursor-default" : "cursor-pointer brightness-75 hover:brightness-90"} ${slot.hideOnPhone ? "max-sm:opacity-0" : ""}`}
              style={{ transform: slot.transform, zIndex: slot.z }}
            >
              <span className={`relative block h-full w-full [animation:hero-trader-in_1.1s_cubic-bezier(.2,.8,.2,1)_both] ${STILL}`} style={{ animationDelay: `${0.35 + i * 0.15}s` }}>
                <span className={`relative block h-full w-full [animation:float_7s_ease-in-out_infinite] ${STILL}`} style={{ animationDelay: `${i * 1.2}s` }}>
                  <Image src={phone.src} alt={phone.alt} fill priority={i === 1} sizes="(min-width: 1280px) 290px, (min-width: 640px) 240px, 200px" className="object-contain drop-shadow-[0_40px_40px_rgb(10_2_25/0.7)]" />
                </span>
              </span>
            </button>
          );
        })}

        <div className={`absolute top-[14%] left-0 hidden items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-md xl:flex [animation:float_6s_ease-in-out_infinite] ${STILL}`}>
          <span className="grid size-9 place-items-center rounded-xl bg-gold-400 text-sm font-bold text-brand-950">FX</span>
          <span>
            <span className="block text-xs text-white/60">Live prices</span>
            <span className="block text-sm font-bold text-white">EURUSD 1.0919</span>
          </span>
        </div>
        <div className={`absolute top-[46%] right-0 hidden items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-md xl:flex [animation:float_6s_ease-in-out_1.5s_infinite] ${STILL}`}>
          <span className="grid size-9 place-items-center rounded-xl bg-emerald-400/20 text-emerald-300">
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m2 11 4-4 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>
            <span className="block text-xs text-white/60">XAUUSD · BUY 0.01</span>
            <span className="block text-sm font-bold text-emerald-300">+$5.20</span>
          </span>
        </div>
      </div>

      <ul className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {phones.map((phone, i) => {
          const on = i === active;
          return (
            <li key={phone.label}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${on ? "border-gold-400/60 bg-gold-400 text-brand-950" : "border-white/15 bg-brand-950/90 text-white/85 backdrop-blur hover:border-gold-400/60 hover:text-white"}`}
              >
                <span className={`text-xs font-bold ${on ? "text-brand-950/60" : "text-gold-400"}`}>0{i + 1}</span>
                {phone.label}
              </button>
            </li>
          );
        })}
        <li>
          <a
            href={links.pipproApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-brand-950/90 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:border-gold-400 hover:text-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            Get PipPro on Google Play
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </li>
      </ul>
    </div>
  );
}
