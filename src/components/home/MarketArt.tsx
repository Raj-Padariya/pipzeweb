import type { ReactNode } from "react";

export type MarketKey = "forex" | "indices" | "metals" | "energies" | "futures" | "crypto";

const GOLD = ["#fff3c4", "#fdce2a", "#e0a500"];
const PURPLE = ["#d4b3f5", "#8547c2", "#3d1766"];
const SILVER = ["#ffffff", "#d9d3e4", "#8a8398"];

function Defs() {
  return (
    <defs>
      <linearGradient id="ma-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={GOLD[0]} />
        <stop offset="0.45" stopColor={GOLD[1]} />
        <stop offset="1" stopColor={GOLD[2]} />
      </linearGradient>
      <linearGradient id="ma-purple" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={PURPLE[0]} />
        <stop offset="0.5" stopColor={PURPLE[1]} />
        <stop offset="1" stopColor={PURPLE[2]} />
      </linearGradient>
      <linearGradient id="ma-silver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={SILVER[0]} />
        <stop offset="0.5" stopColor={SILVER[1]} />
        <stop offset="1" stopColor={SILVER[2]} />
      </linearGradient>
      <linearGradient id="ma-barrel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2a0f4a" />
        <stop offset="0.38" stopColor="#8547c2" />
        <stop offset="0.55" stopColor="#b088ee" />
        <stop offset="1" stopColor="#2a0f4a" />
      </linearGradient>
      <linearGradient id="ma-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8547c2" stopOpacity="0.55" />
        <stop offset="1" stopColor="#8547c2" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="ma-glow">
        <stop offset="0" stopColor="#8547c2" stopOpacity="0.55" />
        <stop offset="1" stopColor="#8547c2" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Sparkle({ x, y, size = 1, delay = "0s" }: { x: number; y: number; size?: number; delay?: string }) {
  return (
    // The twinkle keyframes animate `transform`, which would override an SVG transform attribute on the same node.
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
        fill="#fdce2a"
        className="animate-twinkle [transform-box:fill-box] [transform-origin:center] motion-reduce:animate-none"
        style={{ animationDelay: delay }}
      />
    </g>
  );
}

type CoinProps = { cx: number; cy: number; r: number; tone: "gold" | "purple" | "silver"; symbol?: string; icon?: keyof typeof ICONS };

function Coin({ cx, cy, r, tone, symbol, icon }: CoinProps) {
  const edge = tone === "gold" ? "#b07d00" : tone === "purple" ? "#2a0f4a" : "#6f6880";
  const ink = tone === "purple" ? "#ffffff" : "#3d1766";
  const fontSize = (symbol?.length ?? 1) > 1 ? r * 0.7 : r * 0.95;
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.14} r={r} fill={edge} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#ma-${tone})`} />
      <circle cx={cx} cy={cy} r={r * 0.78} fill="none" stroke={ink} strokeOpacity="0.25" strokeWidth={r * 0.05} />
      <ellipse cx={cx - r * 0.35} cy={cy - r * 0.45} rx={r * 0.28} ry={r * 0.12} fill="#ffffff" opacity="0.35" transform={`rotate(-30 ${cx - r * 0.35} ${cy - r * 0.45})`} />
      {icon ? (
        <path d={ICONS[icon]} transform={`translate(${cx - r * 0.5} ${cy - r * 0.5}) scale(${r / 24})`} fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <text x={cx} y={cy + r * 0.04} textAnchor="middle" dominantBaseline="central" fontSize={fontSize} fontWeight={800} fill={ink}>
          {symbol}
        </text>
      )}
    </g>
  );
}

function Glow() {
  return <circle cx="200" cy="165" r="150" fill="url(#ma-glow)" />;
}

