import type { ReactNode } from "react";
import { Ribbons } from "@/components/home5/Platforms";

// Inline-SVG art kit for inner pages: replaces the old raster banners/icons with home-5 styled visuals.

const GLYPHS = {
  shield: <><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><path d="M12 14v2" /></>,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  chart: <><path d="M4 20V4" /><path d="M4 20h16" /><path d="m7 15 4-4 3 3 5-6" /></>,
  candles: <><path d="M7 4v16M17 4v16M12 7v10" /><rect x="5" y="8" width="4" height="7" rx="1" /><rect x="10" y="10" width="4" height="4" rx="1" /><rect x="15" y="6" width="4" height="9" rx="1" /></>,
  coins: <><ellipse cx="9" cy="7" rx="5" ry="2.5" /><path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" /><path d="M10 15.5c.6 1.2 2.6 2 5 2 2.8 0 5-1.1 5-2.5v-4c0-1.4-2.2-2.5-5-2.5" /></>,
  wallet: <><path d="M4 7a2 2 0 0 1 2-2h11v4" /><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M16 13h2" /></>,
  card: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  bank: <><path d="M3 9 12 4l9 5" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3 3 3 6" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></>,
  gift: <><rect x="4" y="9" width="16" height="11" rx="1.5" /><path d="M3 9h18M12 9v11" /><path d="M12 9c-1.5-3-5-4-5-1.5S10 9 12 9Zm0 0c1.5-3 5-4 5-1.5S14 9 12 9Z" /></>,
  percent: <><path d="M19 5 5 19" /><circle cx="7" cy="7" r="2.5" /><circle cx="17" cy="17" r="2.5" /></>,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h.01M12 18h.01" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></>,
  laptop: <><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></>,
  desktop: <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M9 20h6M12 16v4" /></>,
  download: <><path d="M12 4v11M7 10l5 5 5-5" /><path d="M5 20h14" /></>,
  check: <path d="m5 12 4.5 4.5L19 7" />,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z" />,
  award: <><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" /></>,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></>,
  document: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" /><path d="M4 19a2 2 0 0 1 2-2h13" /></>,
  play: <><circle cx="12" cy="12" r="9" /><path d="m10 8.5 5.5 3.5-5.5 3.5v-7Z" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  rocket: <><path d="M12 15c-2-2-3-5-1-9 1.5-2 4-3 8-3 0 4-1 6.5-3 8-4 2-7 1-9-1" /><path d="M9 12 5 13l-2 4 4-1M12 15l-1 4-4 2 1-4" /><circle cx="15" cy="9" r="1.5" /></>,
  scale: <><path d="M12 3v18M5 21h14M5 7h14" /><path d="m5 7-3 7h6L5 7ZM19 7l-3 7h6l-3-7Z" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  swap: <><path d="M4 8h14l-3-3M20 16H6l3 3" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14.6-4.5L4 8" /><path d="M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16" /><path d="M20 20v-4h-4" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  signal: <><path d="M5 19v-3M10 19v-7M15 19V8M20 19V4" /></>,
  news: <><rect x="3" y="4" width="15" height="16" rx="2" /><path d="M18 8h3v10a2 2 0 0 1-2 2M7 8h7M7 12h7M7 16h4" /></>,
  megaphone: <><path d="M3 10v4a1 1 0 0 0 1 1h3l9 5V4L7 9H4a1 1 0 0 0-1 1Z" /><path d="M19 9a3 3 0 0 1 0 6" /></>,
  handshake: <><path d="m3 11 4-4 4 2 3-2 7 5-4 4" /><path d="m7 7 7 7M9 15l2 2M12 12l3 3M3 11l5 5 2 1" /></>,
  apple: <><path d="M16.5 13c0-2.4 2-3.5 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.8C7 7.8 5 9.3 5 12.6c0 2 .8 4.2 1.7 5.6.8 1.1 1.5 2.1 2.6 2 1-.1 1.4-.7 2.7-.7s1.6.7 2.7.7c1.1 0 1.8-1.1 2.5-2.1.8-1.2 1.1-2.3 1.1-2.4 0 0-1.8-.7-1.8-2.7Z" /><path d="M14.5 6c.6-.7 1-1.7.9-2.7-.9.1-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" /></>,
  android: <><path d="M6 10a6 6 0 0 1 12 0v7H6v-7Z" /><path d="M8 4.5 9.5 7M16 4.5 14.5 7M9.5 10.5h.01M14.5 10.5h.01M6 17v3M18 17v3" /></>,
  windows: <><path d="M3 5.5 10.5 4.5v7H3v-6ZM12 4.3 21 3v8.5h-9V4.3ZM3 12.5h7.5v7L3 18.5v-6ZM12 12.5h9V21l-9-1.3v-7.2Z" /></>,
  browser: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M6.5 6.5h.01M9 6.5h.01" /></>,
  qr: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4" /></>,
  gold: <><path d="M4 18 6.5 12h5L14 18H4ZM10 18l2.5-6h5L20 18" /><path d="M7.5 12 10 6h4l2.5 6" /></>,
  oil: <path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11Z" />,
  building: <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3" /></>,
  arrowUp: <path d="M12 19V5M6 11l6-6 6 6" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  sparkle: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
  infinity: <path d="M7 15c-1.7 0-3-1.3-3-3s1.3-3 3-3c3 0 7 6 10 6 1.7 0 3-1.3 3-3s-1.3-3-3-3c-3 0-7 6-10 6Z" />,
} satisfies Record<string, ReactNode>;

