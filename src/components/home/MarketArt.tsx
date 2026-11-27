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

type CoinProps = { cx: number; cy: number; r: number; tone: "gold" | "purple" | "silver"; symbol: string };

function Coin({ cx, cy, r, tone, symbol }: CoinProps) {
  const edge = tone === "gold" ? "#b07d00" : tone === "purple" ? "#2a0f4a" : "#6f6880";
  const ink = tone === "purple" ? "#ffffff" : "#3d1766";
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.14} r={r} fill={edge} />
      <circle cx={cx} cy={cy} r={r} fill={`url(#ma-${tone})`} />
      <circle cx={cx} cy={cy} r={r * 0.78} fill="none" stroke={ink} strokeOpacity="0.25" strokeWidth={r * 0.05} />
      <ellipse cx={cx - r * 0.35} cy={cy - r * 0.45} rx={r * 0.28} ry={r * 0.12} fill="#ffffff" opacity="0.35" transform={`rotate(-30 ${cx - r * 0.35} ${cy - r * 0.45})`} />
      <text x={cx} y={cy + r * 0.04} textAnchor="middle" dominantBaseline="central" fontSize={r * 0.95} fontWeight={800} fill={ink}>
        {symbol}
      </text>
    </g>
  );
}

function Bar({ x, y, w, tone, label }: { x: number; y: number; w: number; tone: "gold" | "silver"; label: string }) {
  const side = tone === "gold" ? "#c48f00" : "#9a93a8";
  return (
    <g>
      <polygon points={`${x + 14},${y} ${x + w - 14},${y} ${x + w},${y + 20} ${x},${y + 20}`} fill={`url(#ma-${tone})`} />
      <polygon points={`${x},${y + 20} ${x + w},${y + 20} ${x + w},${y + 50} ${x},${y + 50}`} fill={side} />
      <polygon points={`${x},${y + 20} ${x + w},${y + 20} ${x + w},${y + 24} ${x},${y + 24}`} fill="#ffffff" opacity="0.35" />
      <text x={x + w / 2} y={y + 37} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight={800} fill="#3d1766" letterSpacing="1">
        {label}
      </text>
    </g>
  );
}

function Cube({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <polygon points="0,-20 18,-10 0,0 -18,-10" fill="#b088ee" />
      <polygon points="-18,-10 0,0 0,22 -18,12" fill="#5f259e" />
      <polygon points="18,-10 0,0 0,22 18,12" fill="#3d1766" />
    </g>
  );
}

function Glow() {
  return <circle cx="200" cy="165" r="150" fill="url(#ma-glow)" />;
}