function Shadow({ cx = 200, cy = 280, rx = 120 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry="12" fill="#000000" opacity="0.45" />;
}

// 24x24 stroke icons stamped on the coins.
const ICONS = {
  bars: "M4 20h16M7 16v-4M12 16V8M17 16V5",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  flame: "M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-5 1-8z",
  drop: "M12 3C9 8 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 8 12 3z",
  bolt: "M13 2L5 14h6l-1 8 8-12h-6z",
  hourglass: "M7 3h10M7 21h10M8 3c0 4 4 6 4 9s-4 5-4 9M16 3c0 4-4 6-4 9s4 5 4 9",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 3",
};

type Token = { tone: CoinProps["tone"]; symbol?: string; icon?: keyof typeof ICONS };

function Floating({ children, dy, dur, begin = "0s" }: { children: ReactNode; dy: number; dur: string; begin?: string }) {
  return (
    <g>
      <animateTransform attributeName="transform" type="translate" values={`0 0;0 ${dy};0 0`} dur={dur} begin={begin} repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" />
      {children}
    </g>
  );
}

// Every market shares the forex composition: two big coins, two satellites, swap arrows and a dashed orbit.
function CoinScene({ back, front, top, bottom }: { back: Token; front: Token; top: Token; bottom: Token }) {
  return (
    <>
      <Glow />
      <ellipse cx="200" cy="175" rx="175" ry="58" fill="none" stroke="#fdce2a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 8" transform="rotate(-12 200 175)" className="animate-flow-dash motion-reduce:animate-none" />
      <Shadow cy={275} rx={110} />
      <Floating dy={-5} dur="5s">
        <Coin cx={155} cy={178} r={68} {...back} />
      </Floating>
      <Floating dy={-8} dur="4.2s" begin="0.6s">
        <Coin cx={245} cy={138} r={62} {...front} />
      </Floating>
      <Floating dy={-10} dur="3.6s" begin="1.1s">
        <Coin cx={82} cy={82} r={26} {...top} />
      </Floating>
      <Floating dy={-9} dur="3.9s" begin="0.3s">
        <Coin cx={335} cy={248} r={24} {...bottom} />
      </Floating>
      <path d="M300 52 A 70 70 0 0 1 350 118" fill="none" stroke="#fdce2a" strokeWidth="5" strokeLinecap="round" />
      <path d="M338 104 l12 16 l8 -18" fill="none" stroke="#fdce2a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 262 A 70 70 0 0 1 52 196" fill="none" stroke="#b088ee" strokeWidth="5" strokeLinecap="round" />
      <path d="M62 212 l-10 -16 l-8 18" fill="none" stroke="#b088ee" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Sparkle x={360} y={60} />
      <Sparkle x={40} y={140} size={0.7} delay="1.2s" />
      <Sparkle x={290} y={290} size={0.8} delay="2s" />
    </>
  );
}

const sceneTokens: Record<MarketKey, Parameters<typeof CoinScene>[0]> = {
  forex: { back: { tone: "purple", symbol: "€" }, front: { tone: "gold", symbol: "$" }, top: { tone: "silver", symbol: "£" }, bottom: { tone: "gold", symbol: "¥" } },
  indices: { back: { tone: "purple", icon: "bars" }, front: { tone: "gold", icon: "trend" }, top: { tone: "silver", symbol: "%" }, bottom: { tone: "gold", symbol: "+" } },
  metals: { back: { tone: "silver", symbol: "Ag" }, front: { tone: "gold", symbol: "Au" }, top: { tone: "purple", symbol: "Pt" }, bottom: { tone: "gold", symbol: "Pd" } },
  energies: { back: { tone: "purple", icon: "flame" }, front: { tone: "gold", icon: "drop" }, top: { tone: "silver", icon: "bolt" }, bottom: { tone: "gold", icon: "flame" } },
  futures: { back: { tone: "purple", icon: "hourglass" }, front: { tone: "gold", icon: "calendar" }, top: { tone: "silver", icon: "clock" }, bottom: { tone: "gold", symbol: "%" } },
  crypto: { back: { tone: "purple", symbol: "Ξ" }, front: { tone: "gold", symbol: "₿" }, top: { tone: "silver", symbol: "Ł" }, bottom: { tone: "gold", symbol: "Ð" } },
};

export function MarketArt({ market, className }: { market: MarketKey; className?: string }) {
  return (
    <svg viewBox="0 0 400 320" aria-hidden className={`font-display ${className ?? ""}`}>
      <Defs />
      <CoinScene {...sceneTokens[market]} />
    </svg>
  );
}

const iconPaths: Record<MarketKey, ReactNode> = {
  forex: (
    <>
      <path d="M4 8h14l-3.5-3.5" />
      <path d="M20 16H6l3.5 3.5" />
      <circle cx="12" cy="12" r="0.5" />
    </>
  ),
  indices: (
    <>
      <path d="M3 20h18" />
      <path d="M6 16v-3M10 16V9M14 16v-5M18 16V6" />
      <path d="M5 9l4-4 4 3 6-5" />
    </>
  ),
  metals: (
    <>
      <path d="M2.5 19h19l-3-6.5h-13z" />
      <path d="M7 12.5L9 7h6l2 5.5" />
      <path d="M12 3v1.5M17.5 4.5l-1 1M6.5 4.5l1 1" />
    </>
  ),
  energies: <path d="M12 2.5c1.2 3.2 6 5.6 6 11a6 6 0 0 1-12 0c0-2.6 1.3-4.4 2.6-5.6 0 2.3 1.1 3.6 2.4 3.6 0-3.4-1-5.6 1-9z" />,
  futures: (
    <>
      <rect x="3" y="4.5" width="18" height="16" rx="3" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
      <path d="M7 17l3-3 2.5 2 4.5-4" />
    </>
  ),
  crypto: (
    <>
      <path d="M8.5 6h5.2a2.8 2.8 0 0 1 0 5.6H8.5zM8.5 11.6h6.2a3.2 3.2 0 0 1 0 6.4H8.5zM8.5 6v12" />
      <path d="M10.5 3.5V6M13.5 3.5V6M10.5 18v2.5M13.5 18v2.5M6.5 6h2M6.5 18h2" />
    </>
  ),
};

export function MarketIcon({ market, className }: { market: MarketKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[market]}
    </svg>
  );
}
