import type { ReactNode } from "react";
import { Ribbons } from "@/components/home5/Platforms";

// Hand-drawn platform scenes (device frames, mini app screens, charts) that replace the old raster screenshots.

const GLYPHS = {
  chart: "M3 3v18h18M7 15l4-4 3 3 5-6",
  candles: "M7 3v3M7 17v4M5 6h4v11H5zM17 3v4M17 15v6M15 7h4v8h-4z",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  news: "M4 5h16v14H4zM8 9h8M8 13h5",
  card: "M3 7h18v12H3zM3 11h18M7 15h3",
  bell: "M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0",
  headset: "M4 14v-2a8 8 0 0116 0v2M4 14h3v6H5a1 1 0 01-1-1zM20 14h-3v6h2a1 1 0 001-1z",
  document: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  cursor: "M5 3l14 7-6 2-2 6zM13 12l5 5",
  wave: "M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0M3 20h18",
  pencil: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  sliders: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12h.01",
  move: "M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3",
  windows: "M3 4h8v7H3zM13 4h8v7h-8zM3 13h8v7H3zM13 13h8v7h-8z",
  tap: "M9 11V5a2 2 0 014 0v6M13 10a2 2 0 014 0v2M17 12a2 2 0 014 0v3a7 7 0 01-7 7h-1a7 7 0 01-6-3.5L4 15a2 2 0 013-2.5l2 2",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9z",
  check: "m5 12.5 4.5 4.5L19 7.5",
  coins: "M9 13A5 5 0 109 3a5 5 0 000 10zM15 21a5 5 0 100-10M7 8h4M9 6v4",
  building: "M4 21h16M6 21V8l6-4 6 4v13M10 21v-5h4v5M9 11h.01M15 11h.01",
  drop: "M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z",
  pie: "M12 3v9h9a9 9 0 11-9-9zM15 3.5A9 9 0 0120.5 9H15z",
  briefcase: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  scroll: "M6 4h12v16H6zM9 8h6M9 12h6M9 16h3",
  download: "M12 4v12m0 0-5-5m5 5 5-5M5 20h14",
  desktop: "M3 5h18v11H3zM8 20h8M12 16v4",
  browser: "M3 6h18v13H3zM3 10h18M7 8h.01M10 8h.01",
  phone: "M7 3h10v18H7zM11 18h2",
  users: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a6 6 0 0112 0v1M16 3.5a4 4 0 010 7.5M22 21v-1a6 6 0 00-4-5.6",
  user: "M12 11a4 4 0 100-8 4 4 0 000 8zM4 21v-1a8 8 0 0116 0v1",
  lock: "M5 11h14v10H5zM8 11V8a4 4 0 018 0v3",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  rocket: "M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12zM14 9h.01",
  signal: "M4 20v-4M9 20v-8M14 20V8M19 20V4",
  swap: "M4 8h14l-3-3M20 16H6l3 3",
  trophy: "M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 21h8M9 18h6",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
  dollar: "M12 3v18M16 7.5C16 6 14.2 5 12 5S8 6 8 8s2 2.7 4 3 4 1 4 3-1.8 3-4 3-4-1-4-2.5",
  history: "M3 12a9 9 0 103-6.7M3 4v4h4M12 8v4l3 2",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z",
  play: "M12 21a9 9 0 100-18 9 9 0 000 18zM10 8.5v7l6-3.5z",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18h2v2M18 18h2v2h-2",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
} as const;

export type GlyphName = keyof typeof GLYPHS;

export function Glyph({ name, className = "size-5", strokeWidth = 1.8 }: { name: GlyphName; className?: string; strokeWidth?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={GLYPHS[name]} />
    </svg>
  );
}

const appleLogo =
  "M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z";

const OS_PATHS = {
  apple: appleLogo,
  android:
    "M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z",
  windows: "M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z",
} as const;

export type OsName = keyof typeof OS_PATHS;

export function OsMark({ os, className = "size-5" }: { os: OsName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={OS_PATHS[os]} />
    </svg>
  );
}

const tileSizes = {
  xs: ["size-8 rounded-lg", "size-4"],
  sm: ["size-10 rounded-xl", "size-5"],
  md: ["size-12 rounded-2xl", "size-6"],
  lg: ["size-16 rounded-[1.25rem]", "size-8"],
} as const;

