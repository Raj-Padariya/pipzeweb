// Platforms stage, drawn in code: a laptop running the web trader and a phone running PipPro stand on a pale slab with
// glass MT5 and Web Trader cubes, so the light objects stand out against the dark card.

const UP = "#22c55e";
const DOWN = "#ef4444";

type Candle = { open: number; close: number; high: number; low: number; volume: number };

// Deterministic random walk with an upward drift, so the chart reads as a rally and renders the same on server and client.
function makeCandles(count: number, seed: number): Candle[] {
  let state = seed;
  const rand = () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
  let price = 50;
  return Array.from({ length: count }, () => {
    const open = price;
    const close = open + (rand() - 0.4) * 8;
    price = close;
    return { open, close, high: Math.max(open, close) + rand() * 3, low: Math.min(open, close) - rand() * 3, volume: 0.3 + rand() * 0.7 };
  });
}

const laptopCandles = makeCandles(26, 7);
const phoneSeries = makeCandles(18, 21).map((c) => c.close);

type Box = { x: number; y: number; w: number; h: number };

function scaleY(values: number[], box: Box) {
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return (v: number) => box.y + box.h - ((v - lo) / (hi - lo)) * box.h;
}

function CandleChart({ box }: { box: Box }) {
  const sy = scaleY(laptopCandles.flatMap((c) => [c.high, c.low]), box);
  const step = box.w / laptopCandles.length;
  const centre = (i: number) => box.x + step * i + step / 2;
  // 5-candle moving average of the close.
  const average = laptopCandles
    .map((_, i) => {
      const window = laptopCandles.slice(Math.max(0, i - 4), i + 1);
      const mean = window.reduce((sum, c) => sum + c.close, 0) / window.length;
      return `${i === 0 ? "M" : "L"}${centre(i).toFixed(1)} ${sy(mean).toFixed(1)}`;
    })
    .join(" ");
  const lastY = sy(laptopCandles[laptopCandles.length - 1].close);

  return (
    <g>
      {[0, 1, 2, 3].map((row) => (
        <line key={row} x1={box.x} x2={box.x + box.w} y1={box.y + (box.h / 3) * row} y2={box.y + (box.h / 3) * row} stroke="#241a38" strokeWidth="0.8" />
      ))}
      {laptopCandles.map((c, i) => {
        const colour = c.close >= c.open ? UP : DOWN;
        const top = sy(Math.max(c.open, c.close));
        const height = Math.max(1.2, Math.abs(sy(c.open) - sy(c.close)));
        const last = i === laptopCandles.length - 1;
        return (
          <g key={i}>
            <line x1={centre(i)} x2={centre(i)} y1={sy(c.high)} y2={sy(c.low)} stroke={colour} strokeWidth="0.9" />
            <rect x={centre(i) - step * 0.3} y={top} width={step * 0.6} height={height} rx="0.6" fill={colour} className={last ? "animate-pulse motion-reduce:animate-none" : undefined} />
            <rect x={centre(i) - step * 0.3} y={box.y + box.h + 26 - c.volume * 18} width={step * 0.6} height={c.volume * 18} fill={colour} opacity="0.4" />
          </g>
        );
      })}
      <path d={average} fill="none" stroke="#b088ee" strokeWidth="1.3" strokeLinejoin="round" />
      <line x1={box.x} x2={box.x + box.w} y1={lastY} y2={lastY} stroke="#fdce2a" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.8" />
    </g>
  );
}

function Laptop() {
  const watch = [UP, DOWN, UP, UP, DOWN, UP, DOWN];
  return (
    <g>
      <rect x="165" y="96" width="270" height="182" rx="10" fill="#0b0812" stroke="#4a3a66" strokeWidth="2" />
      <rect x="173" y="104" width="254" height="166" rx="4" fill="#120c1f" />
      {/* Browser bar: it is the web trader. */}
      <path d="M173 116 V108 a4 4 0 0 1 4 -4 H423 a4 4 0 0 1 4 4 V116 Z" fill="#1b1330" />
      <circle cx="181" cy="110" r="2" fill={DOWN} />
      <circle cx="188" cy="110" r="2" fill="#fdce2a" />
      <circle cx="195" cy="110" r="2" fill={UP} />
      <rect x="206" y="106.5" width="44" height="7" rx="3.5" fill="#2a1f42" />
      {/* Watchlist */}
      {watch.map((colour, i) => (
        <g key={i}>
          <rect x="179" y={124 + i * 18} width="20" height="3" rx="1.5" fill="#6f6290" />
          <rect x="179" y={130 + i * 18} width="12" height="2" rx="1" fill="#3b2d55" />
          <rect x="207" y={124 + i * 18} width="16" height="7" rx="1.5" fill={colour} opacity="0.75" />
        </g>
      ))}
      <line x1="229" x2="229" y1="118" y2="268" stroke="#241a38" />
      <CandleChart box={{ x: 234, y: 124, w: 148, h: 96 }} />
      {/* Order ticket */}
      <line x1="386" x2="386" y1="118" y2="268" stroke="#241a38" />
      <rect x="390" y="124" width="33" height="13" rx="2.5" fill={DOWN} />
      <rect x="390" y="141" width="33" height="13" rx="2.5" fill={UP} />
      {[0, 1, 2, 3].map((row) => (
        <rect key={row} x="390" y={162 + row * 10} width={row % 2 ? 20 : 30} height="3" rx="1.5" fill="#3b2d55" />
      ))}
      {/* Base */}
      <path d="M140 278 H460 L478 292 H122 Z" fill="url(#ps-metal)" />
      <rect x="122" y="292" width="356" height="5" rx="2.5" fill="#6d6480" />
      <rect x="272" y="278" width="56" height="4" rx="2" fill="#6d6480" />
    </g>
  );
}