export type GlyphName = keyof typeof GLYPHS;

export function Glyph({ name, className = "size-6", strokeWidth = 2 }: { name: GlyphName; className?: string; strokeWidth?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {GLYPHS[name]}
    </svg>
  );
}

/** Home-5 icon tile: purple gradient square with a gold glyph (light surfaces) or a lilac tile with a white glyph (dark). */
export function GlyphTile({ name, tone = "light", size = "md", className = "" }: { name: GlyphName; tone?: "light" | "dark"; size?: "sm" | "md" | "lg"; className?: string }) {
  const box = { sm: "size-10 rounded-xl", md: "size-14 rounded-2xl", lg: "size-20 rounded-[1.5rem]" }[size];
  const glyph = { sm: "size-5", md: "size-7", lg: "size-10" }[size];
  const fill =
    tone === "light"
      ? "bg-[linear-gradient(135deg,#8547c2_0%,#5f259e_55%,#3d1766_100%)] text-gold-400 shadow-[0_12px_24px_-10px_rgb(95_37_158/0.7)] ring-white/40"
      : "bg-[linear-gradient(150deg,#9a5fd6_0%,#7c3fbd_50%,#6e33b0_100%)] text-white shadow-[0_12px_24px_-10px_rgb(20_6_40/0.7)] ring-white/30";
  return (
    <span className={`grid shrink-0 place-items-center ring-1 ${box} ${fill} ${className}`}>
      <Glyph name={name} className={glyph} />
    </span>
  );
}

/**
 * Home-5 feature panel used in place of old banner/illustration images: purple gradient, ribbons, inner frame,
 * an oversized glyph watermark and whatever scene is passed as children.
 */
export function ArtPanel({
  id,
  glyph,
  tone = "purple",
  className = "",
  children,
}: {
  id: string;
  glyph?: GlyphName;
  tone?: "purple" | "gold" | "light";
  className?: string;
  children?: ReactNode;
}) {
  const surface = {
    purple: "bg-[linear-gradient(135deg,#5f259e_0%,#3d1766_45%,#22103a_100%)] text-white ring-white/10",
    gold: "bg-[linear-gradient(135deg,#ffe27a_0%,#fdce2a_45%,#e0a800_100%)] text-brand-950 ring-gold-300",
    light: "bg-[linear-gradient(160deg,#ffffff_0%,#f7f3fb_60%,#efe6fa_100%)] text-brand-950 ring-brand-300/40",
  }[tone];
  const watermark = tone === "purple" ? "text-white/[0.06]" : "text-brand-700/[0.08]";
  return (
    <div className={`relative isolate overflow-hidden rounded-[2rem] p-6 ring-1 shadow-[0_30px_60px_-30px_rgb(61_23_102/0.65)] sm:p-8 ${surface} ${className}`}>
      <Ribbons id={`art-${id}`} tone={tone === "purple" ? "dark" : "light"} className="inset-0 -z-10 h-full w-full" />
      <div aria-hidden className={`pointer-events-none absolute inset-3 -z-10 rounded-[1.5rem] border ${tone === "purple" ? "border-white/15" : "border-brand-700/10"}`} />
      {glyph && <Glyph name={glyph} strokeWidth={1.2} className={`pointer-events-none absolute -right-8 -bottom-8 -z-10 size-56 ${watermark}`} />}
      {children}
    </div>
  );
}