// Home-5 icon tile: purple gradient square with a gold line glyph.
export function GlyphTile({
  glyph,
  os,
  tone = "light",
  size = "md",
  className = "",
}: {
  glyph?: GlyphName;
  os?: OsName;
  tone?: "light" | "dark";
  size?: keyof typeof tileSizes;
  className?: string;
}) {
  const [box, icon] = tileSizes[size];
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] text-gold-400 ${
        tone === "dark" ? "ring-1 ring-white/15" : "shadow-[0_12px_24px_-14px_rgb(61_23_102/0.7)]"
      } ${box} ${className}`}
    >
      {os ? <OsMark os={os} className={icon} /> : glyph && <Glyph name={glyph} className={icon} />}
    </span>
  );
}

export const lightCard = "rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]";
export const darkCard = "rounded-[1.75rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] ring-1 ring-white/10 transition hover:ring-gold-400/40";
export const purpleFeature = "bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)]";

const panelTones = {
  purple: "theme-dark bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] text-ink",
  gold: "bg-gold-400 text-brand-950",
  light: "bg-surface-muted ring-1 ring-brand-300/40",
} as const;

// Gradient stage with sculpted ribbons, an inner frame and a faint glyph watermark; holds a hand-built scene.
export function ArtPanel({
  id,
  glyph,
  tone = "purple",
  className = "",
  children,
}: {
  id: string;
  glyph?: GlyphName;
  tone?: keyof typeof panelTones;
  className?: string;
  children?: ReactNode;
}) {
  const dark = tone === "purple";
  return (
    <div className={`relative isolate overflow-hidden rounded-[2rem] ${panelTones[tone]} ${className}`}>
      <Ribbons id={id} tone={dark ? "dark" : "light"} className="inset-0 h-full w-full" />
      <div aria-hidden className={`pointer-events-none absolute inset-3 rounded-[1.5rem] ring-1 ${dark ? "ring-white/10" : "ring-brand-950/10"}`} />
      {glyph && (
        <span aria-hidden className={`pointer-events-none absolute -right-8 -bottom-8 ${dark ? "text-white/5" : "text-brand-950/10"}`}>
          <Glyph name={glyph} strokeWidth={1.2} className="size-48" />
        </span>
      )}
      <div className="relative h-full">{children}</div>
    </div>
  );
}

export function PhoneMock({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`theme-light relative rounded-[2.25rem] bg-brand-950 p-2 shadow-[0_30px_60px_-28px_rgb(20_6_40/0.7)] ring-1 ring-white/15 ${className}`}>
      <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[1.75rem] bg-white text-ink">
        <div aria-hidden className="mx-auto mt-2 h-4 w-16 shrink-0 rounded-full bg-brand-950" />
        {children}
      </div>
    </div>
  );
}

function WindowBar({ title }: { title?: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-line bg-surface-muted px-3 py-2">
      <span aria-hidden className="size-2 rounded-full bg-rose-400" />
      <span aria-hidden className="size-2 rounded-full bg-gold-400" />
      <span aria-hidden className="size-2 rounded-full bg-emerald-400" />
      {title && <span className="ml-2 truncate rounded-md bg-white px-2 py-0.5 text-[10px] font-medium text-muted">{title}</span>}
    </div>
  );
}

export function ScreenMock({
  kind = "browser",
  title,
  children,
  className = "",
}: {
  kind?: "browser" | "laptop" | "desktop";
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  if (kind === "browser") {
    return (
      <div className={`theme-light overflow-hidden rounded-[1.25rem] bg-white text-ink shadow-[0_24px_50px_-30px_rgb(61_23_102/0.55)] ring-1 ring-brand-300/40 ${className}`}>
        <WindowBar title={title} />
        {children}
      </div>
    );
  }
  const screen = (
    <div className="theme-light overflow-hidden rounded-[0.75rem] bg-white text-ink">
      <WindowBar title={title} />
      {children}
    </div>
  );
  if (kind === "laptop") {
    return (
      <div className={`relative ${className}`}>
        <div className="mx-[6%] rounded-t-[1.25rem] bg-brand-950 p-2 pb-2.5 shadow-[0_30px_60px_-30px_rgb(20_6_40/0.7)] ring-1 ring-white/15">{screen}</div>
        <div aria-hidden className="relative h-3 rounded-b-[1rem] bg-gradient-to-b from-brand-300 to-brand-500">
          <span className="absolute top-0 left-1/2 h-1 w-16 -translate-x-1/2 rounded-b-md bg-brand-700/40" />
        </div>
      </div>
    );
  }
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-[1.25rem] bg-brand-950 p-2 shadow-[0_30px_60px_-30px_rgb(20_6_40/0.7)] ring-1 ring-white/15">{screen}</div>
      <div aria-hidden className="mx-auto h-6 w-16 bg-gradient-to-b from-brand-500 to-brand-700" />
      <div aria-hidden className="mx-auto h-2 w-36 rounded-full bg-brand-700" />
    </div>
  );
}

// Deterministic walk so server and client draw the same candles.
function walk(length: number, seed: number) {
  let s = seed * 9301 + 49297;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const prices = [100];
  for (let i = 1; i <= length; i++) prices.push(prices[i - 1] + (next() - 0.46) * 3);
  return { prices, next };
}

export function MiniCandles({
  count = 20,
  seed = 7,
  tone = "light",
  line = false,
  className = "",
}: {
  count?: number;
  seed?: number;
  tone?: "light" | "dark";
  line?: boolean;
  className?: string;
}) {
  const { prices, next } = walk(count, seed);
  const candles = Array.from({ length: count }, (_, i) => {
    const open = prices[i];
    const close = prices[i + 1];
    return { open, close, high: Math.max(open, close) + next() * 1.4, low: Math.min(open, close) - next() * 1.4 };
  });
  const W = count * 10;
  const H = 60;
  const max = Math.max(...candles.map((c) => c.high));
  const min = Math.min(...candles.map((c) => c.low));
  const y = (v: number) => 4 + ((max - v) / (max - min || 1)) * (H - 8);
  const up = tone === "dark" ? "fill-gold-400 stroke-gold-400" : "fill-emerald-500 stroke-emerald-500";
  const down = tone === "dark" ? "fill-brand-300 stroke-brand-300" : "fill-rose-500 stroke-rose-500";
  const path = candles.map((c, i) => `${i === 0 ? "M" : "L"}${i * 10 + 5},${y((c.open + c.close) / 2).toFixed(1)}`).join(" ");
  return (
    <svg aria-hidden viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className}>
      {candles.map((c, i) => (
        <g key={i} className={c.close >= c.open ? up : down}>
          <line x1={i * 10 + 5} x2={i * 10 + 5} y1={y(c.high)} y2={y(c.low)} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          <rect x={i * 10 + 2} width={6} y={y(Math.max(c.open, c.close))} height={Math.max(1, Math.abs(y(c.open) - y(c.close)))} rx={1} />
        </g>
      ))}
      {line && <path d={path} fill="none" className={tone === "dark" ? "stroke-white/70" : "stroke-brand-600"} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />}
    </svg>
  );
}

export function Spark({ up = true, className = "h-3 w-8" }: { up?: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 12" fill="none" className={className}>
      <path
        d={up ? "M1 10l5-3 4 2 6-5 5 2 4-4 6-1" : "M1 2l5 3 4-2 6 5 5-2 4 4 6 1"}
        className={up ? "stroke-emerald-500" : "stroke-rose-500"}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Decorative QR-style tile; three finder squares plus a seeded module pattern.
export function QrArt({ className = "" }: { className?: string }) {
  const N = 21;
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  let s = 11;
  let d = "";
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      s = (s * 16807) % 2147483647;
      if (!inFinder(x, y) && s % 5 < 2) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  const finder = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg aria-hidden viewBox="-1 -1 23 23" shapeRendering="crispEdges" className={className}>
      <path d={`${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}`} fillRule="evenodd" className="fill-brand-950" />
      <path d={d} className="fill-brand-950" />
    </svg>
  );
}

export function FloatChip({ glyph, label, sub, className = "" }: { glyph: GlyphName; label: string; sub?: string; className?: string }) {
  return (
    <div
      className={`theme-light flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2 text-ink shadow-[0_18px_40px_-20px_rgb(61_23_102/0.55)] ring-1 ring-brand-300/40 ${className}`}
    >
      <GlyphTile glyph={glyph} size="xs" />
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-xs font-bold">{label}</span>
        {sub && <span className="block truncate text-[10px] text-muted">{sub}</span>}
      </span>
    </div>
  );
}

const SYMBOLS = ["EURUSD", "XAUUSD", "GBPUSD", "USDJPY", "US30", "USOIL"];

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span aria-hidden className={`block h-1.5 rounded-full bg-brand-300/60 ${w} ${className}`} />;
}

function ScreenHead({ title, glyph }: { title: string; glyph: GlyphName }) {
  return (
    <div className="flex items-center justify-between px-3 pt-2 pb-1.5">
      <span className="text-[11px] font-bold">{title}</span>
      <Glyph name={glyph} className="size-3.5 text-brand-700" />
    </div>
  );
}

function SymbolRows({ count = 5, double = false }: { count?: number; double?: boolean }) {
  return (
    <ul className="divide-y divide-line px-3">
      {SYMBOLS.slice(0, count).map((s, i) => {
        const up = i % 3 !== 1;
        return (
          <li key={s} className="flex items-center justify-between gap-2 py-1.5">
            <span className="text-[10px] font-bold">{s}</span>
            {double ? (
              <span className="flex gap-1">
                <span className="h-3 w-7 rounded bg-rose-500/15" />
                <span className="h-3 w-7 rounded bg-emerald-500/15" />
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <Spark up={up} className="h-2.5 w-7" />
                <span className={`h-3 w-7 rounded ${up ? "bg-emerald-500/20" : "bg-rose-500/20"}`} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function TradeButtons() {
  return (
    <div className="grid grid-cols-2 gap-1.5 px-3">
      <span className="grid h-6 place-items-center rounded-md bg-rose-500 text-[9px] font-bold text-white">Sell</span>
      <span className="grid h-6 place-items-center rounded-md bg-emerald-500 text-[9px] font-bold text-white">Buy</span>
    </div>
  );
}

export type ScreenKind = "account" | "markets" | "trade" | "news" | "portfolio" | "quotes" | "chart" | "positions" | "history" | "settings";

const SCREEN_GLYPH: Record<ScreenKind, GlyphName> = {
  account: "user",
  markets: "globe",
  trade: "candles",
  news: "news",
  portfolio: "pie",
  quotes: "signal",
  chart: "chart",
  positions: "briefcase",
  history: "history",
  settings: "gear",
};

const SCREEN_TITLE: Record<ScreenKind, string> = {
  account: "Open Account",
  markets: "Markets",
  trade: "XAUUSD",
  news: "News",
  portfolio: "Portfolio",
  quotes: "Quotes",
  chart: "Chart",
  positions: "Trade",
  history: "History",
  settings: "Settings",
};

function ScreenBody({ kind }: { kind: ScreenKind }) {
  switch (kind) {
    case "account":
      return (
        <div className="flex flex-1 flex-col gap-2 px-3 pt-1">
          <span className="mx-auto grid size-10 place-items-center rounded-full bg-brand-700/10 text-brand-700">
            <Glyph name="user" className="size-5" />
          </span>
          {["w-10", "w-14", "w-12"].map((w) => (
            <div key={w} className="grid gap-1">
              <Bar w={w} />
              <span className="h-5 rounded-md ring-1 ring-line" />
            </div>
          ))}
          <span className="mt-1 grid h-6 place-items-center rounded-full bg-gold-400 text-[9px] font-bold text-brand-950">Continue</span>
          <span className="flex items-center justify-center gap-1 text-[9px] font-semibold text-emerald-600">
            <Glyph name="shield" className="size-3" /> Verified
          </span>
        </div>
      );
    case "markets":
      return (
        <>
          <div className="mx-3 flex items-center gap-1.5 rounded-full bg-surface-muted px-2 py-1">
            <Glyph name="search" className="size-3 text-muted" />
            <Bar w="w-12" />
          </div>
          <div className="mt-2 flex gap-1 px-3">
            {["Forex", "Indices", "Metals"].map((c, i) => (
              <span key={c} className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${i === 0 ? "bg-brand-700 text-white" : "bg-surface-muted text-muted"}`}>
                {c}
              </span>
            ))}
          </div>
          <SymbolRows count={6} />
        </>
      );
    case "quotes":
      return <SymbolRows count={6} double />;
    case "trade":
    case "chart":
      return (
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex gap-1 px-3">
            {["M1", "M5", "H1", "D1"].map((t, i) => (
              <span key={t} className={`rounded px-1 py-0.5 text-[8px] font-bold ${i === 2 ? "bg-brand-700 text-white" : "bg-surface-muted text-muted"}`}>
                {t}
              </span>
            ))}
          </div>
          <div className="mx-3 flex-1 rounded-lg bg-surface-muted p-1.5">
            <MiniCandles count={16} seed={kind === "trade" ? 3 : 8} line={kind === "chart"} className="h-full min-h-20 w-full" />
          </div>
          {kind === "trade" ? (
            <>
              <div className="grid grid-cols-2 gap-1.5 px-3 text-[8px] font-semibold text-muted">
                <span className="rounded-md bg-surface-muted px-1.5 py-1">Stop Loss</span>
                <span className="rounded-md bg-surface-muted px-1.5 py-1">Take Profit</span>
              </div>
              <TradeButtons />
            </>
          ) : (
            <div className="mx-3 h-8 rounded-lg bg-surface-muted p-1">
              <Spark up className="h-full w-full" />
            </div>
          )}
          <span className="h-1" />
        </div>
      );
    case "positions":
      return (
        <div className="grid gap-2 px-3">
          <div className="rounded-xl bg-brand-700 p-2 text-white">
            <span className="text-[8px] font-semibold text-white/70">Equity</span>
            <Bar w="w-16" className="mt-1 bg-white/60" />
          </div>
          {SYMBOLS.slice(0, 4).map((s, i) => (
            <div key={s} className="flex items-center justify-between rounded-lg ring-1 ring-line px-2 py-1.5">
              <span className="text-[9px] font-bold">
                <span className={i % 2 ? "text-rose-600" : "text-emerald-600"}>{i % 2 ? "Sell" : "Buy"}</span> {s}
              </span>
              <span className={`h-2.5 w-8 rounded ${i === 2 ? "bg-rose-500/20" : "bg-emerald-500/20"}`} />
            </div>
          ))}
        </div>
      );
    case "history":
      return (
        <ul className="grid gap-1.5 px-3">
          {SYMBOLS.slice(0, 5).map((s) => (
            <li key={s} className="flex items-center gap-2 rounded-lg bg-surface-muted px-2 py-1.5">
              <Glyph name="check" className="size-3 text-emerald-600" strokeWidth={2.4} />
              <span className="text-[9px] font-bold">{s}</span>
              <Bar w="w-8" className="ml-auto" />
            </li>
          ))}
        </ul>
      );
    case "settings":
      return (
        <ul className="grid gap-1.5 px-3">
          {(["bell", "globe", "lock", "sliders", "user"] as const).map((g, i) => (
            <li key={g} className="flex items-center gap-2 rounded-lg bg-surface-muted px-2 py-1.5">
              <Glyph name={g} className="size-3 text-brand-700" />
              <Bar w="w-10" />
              <span className={`ml-auto flex h-3 w-5 items-center rounded-full p-0.5 ${i % 2 ? "bg-line" : "justify-end bg-brand-700"}`}>
                <span className="size-2 rounded-full bg-white" />
              </span>
            </li>
          ))}
        </ul>
      );
    case "news":
      return (
        <div className="grid gap-1.5 px-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg bg-surface-muted p-2">
              <span className={`inline-block rounded px-1 text-[7px] font-bold ${i === 0 ? "bg-gold-400 text-brand-950" : "bg-brand-700/10 text-brand-700"}`}>{i === 0 ? "Live" : "Analysis"}</span>
              <Bar w="w-full" className="mt-1.5" />
              <Bar w="w-2/3" className="mt-1" />
            </div>
          ))}
          <div className="flex items-end gap-1 rounded-lg bg-surface-muted p-2">
            {[40, 70, 55, 90, 65].map((h, i) => (
              <span key={i} className="w-full rounded-sm bg-brand-500/50" style={{ height: `${h * 0.25}px` }} />
            ))}
          </div>
        </div>
      );
    case "portfolio":
      return (
        <div className="grid gap-2 px-3">
          <svg aria-hidden viewBox="0 0 42 42" className="mx-auto size-20 -rotate-90">
            <circle cx="21" cy="21" r="15.9" fill="none" strokeWidth="6" className="stroke-brand-700" strokeDasharray="45 55" />
            <circle cx="21" cy="21" r="15.9" fill="none" strokeWidth="6" className="stroke-gold-400" strokeDasharray="30 70" strokeDashoffset="-45" />
            <circle cx="21" cy="21" r="15.9" fill="none" strokeWidth="6" className="stroke-brand-300" strokeDasharray="25 75" strokeDashoffset="-75" />
          </svg>
          {[
            ["Forex", "bg-brand-700"],
            ["Indices", "bg-gold-400"],
            ["Metals", "bg-brand-300"],
          ].map(([label, dot]) => (
            <div key={label} className="flex items-center gap-2 text-[9px] font-semibold">
              <span className={`size-2 rounded-full ${dot}`} />
              {label}
              <Bar w="w-10" className="ml-auto" />
            </div>
          ))}
        </div>
      );
  }
}