function Shadow({ cx = 200, cy = 280, rx = 120 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry="12" fill="#000000" opacity="0.45" />;
}

function ForexScene() {
  return (
    <>
      <Glow />
      <ellipse cx="200" cy="175" rx="175" ry="58" fill="none" stroke="#fdce2a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 8" transform="rotate(-12 200 175)" />
      <Shadow cy={275} rx={110} />
      <Coin cx={155} cy={178} r={68} tone="purple" symbol="€" />
      <Coin cx={245} cy={138} r={62} tone="gold" symbol="$" />
      <Coin cx={82} cy={82} r={26} tone="silver" symbol="£" />
      <Coin cx={335} cy={248} r={24} tone="gold" symbol="¥" />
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

function IndicesScene() {
  const candles: [number, number, number, boolean][] = [
    [78, 196, 34, true], [108, 186, 26, false], [138, 172, 38, true], [168, 160, 30, true],
    [198, 168, 22, false], [228, 140, 40, true], [258, 128, 30, true], [288, 104, 42, true],
  ];
  return (
    <>
      <Glow />
      <Shadow cy={292} rx={140} />
      <rect x="40" y="44" width="320" height="236" rx="24" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.18" />
      {["#fb7185", "#fdce2a", "#34d399"].map((color, i) => (
        <circle key={color} cx={66 + i * 16} cy="70" r="5" fill={color} fillOpacity="0.85" />
      ))}
      <rect x="124" y="64" width="90" height="12" rx="6" fill="#ffffff" fillOpacity="0.1" />
      {[110, 150, 190, 230].map((y) => (
        <line key={y} x1="60" x2="340" y1={y} y2={y} stroke="#ffffff" strokeOpacity="0.07" />
      ))}
      <path d="M60 236 L90 220 L120 226 L150 200 L180 192 L210 198 L240 166 L270 156 L300 128 L340 112 L340 262 L60 262 Z" fill="url(#ma-area)" />
      {candles.map(([x, y, h, up]) => (
        <g key={x}>
          <line x1={x} x2={x} y1={y - 10} y2={y + h + 10} stroke={up ? "#34d399" : "#fb7185"} strokeWidth="2" />
          <rect x={x - 7} y={y} width="14" height={h} rx="3" fill={up ? "#34d399" : "#fb7185"} />
        </g>
      ))}
      <path d="M60 236 L90 220 L120 226 L150 200 L180 192 L210 198 L240 166 L270 156 L300 128 L340 112" fill="none" stroke="#fdce2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="340" cy="112" r="14" fill="#fdce2a" fillOpacity="0.25" className="animate-twinkle [transform-box:fill-box] [transform-origin:center] motion-reduce:animate-none" />
      <circle cx="340" cy="112" r="6" fill="#fdce2a" />
      <g transform="translate(318 54)">
        <circle r="22" cx="22" cy="22" fill="url(#ma-gold)" />
        <path d="M22 32 V12 M14 20 l8 -8 l8 8" fill="none" stroke="#3d1766" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function MetalsScene() {
  return (
    <>
      <Glow />
      <Shadow cy={262} rx={165} />
      <Bar x={52} y={200} w={110} tone="gold" label="XAU 999.9" />
      <Bar x={168} y={200} w={110} tone="gold" label="XAU 999.9" />
      <Bar x={284} y={200} w={96} tone="silver" label="XAG 999.9" />
      <Bar x={110} y={150} w={110} tone="gold" label="XAU 999.9" />
      <Bar x={226} y={150} w={110} tone="silver" label="XAG 999.9" />
      <Bar x={168} y={100} w={110} tone="gold" label="XAU 999.9" />
      <Sparkle x={150} y={92} />
      <Sparkle x={300} y={130} size={0.8} delay="1s" />
      <Sparkle x={70} y={180} size={0.7} delay="2.1s" />
      <Sparkle x={350} y={180} size={0.6} delay="0.6s" />
    </>
  );
}

function EnergiesScene() {
  const flame = "M0 -62 C 18 -32 46 -10 46 22 C 46 48 26 64 0 64 C -26 64 -46 48 -46 22 C -46 0 -30 -16 -20 -26 C -18 -6 -8 4 2 4 C -2 -20 -10 -40 0 -62 Z";
  return (
    <>
      <Glow />
      <Shadow cx={190} cy={282} rx={130} />
      <rect x="90" y="88" width="150" height="176" fill="url(#ma-barrel)" />
      <ellipse cx="165" cy="264" rx="75" ry="18" fill="url(#ma-barrel)" />
      <path d="M90 140 A 75 18 0 0 0 240 140" fill="none" stroke="#1b0930" strokeWidth="5" />
      <path d="M90 214 A 75 18 0 0 0 240 214" fill="none" stroke="#1b0930" strokeWidth="5" />
      <ellipse cx="165" cy="88" rx="75" ry="18" fill="#b088ee" />
      <ellipse cx="165" cy="88" rx="62" ry="13" fill="#5f259e" />
      <ellipse cx="195" cy="86" rx="11" ry="5" fill="#d4b3f5" />
      <rect x="128" y="158" width="74" height="38" rx="10" fill="#140822" fillOpacity="0.6" />
      <text x="165" y="177" textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight={800} fill="#fdce2a" letterSpacing="2">OIL</text>
      <g transform="translate(300 196)">
        <path d={flame} fill="url(#ma-gold)" />
        <path d={flame} transform="translate(0 22) scale(0.55)" fill="#fff3c4" />
      </g>
      <g transform="translate(300 74)">
        <path d="M0 -38 C 13 -17 26 -2 26 13 A 26 26 0 0 1 -26 13 C -26 -2 -13 -17 0 -38 Z" fill="url(#ma-purple)" />
        <ellipse cx="-9" cy="10" rx="5" ry="9" fill="#ffffff" opacity="0.45" />
      </g>
      <Sparkle x={360} y={150} size={0.7} delay="0.8s" />
      <Sparkle x={60} y={70} delay="1.6s" />
    </>
  );
}

function FuturesScene() {
  const points: [number, number][] = [[70, 250], [140, 224], [210, 190], [280, 150], [350, 96]];
  return (
    <>
      <Glow />
      <Shadow cy={290} rx={140} />
      <g transform="rotate(-6 150 160)">
        <rect x="52" y="52" width="196" height="214" rx="22" fill="#ffffff" fillOpacity="0.08" stroke="#ffffff" strokeOpacity="0.18" />
        <rect x="52" y="52" width="196" height="50" rx="22" fill="url(#ma-purple)" />
        <rect x="52" y="80" width="196" height="22" fill="#5f259e" />
        <text x="74" y="78" dominantBaseline="central" fontSize="13" fontWeight={800} fill="#ffffff" letterSpacing="1.5">CFD FUTURES</text>
        {[124, 150, 176, 202].map((y, i) => (
          <g key={y}>
            <rect x="74" y={y} width={i % 2 ? 90 : 120} height="10" rx="5" fill="#ffffff" fillOpacity="0.18" />
            <rect x={200} y={y} width="26" height="10" rx="5" fill={i % 2 ? "#b088ee" : "#fdce2a"} fillOpacity="0.7" />
          </g>
        ))}
        <rect x="74" y="228" width="84" height="22" rx="11" fill="url(#ma-gold)" />
      </g>
      <path d={`M${points.map(([x, y]) => `${x} ${y}`).join(" L")}`} fill="none" stroke="#fdce2a" strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" className="animate-flow-dash motion-reduce:animate-none" />
      {points.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i === points.length - 1 ? 9 : 5} fill={i === points.length - 1 ? "#fdce2a" : "#d4b3f5"} />
      ))}
      <circle cx="350" cy="96" r="18" fill="none" stroke="#fdce2a" strokeOpacity="0.5" strokeWidth="2" className="animate-twinkle [transform-box:fill-box] [transform-origin:center] motion-reduce:animate-none" />
      <g transform="translate(318 232)">
        <circle r="38" fill="url(#ma-silver)" />
        <circle r="31" fill="#140822" />
        <path d="M0 -20 V0 L13 9" fill="none" stroke="#fdce2a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="3.5" fill="#ffffff" />
      </g>
    </>
  );
}

function CryptoScene() {
  return (
    <>
      <Glow />
      <Shadow cx={190} cy={284} rx={130} />
      <path d="M78 248 L150 270 L250 262 L330 236" fill="none" stroke="#b088ee" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="4 6" />
      <Cube x={78} y={240} s={1} />
      <Cube x={150} y={262} s={0.8} />
      <Cube x={250} y={256} s={0.8} />
      <Cube x={330} y={228} s={1} />
      <Coin cx={170} cy={150} r={84} tone="gold" symbol="₿" />
      <g transform="translate(305 112)">
        <polygon points="0,-58 40,8 0,30 -40,8" fill="#b088ee" />
        <polygon points="0,-58 0,30 -40,8" fill="#8547c2" />
        <polygon points="0,40 40,16 0,72 -40,16" fill="#5f259e" />
        <polygon points="0,40 0,72 -40,16" fill="#3d1766" />
      </g>
      <Sparkle x={80} y={70} />
      <Sparkle x={360} y={190} size={0.7} delay="1.4s" />
      <Sparkle x={250} y={40} size={0.6} delay="0.7s" />
    </>
  );
}

const scenes: Record<MarketKey, () => ReactNode> = {
  forex: ForexScene,
  indices: IndicesScene,
  metals: MetalsScene,
  energies: EnergiesScene,
  futures: FuturesScene,
  crypto: CryptoScene,
};

export function MarketArt({ market, className }: { market: MarketKey; className?: string }) {
  const Scene = scenes[market];
  return (
    <svg viewBox="0 0 400 320" aria-hidden className={`font-display ${className ?? ""}`}>
      <Defs />
      <Scene />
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
