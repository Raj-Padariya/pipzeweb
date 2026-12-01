import { useId } from "react";

export type PrizeArtKey = "thailand" | "goa" | "voucher-1000" | "voucher-100" | "cap" | "polo";

const INK = "#1a0c33";
const SPARKLE = "M0 -8 C0.6 -3 3 -0.6 8 0 C3 0.6 0.6 3 0 8 C-0.6 3 -3 0.6 -8 0 C-3 -0.6 -0.6 -3 0 -8Z";

// Gradient ids must be unique per instance: the same prize is drawn on the ticket and in its thumbnail.
function useIds() {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return { gold: `${base}-gold`, silver: `${base}-silver`, purple: `${base}-purple`, sky: `${base}-sky`, tile: `${base}-tile` };
}

type Ids = ReturnType<typeof useIds>;

function Defs({ ids }: { ids: Ids }) {
  return (
    <defs>
      <linearGradient id={ids.gold} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff1b0" />
        <stop offset="0.45" stopColor="#fdce2a" />
        <stop offset="1" stopColor="#d49a00" />
      </linearGradient>
      <linearGradient id={ids.silver} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.5" stopColor="#d9d2e6" />
        <stop offset="1" stopColor="#a49cb4" />
      </linearGradient>
      <linearGradient id={ids.purple} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#9a5ed8" />
        <stop offset="0.55" stopColor="#5f259e" />
        <stop offset="1" stopColor="#3d1766" />
      </linearGradient>
      <linearGradient id={ids.sky} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a0f4a" />
        <stop offset="0.55" stopColor="#7a3cc0" />
        <stop offset="1" stopColor="#e7a2c8" />
      </linearGradient>
      <radialGradient id={ids.tile} cx="0.5" cy="0.4" r="0.75">
        <stop offset="0" stopColor="#6a2fb0" />
        <stop offset="1" stopColor="#1f0b3a" />
      </radialGradient>
    </defs>
  );
}

function Sparkle({ x, y, size = 1, fill = "#fdce2a" }: { x: number; y: number; size?: number; fill?: string }) {
  return <path d={SPARKLE} fill={fill} transform={`translate(${x} ${y}) scale(${size})`} />;
}

function Floor({ ids }: { ids: Ids }) {
  return (
    <>
      <rect width="200" height="200" fill={`url(#${ids.tile})`} />
      <circle cx="100" cy="96" r="70" fill="#b088ee" opacity="0.18" />
      <ellipse cx="100" cy="164" rx="66" ry="8" fill="#000" opacity="0.35" />
    </>
  );
}

function Thailand({ ids }: { ids: Ids }) {
  return (
    <>
      <rect width="200" height="200" fill={`url(#${ids.sky})`} />
      <circle cx="100" cy="122" r="54" fill={`url(#${ids.gold})`} />
      <path d="M140 52 q5 -5 10 0 q5 -5 10 0 M120 38 q4 -4 8 0 q4 -4 8 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <rect y="150" width="200" height="50" fill={INK} />
      <g fill="#fdce2a" opacity="0.8">
        <rect x="72" y="158" width="56" height="3" rx="1.5" />
        <rect x="80" y="168" width="40" height="3" rx="1.5" />
        <rect x="88" y="178" width="24" height="3" rx="1.5" />
      </g>
      {/* Temple silhouette: a central stupa between two small ones. */}
      <g fill={INK}>
        <rect x="64" y="140" width="72" height="10" />
        <path d="M74 140 C74 116 88 108 100 104 C112 108 126 116 126 140 Z" />
        <rect x="89" y="97" width="22" height="7" rx="1" />
        <rect x="92" y="91" width="16" height="6" rx="1" />
        <path d="M100 46 L104 91 L96 91 Z" />
        <path d="M34 150 C34 136 41 130 46 128 C51 130 58 136 58 150 Z" />
        <path d="M46 108 L48.5 128 L43.5 128 Z" />
        <path d="M142 150 C142 136 149 130 154 128 C159 130 166 136 166 150 Z" />
        <path d="M154 108 L156.5 128 L151.5 128 Z" />
      </g>
      <Sparkle x={34} y={40} size={0.9} fill="#fff6c8" />
    </>
  );
}

function Goa({ ids }: { ids: Ids }) {
  return (
    <>
      <rect width="200" height="200" fill={`url(#${ids.sky})`} />
      <circle cx="142" cy="74" r="28" fill={`url(#${ids.gold})`} />
      <path d="M0 126 Q50 116 100 126 T200 124 V200 H0 Z" fill="#3d1766" />
      <path d="M20 138 q10 -4 20 0 M120 136 q10 -4 20 0 M70 146 q10 -4 20 0" fill="none" stroke="#b088ee" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* Sailboat on the horizon. */}
      <path d="M84 126 h24 l-5 6 h-14 Z" fill={INK} />
      <path d="M96 124 V100 L110 122 Z" fill="#fff6e0" />
      <path d="M0 162 Q90 142 200 160 V200 H0 Z" fill={`url(#${ids.gold})`} />
      {/* Beach umbrella. */}
      <path d="M150 116 L156 170" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M120 122 Q148 94 180 116 Z" fill="#fff6e0" />
      <path d="M136 112 Q148 98 160 106 L152 119 Z" fill="#5f259e" />
      {/* Palm tree. */}
      <path d="M60 168 C62 134 54 104 42 78" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <g fill={INK}>
        <path d="M42 78 C57 64 80 66 90 78 C74 72 58 74 42 78 Z" />
        <path d="M42 78 C52 58 68 50 82 52 C66 58 54 66 42 78 Z" />
        <path d="M42 78 C32 58 16 54 4 58 C18 60 32 68 42 78 Z" />
        <path d="M42 78 C26 72 10 80 2 92 C16 82 30 80 42 78 Z" />
        <path d="M42 78 C42 60 36 46 28 40 C32 54 36 66 42 78 Z" />
        <circle cx="44" cy="83" r="3.5" />
        <circle cx="38" cy="84" r="3.5" />
      </g>
    </>
  );
}