function Phone() {
  const box = { x: 81, y: 192, w: 62, h: 44 };
  const sy = scaleY(phoneSeries, box);
  const step = box.w / (phoneSeries.length - 1);
  const line = phoneSeries.map((v, i) => `${i === 0 ? "M" : "L"}${(box.x + step * i).toFixed(1)} ${sy(v).toFixed(1)}`).join(" ");
  return (
    <g transform="rotate(-7 112 300)">
      <rect x="72" y="150" width="80" height="150" rx="14" fill="#0b0812" stroke="#5a4880" strokeWidth="2" />
      <rect x="77" y="156" width="70" height="138" rx="10" fill="#120c1f" />
      <rect x="100" y="159" width="24" height="5" rx="2.5" fill="#0b0812" />
      <text x="82" y="180" fontSize="8" fontWeight={800} fill="#fdce2a" className="font-display">
        PipPro
      </text>
      <path d={`${line} V${box.y + box.h} H${box.x} Z`} fill="url(#ps-area)" />
      <path d={line} fill="none" stroke={UP} strokeWidth="1.6" strokeLinejoin="round" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x="82" y={246 + row * 11} width="24" height="3" rx="1.5" fill="#6f6290" />
          <rect x="124" y={245 + row * 11} width="18" height="5" rx="1.5" fill={row === 1 ? DOWN : UP} opacity="0.75" />
        </g>
      ))}
      <rect x="81" y="279" width="29" height="10" rx="3" fill={DOWN} />
      <rect x="114" y="279" width="29" height="10" rx="3" fill={UP} />
    </g>
  );
}

type CubeProps = { x: number; y: number; size: number; face: string; top: string; side: string; ink: string; label: string; sub: string; glow: string; delay: string };

function Cube({ x, y, size, face, top, side, ink, label, sub, glow, delay }: CubeProps) {
  const depth = size * 0.16;
  return (
    <>
      <ellipse cx={x + size / 2 + depth / 2} cy={y + size + 2} rx={size * 0.75} ry="7" fill={glow} opacity="0.7" filter="url(#ps-blur)" />
      <g className="animate-bob motion-reduce:animate-none" style={{ animationDelay: delay }}>
        <path d={`M${x + 3} ${y} L${x + depth + 3} ${y - depth} H${x + size + depth} L${x + size} ${y} Z`} fill={top} />
        <path d={`M${x + size} ${y} L${x + size + depth} ${y - depth} V${y + size - depth - 3} L${x + size} ${y + size} Z`} fill={side} />
        <rect x={x} y={y} width={size} height={size} rx="7" fill={face} />
        <rect x={x + 6} y={y + 5} width={size - 12} height="3" rx="1.5" fill="#ffffff" opacity="0.55" />
        <text x={x + size / 2} y={y + size * 0.5} textAnchor="middle" fontSize={size * 0.3} fontWeight={900} fill={ink} className="font-display">
          {label}
        </text>
        <text x={x + size / 2} y={y + size * 0.74} textAnchor="middle" fontSize={size * 0.12} fontWeight={700} fill={ink} opacity="0.8">
          {sub}
        </text>
      </g>
    </>
  );
}

export function PlatformScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 380" className={className} role="img" aria-label="Pipze Web Trader on a laptop and the PipPro app on a phone, with MetaTrader 5">
      <defs>
        <linearGradient id="ps-slab-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f2fc" />
          <stop offset="1" stopColor="#d6cbe9" />
        </linearGradient>
        <linearGradient id="ps-slab-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfb1d8" />
          <stop offset="1" stopColor="#6f6290" />
        </linearGradient>
        <linearGradient id="ps-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d3e6" />
          <stop offset="1" stopColor="#8d84a0" />
        </linearGradient>
        <linearGradient id="ps-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#fdce2a" />
          <stop offset="1" stopColor="#e0a50e" />
        </linearGradient>
        <linearGradient id="ps-purple" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9a6f5" />
          <stop offset="0.5" stopColor="#8547c2" />
          <stop offset="1" stopColor="#4a1c7c" />
        </linearGradient>
        <linearGradient id="ps-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={UP} stopOpacity="0.35" />
          <stop offset="1" stopColor={UP} stopOpacity="0" />
        </linearGradient>
        <filter id="ps-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="ps-blur-lg" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>

      {/* Light behind the screen and the shadow the slab throws on the floor. */}
      <ellipse cx="300" cy="180" rx="210" ry="110" fill="#8547c2" opacity="0.45" filter="url(#ps-blur-lg)" />
      <ellipse cx="300" cy="362" rx="250" ry="12" fill="#000000" opacity="0.6" filter="url(#ps-blur)" />

      {/* Slab */}
      <path d="M80 292 H520 L540 306 H60 Z" fill="url(#ps-slab-top)" />
      <rect x="60" y="306" width="480" height="46" fill="url(#ps-slab-front)" />
      <line x1="60" x2="540" y1="306" y2="306" stroke="#fdce2a" strokeWidth="1.5" opacity="0.7" />
      {[
        [96, 322],
        [148, 338],
        [236, 318],
        [318, 342],
        [402, 326],
        [488, 340],
        [512, 316],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.4" fill="#5a4d78" opacity="0.6" />
      ))}

      <Laptop />
      <Phone />
      <Cube x={196} y={246} size={50} face="url(#ps-purple)" top="#d9c2fa" side="#3d1766" ink="#ffffff" label="WEB" sub="Web Trader" glow="#8547c2" delay="0.6s" />
      <Cube x={452} y={226} size={66} face="url(#ps-gold)" top="#fff1b0" side="#b07d00" ink="#3d1766" label="MT5" sub="MetaTrader 5" glow="#fdce2a" delay="0s" />
    </svg>
  );
}
