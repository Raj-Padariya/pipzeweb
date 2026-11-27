"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { links } from "@/content/site";

type Promo = {
  id: string;
  tab: string;
  tag: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  tone: string;
  image?: string;
  figure?: string;
};

const promos: Promo[] = [
  {
    id: "app",
    tab: "PipPro App",
    tag: "New",
    title: "PipPro Android app is live",
    text: "Trade the markets from your phone with Pipze.",
    cta: "Get the app",
    href: links.pipproApp,
    tone: "from-brand-600 via-brand-800 to-brand-950",
    image: "/images/pippro-app-icon.svg",
  },
  {
    id: "bonus",
    tab: "Deposit Bonus",
    tag: "Bonus",
    title: "50% Deposit Bonus",
    text: "Up to $40,000* tradable & withdrawable.",
    cta: "Claim now",
    href: links.depositBonus,
    tone: "from-[#4a2a0a] via-brand-900 to-brand-950",
    figure: "50%",
  },
  {
    id: "trade-win",
    tab: "Trade & Win",
    tag: "Rewards",
    title: "Trade & Win",
    text: "Trade lots and unlock trips to Thailand and Goa, vouchers and Pipze merchandise.",
    cta: "See the prizes",
    href: links.tradeAndWin,
    tone: "from-brand-700 via-brand-900 to-brand-950",
    image: "/images/prize-thailand.png",
  },
  {
    id: "scratch",
    tab: "Scratch & Win",
    tag: "Promotion",
    title: "Scratch & Win",
    text: "Scratch your card and reveal your reward.",
    cta: "Play now",
    href: links.scratchAndWin,
    tone: "from-brand-500 via-brand-800 to-brand-950",
    image: "/images/scratch-win.png",
  },
];

const ROTATE_MS = 6000;

export function HeroPromoSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Off until mounted so server and client markup match; stays off for reduced-motion users.
  const [autoplay, setAutoplay] = useState(false);

  useEffect(() => {
    setAutoplay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const promo = promos[active];
  const next = () => setActive((i) => (i + 1) % promos.length);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div aria-hidden className="glow absolute -inset-10 -z-10 [--glow-color:rgb(133_71_194/0.45)]" />

      <article
        key={promo.id}
        id="hero-promo-panel"
        role="tabpanel"
        aria-label={promo.tab}
        className={`relative flex min-h-[19rem] flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br p-7 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] [animation:platform-shot-in_.5s_ease-out_both] sm:min-h-[21rem] sm:p-9 ${promo.tone}`}
      >
        <div aria-hidden className="absolute inset-0 -z-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(circle_at_80%_30%,#000,transparent_70%)]" />

        <div className="relative grid flex-1 items-center gap-6 sm:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-flex rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold tracking-wider text-brand-950 uppercase">{promo.tag}</span>
            <h2 className="mt-5 text-3xl leading-tight font-bold text-white sm:text-4xl">{promo.title}</h2>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-white/75">{promo.text}</p>
          </div>

          {promo.image ? (
            <div className="relative mx-auto size-36 sm:size-44">
              <div aria-hidden className="absolute inset-2 rounded-full bg-white/10 ring-1 ring-white/15" />
              <Image src={promo.image} alt="" fill sizes="176px" className="object-contain p-4 drop-shadow-[0_18px_30px_rgb(0_0_0/0.45)]" />
            </div>
          ) : (
            <p aria-hidden className="font-display text-7xl leading-none font-bold text-gold-400 sm:text-8xl">{promo.figure}</p>
          )}
        </div>

        <a
          href={promo.href}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-7 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-brand-950 transition hover:bg-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
        >
          {promo.cta}
          <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </article>

      <div role="tablist" aria-label="Pipze promotions" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {promos.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="hero-promo-panel"
              onClick={() => setActive(i)}
              className={`relative min-h-12 overflow-hidden rounded-xl border px-3 py-3 text-left text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:text-[13px] ${
                selected ? "border-white/25 bg-white/10 text-white" : "border-white/8 bg-white/[0.03] text-white/60 hover:border-white/20 hover:text-white"
              }`}
            >
              {p.tab}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
                {selected && (
                  <span
                    key={`${p.id}-${autoplay}`}
                    onAnimationEnd={autoplay ? next : undefined}
                    className="block h-full origin-left bg-gold-400"
                    style={
                      autoplay
                        ? { animation: `row-progress ${ROTATE_MS}ms linear both`, animationPlayState: paused ? "paused" : "running" }
                        : undefined
                    }
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