/** Phone frame (CSS) for hand-built app screens. */
export function PhoneMock({ children, className = "", tilt = false }: { children: ReactNode; className?: string; tilt?: boolean }) {
  return (
    <div className={`relative w-[15rem] ${tilt ? "-rotate-6" : ""} ${className}`}>
      <div className="rounded-[2.4rem] border-[8px] border-[#2a1260] bg-white p-4 pb-3 text-[#1c0b3a] shadow-[0_40px_70px_-25px_rgb(10_2_25/0.8)]">
        <div aria-hidden className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#2a1260]/15" />
        {children}
      </div>
    </div>
  );
}

/** Laptop / desktop frame (CSS) for hand-built terminal screens. */
export function ScreenMock({ children, className = "", kind = "laptop" }: { children: ReactNode; className?: string; kind?: "laptop" | "desktop" | "browser" }) {
  return (
    <div className={`relative ${className}`}>
      <div className={`overflow-hidden border-[#2a1260] bg-white text-[#1c0b3a] shadow-[0_40px_70px_-30px_rgb(10_2_25/0.8)] ${kind === "browser" ? "rounded-2xl border" : "rounded-t-2xl border-[8px] border-b-[10px]"}`}>
        {kind === "browser" && (
          <div className="flex items-center gap-1.5 border-b border-[#eee8f8] bg-[#f6f2fd] px-3 py-2">
            <span className="size-2.5 rounded-full bg-rose-400" />
            <span className="size-2.5 rounded-full bg-amber-400" />
            <span className="size-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 h-4 flex-1 rounded-full bg-white ring-1 ring-[#e6ddf6]" />
          </div>
        )}
        {children}
      </div>
      {kind === "laptop" && <div aria-hidden className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-[#3a1d70] to-[#1c0b3a]" />}
      {kind === "desktop" && (
        <div aria-hidden className="mx-auto flex flex-col items-center">
          <span className="h-8 w-16 bg-gradient-to-b from-[#3a1d70] to-[#2a1260]" />
          <span className="h-2 w-40 rounded-full bg-[#1c0b3a]" />
        </div>
      )}
    </div>
  );
}

/** Mini candlestick chart for mock screens. Deterministic so server and client render the same. */
export function MiniCandles({ className = "h-28 w-full", count = 22 }: { className?: string; count?: number }) {
  const w = 100 / count;
  const bars: { i: number; open: number; close: number; high: number; low: number; up: boolean }[] = [];
  for (let i = 0; i < count; i++) {
    const open = i === 0 ? 50 : bars[i - 1].close;
    const move = Math.sin(i * 1.7) * 9 + Math.cos(i * 0.6) * 5 + 1.4;
    const close = Math.min(88, Math.max(12, open + move));
    const high = Math.max(open, close) + 4 + (i % 3);
    const low = Math.min(open, close) - 4 - (i % 2) * 2;
    bars.push({ i, open, close, high, low, up: close >= open });
  }
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={className}>
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#e6ddf6" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
      ))}
      {bars.map((b) => {
        const x = b.i * w + w / 2;
        const top = 100 - Math.max(b.open, b.close);
        const height = Math.max(Math.abs(b.close - b.open), 1.2);
        const color = b.up ? "#10b981" : "#f43f5e";
        return (
          <g key={b.i}>
            <line x1={x} x2={x} y1={100 - b.high} y2={100 - b.low} stroke={color} strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <rect x={x - w * 0.3} y={top} width={w * 0.6} height={height} fill={color} rx="0.3" />
          </g>
        );
      })}
    </svg>
  );
}

/** Small white quote chip used around art panels (e.g. "EURUSD 1.0842 ▲"). */
export function FloatChip({ glyph, title, sub, className = "" }: { glyph?: GlyphName; title: string; sub?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-[#e6ddf6] bg-white px-4 py-3 text-[#1c0b3a] shadow-[0_24px_40px_-20px_rgb(10_2_25/0.7)] ${className}`}>
      {glyph && <GlyphTile name={glyph} size="sm" />}
      <div className="min-w-0">
        <p className="text-sm font-bold">{title}</p>
        {sub && <p className="text-xs text-[#6b5c88]">{sub}</p>}
      </div>
    </div>
  );
}

/** Payment / brand wordmark chip (replaces raster logos): a coloured monogram plus the name. */
export function BrandChip({ name, mark, color = "#5f259e", className = "" }: { name: string; mark?: string; color?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl text-xs font-extrabold text-white shadow-inner" style={{ background: color }}>
        {mark ?? name.slice(0, 2).toUpperCase()}
      </span>
      <span className="font-display text-sm font-semibold">{name}</span>
    </span>
  );
}