// A small app screen for a phone, or (wide) a web-app layout with a side rail for laptops.
export function AppScreen({ kind, wide = false }: { kind: ScreenKind; wide?: boolean }) {
  const body = (
    <div className="flex min-w-0 flex-1 flex-col pb-2">
      <ScreenHead title={SCREEN_TITLE[kind]} glyph={SCREEN_GLYPH[kind]} />
      <ScreenBody kind={kind} />
    </div>
  );
  if (!wide) return body;
  return (
    <div className="flex aspect-[16/10]">
      <div aria-hidden className="flex w-9 shrink-0 flex-col items-center gap-2.5 bg-brand-950 py-3 text-white/60">
        {(["signal", "chart", "briefcase", "news", "gear"] as const).map((g) => (
          <Glyph key={g} name={g} className={`size-3.5 ${SCREEN_GLYPH[kind] === g ? "text-gold-400" : ""}`} />
        ))}
      </div>
      {body}
      {kind !== "trade" && kind !== "chart" && (
        <div aria-hidden className="hidden w-2/5 flex-col gap-2 border-l border-line p-2 sm:flex">
          <div className="flex-1 rounded-lg bg-surface-muted p-1.5">
            <MiniCandles count={14} seed={5} className="h-full w-full" />
          </div>
          <TradeButtons />
        </div>
      )}
    </div>
  );
}

