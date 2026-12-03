import Image from "next/image";
import type { ReactNode } from "react";
import { Glyph, type GlyphName } from "@/components/art/Art";
import { Ribbons } from "@/components/home5/Platforms";
import { PipzeMark } from "@/components/ui/PipzeMark";
import type { Prize } from "@/content/promotions";

/** Deep-purple stage for hero asides: ribbons, inner frame, Pipze watermark. */
export function PromoStage({ id, children, className = "", label }: { id: string; children: ReactNode; className?: string; label?: string }) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_50%,#2a1260_100%)] p-6 text-white shadow-[0_40px_80px_-40px_rgb(20_6_40/0.9)] ring-1 ring-white/10 sm:p-8 ${className}`}
    >
      <Ribbons id={id} tone="dark" className="inset-0 h-full w-full" />
      <span aria-hidden className="pointer-events-none absolute inset-3 -z-10 rounded-[1.6rem] ring-1 ring-white/10" />
      <span aria-hidden className="pointer-events-none absolute -top-24 -left-16 -z-10 size-64 rounded-full bg-brand-500/30 blur-3xl" />
      <PipzeMark className="pointer-events-none absolute -right-10 -bottom-12 -z-10 size-52 text-white/[0.05]" />
      {children}
    </div>
  );
}

/** Gold gift box with a purple ribbon and bow. */
export function GiftBox({ id, className = "size-40" }: { id: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 160" className={className}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset="0.55" stopColor="#fdce2a" />
          <stop offset="1" stopColor="#d9a300" />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b3" />
          <stop offset="1" stopColor="#f5b800" />
        </linearGradient>
        <linearGradient id={`${id}-ribbon`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8547c2" />
          <stop offset="1" stopColor="#3d1766" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="148" rx="54" ry="7" fill="rgb(10 2 25 / 0.35)" />
      <rect x="26" y="70" width="108" height="76" rx="8" fill={`url(#${id}-body)`} />
      <rect x="26" y="70" width="108" height="14" fill="rgb(166 122 5 / 0.25)" />
      <rect x="18" y="54" width="124" height="24" rx="7" fill={`url(#${id}-lid)`} />
      <rect x="70" y="54" width="20" height="92" fill={`url(#${id}-ribbon)`} />
      <path d="M80 54c-10-20-34-26-38-14-4 12 18 16 38 14Z" fill={`url(#${id}-ribbon)`} />
      <path d="M80 54c10-20 34-26 38-14 4 12-18 16-38 14Z" fill={`url(#${id}-ribbon)`} />
      <circle cx="80" cy="54" r="7" fill="#5f259e" />
      <path d="M36 92h20M36 100h12" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Small gold sparkles scattered around an art piece. */
export function Sparkles({ className = "" }: { className?: string }) {
  const dots = [
    ["8%", "14%", "size-3"],
    ["88%", "10%", "size-2"],
    ["92%", "62%", "size-3"],
    ["4%", "70%", "size-2"],
    ["50%", "4%", "size-2"],
  ];
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {dots.map(([left, top, size]) => (
        <span key={`${left}${top}`} className={`absolute ${size} rotate-45 rounded-[2px] bg-gold-400 motion-safe:animate-pulse`} style={{ left, top }} />
      ))}
    </span>
  );
}

/** Notched gold voucher ticket. */
export function Voucher({ amount, label, sub, className = "" }: { amount: string; label: string; sub?: string; className?: string }) {
  return (
    <div
      className={`relative isolate flex items-stretch overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#ffe27a_0%,#fdce2a_45%,#e0a800_100%)] text-brand-950 shadow-[0_24px_40px_-22px_rgb(20_6_40/0.9)] [mask:radial-gradient(circle_at_left,transparent_10px,black_11px)_left/51%_100%_no-repeat,radial-gradient(circle_at_right,transparent_10px,black_11px)_right/51%_100%_no-repeat] ${className}`}
    >
      <span aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,rgb(255_255_255/0.2)_0_2px,transparent_2px_22px)]" />
      <div className="flex flex-1 flex-col justify-center px-6 py-4">
        <p className="text-[10px] font-bold tracking-[0.2em] text-brand-800 uppercase">{label}</p>
        <p className="font-display text-3xl leading-none font-extrabold tabular-nums">{amount}</p>
        {sub && <p className="mt-1 text-xs font-semibold text-brand-900/70">{sub}</p>}
      </div>
      <div className="grid w-16 place-items-center border-l-2 border-dashed border-brand-950/25">
        <PipzeMark className="size-7 text-brand-950/80" />
      </div>
    </div>
  );
}