function Voucher({ ids, amount, tone }: { ids: Ids; amount: string; tone: "gold" | "silver" }) {
  const ticket = "M40 62 H160 a10 10 0 0 1 10 10 V92 a10 10 0 0 0 0 20 V132 a10 10 0 0 1 -10 10 H40 a10 10 0 0 1 -10 -10 V112 a10 10 0 0 0 0 -20 V72 a10 10 0 0 1 10 -10 Z";
  return (
    <>
      <Floor ids={ids} />
      {/* Coins peeking out behind the voucher. */}
      <circle cx="150" cy="140" r="22" fill="#b07d00" />
      <circle cx="150" cy="136" r="22" fill={`url(#${ids.gold})`} />
      <circle cx="150" cy="136" r="15" fill="none" stroke={INK} strokeOpacity="0.25" strokeWidth="2" />
      <circle cx="52" cy="58" r="14" fill="#b07d00" />
      <circle cx="52" cy="55" r="14" fill={`url(#${ids.gold})`} />
      <g transform="rotate(-9 100 100)">
        <path d={ticket} fill={tone === "gold" ? "#b07d00" : "#6f6880"} transform="translate(0 5)" />
        <path d={ticket} fill={`url(#${tone === "gold" ? ids.gold : ids.silver})`} />
        <path d="M132 70 V134" stroke={INK} strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4" />
        <text x="82" y="86" textAnchor="middle" fontSize="10" fontWeight={800} letterSpacing="2.5" fill="#3d1766">
          VOUCHER
        </text>
        <text x="82" y="116" textAnchor="middle" fontSize={amount.length > 4 ? 25 : 30} fontWeight={900} fill={INK}>
          {amount}
        </text>
        <Sparkle x={151} y={102} size={1.2} fill={INK} />
      </g>
      <Sparkle x={168} y={52} size={1.1} />
      <Sparkle x={36} y={150} size={0.8} fill="#fff6c8" />
    </>
  );
}

function Cap({ ids }: { ids: Ids }) {
  return (
    <>
      <Floor ids={ids} />
      <path d="M40 134 C38 84 70 56 104 56 C140 56 160 86 158 130 Z" fill={`url(#${ids.purple})`} />
      <path d="M104 56 C96 80 92 106 94 136 M104 56 C124 76 134 102 136 132" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="2" />
      <ellipse cx="80" cy="74" rx="18" ry="7" fill="#fff" opacity="0.18" transform="rotate(-28 80 74)" />
      <ellipse cx="104" cy="57" rx="8" ry="4" fill="#2a0f4a" />
      <path d="M40 134 C80 142 120 142 158 130 L158 138 C120 150 80 150 40 142 Z" fill={INK} />
      <path d="M142 128 C168 120 192 126 198 138 C178 146 150 146 128 140 Z" fill="#2a0f4a" />
      <path d="M150 130 C170 126 186 130 192 136" fill="none" stroke="#fdce2a" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="74" cy="104" r="16" fill={`url(#${ids.gold})`} />
      <text x="74" y="110.5" textAnchor="middle" fontSize="19" fontWeight={900} fill={INK}>
        P
      </text>
      <Sparkle x={160} y={60} size={1.1} />
      <Sparkle x={30} y={78} size={0.8} fill="#fff6c8" />
    </>
  );
}

function Polo({ ids }: { ids: Ids }) {
  return (
    <>
      <Floor ids={ids} />
      <path d="M66 44 L86 36 Q100 48 114 36 L134 44 L168 64 L154 96 L138 88 V166 Q100 172 62 166 V88 L46 96 L32 64 Z" fill={`url(#${ids.purple})`} />
      <path d="M32 64 L46 96 M168 64 L154 96" stroke="#fdce2a" strokeWidth="4" />
      <path d="M62 158 Q100 164 138 158" fill="none" stroke={INK} strokeOpacity="0.3" strokeWidth="2" />
      <rect x="96" y="54" width="8" height="34" rx="2" fill="#2a0f4a" />
      <circle cx="100" cy="66" r="2.2" fill="#fdce2a" />
      <circle cx="100" cy="78" r="2.2" fill="#fdce2a" />
      <path d="M86 36 L76 56 L99 60 Z" fill="#f4effc" />
      <path d="M114 36 L124 56 L101 60 Z" fill="#f4effc" />
      <circle cx="122" cy="98" r="8" fill={`url(#${ids.gold})`} />
      <text x="122" y="101.5" textAnchor="middle" fontSize="10" fontWeight={900} fill={INK}>
        P
      </text>
      <path d="M70 100 C74 120 72 140 74 160" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="6" strokeLinecap="round" />
      <Sparkle x={170} y={128} size={1.1} />
      <Sparkle x={30} y={132} size={0.8} fill="#fff6c8" />
    </>
  );
}

export function PrizeArt({ art, className }: { art: PrizeArtKey; className?: string }) {
  const ids = useIds();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <Defs ids={ids} />
      {art === "thailand" && <Thailand ids={ids} />}
      {art === "goa" && <Goa ids={ids} />}
      {art === "voucher-1000" && <Voucher ids={ids} amount="$1,000" tone="gold" />}
      {art === "voucher-100" && <Voucher ids={ids} amount="$100" tone="silver" />}
      {art === "cap" && <Cap ids={ids} />}
      {art === "polo" && <Polo ids={ids} />}
    </svg>
  );
}