// Trading terminal: market watch on the left, a candle chart with Sell/Buy on the right.
export function TerminalScreen({ symbol = "XAUUSD", seed = 4, className = "" }: { symbol?: string; seed?: number; className?: string }) {
  return (
    <div className={`grid grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] gap-2 p-2 ${className}`}>
      <div className="rounded-lg bg-surface-muted py-1.5">
        <p className="px-3 text-[9px] font-bold tracking-wide text-muted uppercase">Market Watch</p>
        <SymbolRows count={5} />
      </div>
      <div className="flex min-h-36 flex-col gap-1.5 rounded-lg bg-surface-muted p-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold">{symbol}</span>
          <span className="flex gap-1">
            {["M15", "H1", "H4"].map((t, i) => (
              <span key={t} className={`rounded px-1 text-[8px] font-bold ${i === 1 ? "bg-brand-700 text-white" : "text-muted"}`}>
                {t}
              </span>
            ))}
          </span>
        </div>
        <MiniCandles count={24} seed={seed} line className="w-full flex-1" />
        <div className="grid grid-cols-2 gap-1.5">
          <span className="grid h-5 place-items-center rounded bg-rose-500 text-[8px] font-bold text-white">Sell</span>
          <span className="grid h-5 place-items-center rounded bg-emerald-500 text-[8px] font-bold text-white">Buy</span>
        </div>
      </div>
    </div>
  );
}