/** Static scratch ticket: half of the gold foil scraped off to reveal the credit. */
export function ScratchTicket({ id, value, label = "Trading credit", className = "" }: { id: string; value: string; label?: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.5rem] bg-white p-3 text-brand-950 shadow-[0_30px_50px_-24px_rgb(10_2_25/0.9)] ${className}`}>
      <div className="flex items-center justify-between px-2 pt-1 pb-3">
        <span className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">
          <PipzeMark className="size-4" /> Lucky Card
        </span>
        <span className="rounded-full bg-brand-700/10 px-2.5 py-0.5 text-[10px] font-bold text-brand-700">Sample</span>
      </div>
      <div className="relative grid aspect-[1.7] place-items-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_30%_30%,#f7f3fb,#efe6fa)] ring-1 ring-brand-300/40">
        <div className="text-center">
          <p className="font-display text-5xl font-extrabold text-brand-800">{value}</p>
          <p className="mt-1 text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">{label}</p>
        </div>
        {/* Foil left on the card after a diagonal scratch. */}
        <svg aria-hidden viewBox="0 0 200 118" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id={`${id}-foil`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c8920a" />
              <stop offset="0.35" stopColor="#fdce2a" />
              <stop offset="0.5" stopColor="#fff3c4" />
              <stop offset="0.7" stopColor="#fdce2a" />
              <stop offset="1" stopColor="#b98207" />
            </linearGradient>
          </defs>
          <path d="M0 0h200v118H0Z M18 96 C 40 40, 70 90, 96 44 S 150 20, 184 30 L 190 70 C 150 64, 130 96, 96 88 S 46 112, 22 112 Z" fill={`url(#${id}-foil)`} fillRule="evenodd" />
        </svg>
      </div>
      <p className="px-2 pt-3 pb-1 text-center text-[11px] font-semibold text-brand-900/60">Scratch to reveal · Credit applied instantly</p>
    </div>
  );
}

// Hand-drawn merch glyphs (no product photos available for these).
const merchArt: Record<string, ReactNode> = {
  mat: (
    <>
      <rect x="6" y="14" width="36" height="22" rx="4" />
      <path d="M30 20c4 0 6 3 6 6v2c0 3-2 5-6 5s-6-2-6-5v-2c0-3 2-6 6-6ZM30 20v5" />
    </>
  ),
  bottle: (
    <>
      <path d="M20 6h8v5h-8z" />
      <path d="M19 11h10l3 6v23a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V17l3-6Z" />
      <path d="M16 22h16M16 32h16" />
    </>
  ),
  power: (
    <>
      <rect x="12" y="6" width="24" height="36" rx="5" />
      <path d="m26 14-6 10h8l-6 10" />
    </>
  ),
};

function merchKey(name: string) {
  if (name.includes("Mat")) return "mat";
  if (name.includes("Bottle")) return "bottle";
  return "power";
}

/** Prize thumbnail: allowed home reward image, otherwise hand-built voucher / merch / gold art. */
export function PrizeVisual({ prize }: { prize: Prize }) {
  if (prize.image) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-950">
        <Image src={prize.image} alt="" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
      </div>
    );
  }
  if (prize.category === "merch") {
    return (
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)]">
        <span aria-hidden className="absolute -right-6 -bottom-8 text-white/[0.06]">
          <PipzeMark className="size-32" />
        </span>
        <span className="grid size-20 place-items-center rounded-[1.4rem] bg-gold-400 text-brand-950 shadow-[0_18px_36px_-14px_rgb(253_206_42/0.8)]">
          <svg aria-hidden viewBox="0 0 48 48" className="size-11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            {merchArt[merchKey(prize.name)]}
          </svg>
        </span>
      </div>
    );
  }
  const isGold = prize.href !== undefined;
  return (
    <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] px-4">
      <Ribbons id={`prize-${prize.name.replace(/\W+/g, "")}`} tone="dark" className="inset-0 h-full w-full" />
      <Voucher amount={isGold ? "$500" : prize.value} label={isGold ? "Gold · XAUUSD" : "Cash & Voucher"} className="w-full max-w-[14rem]" />
    </div>
  );
}

/** Round gold coin with a glyph or text. */
export function Coin({ children, className = "size-14" }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-white via-gold-300 to-gold-500 font-display font-extrabold text-brand-800 shadow-[0_10px_20px_rgb(0_0_0/0.35),inset_0_-3px_0_rgb(166_122_5/0.6)] ring-2 ring-white/80 ${className}`}
    >
      {children}
    </span>
  );
}

/** Person avatar bubble with initials. */
export function Avatar({ initials, tone = "gold", className = "size-12" }: { initials: string; tone?: "gold" | "purple"; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full font-display text-sm font-bold ${
        tone === "gold" ? "bg-gold-400 text-brand-950" : "bg-[linear-gradient(135deg,#8547c2,#5f259e)] text-white ring-2 ring-white/30"
      } ${className}`}
    >
      {initials}
    </span>
  );
}

/** Gold number badge with a glyph tile beside a title, used for numbered rule cards. */
export function GlyphBadge({ glyph, className = "size-12" }: { glyph: GlyphName; className?: string }) {
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center rounded-2xl bg-gold-400 text-brand-950 ${className}`}>
      <Glyph name={glyph} className="size-1/2" />
    </span>
  );
}
