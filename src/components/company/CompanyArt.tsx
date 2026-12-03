// Inline art for the company pages: a dotted world map with pins, and a few line icons the shared Glyph set lacks.

// Land as dot runs per row: [row, firstCol, lastCol]. Columns are 7.5° of longitude from -180°, rows ~6.4° of latitude from 80°N.
const LAND: [number, number, number][] = [
  [0, 17, 21], [0, 33, 40],
  [1, 2, 15], [1, 17, 21], [1, 27, 46],
  [2, 2, 16], [2, 18, 20], [2, 25, 47],
  [3, 3, 16], [3, 23, 23], [3, 25, 46],
  [4, 6, 15], [4, 23, 44],
  [5, 7, 15], [5, 23, 43],
  [6, 7, 13], [6, 23, 42],
  [7, 8, 12], [7, 22, 40], [7, 42, 42],
  [8, 9, 11], [8, 22, 31], [8, 33, 35], [8, 37, 40],
  [9, 10, 12], [9, 22, 31], [9, 34, 35], [9, 38, 39],
  [10, 12, 16], [10, 22, 30], [10, 38, 39],
  [11, 14, 17], [11, 25, 30], [11, 38, 41],
  [12, 13, 18], [12, 26, 30], [12, 38, 43],
  [13, 13, 19], [13, 26, 30], [13, 40, 45],
  [14, 14, 19], [14, 26, 30], [14, 41, 43],
  [15, 15, 18], [15, 26, 30], [15, 39, 44],
  [16, 15, 17], [16, 26, 29], [16, 39, 44],
  [17, 15, 17], [17, 27, 28], [17, 40, 44], [17, 46, 46],
  [18, 15, 16], [18, 43, 43], [18, 46, 46],
  [19, 15, 16],
  [20, 15, 15],
];

const DOTS = LAND.flatMap(([row, from, to]) => Array.from({ length: to - from + 1 }, (_, i) => [(from + i) * 10 + 5, row * 10 + 5] as const));

const project = (lat: number, lon: number) => ({ x: ((lon + 180) / 7.5) * 10 + 5, y: ((80 - lat) / (140 / 22)) * 10 + 5 });

export type MapPin = { label: string; lat: number; lon: number; primary?: boolean };

export function WorldMap({ pins, className = "", tone = "dark" }: { pins: MapPin[]; className?: string; tone?: "dark" | "light" }) {
  const dot = tone === "dark" ? "rgb(255 255 255 / 0.22)" : "rgb(95 37 158 / 0.22)";
  const label = tone === "dark" ? "#ffffff" : "#2a1260";
  return (
    <svg aria-hidden viewBox="0 0 480 210" className={className}>
      {DOTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} fill={dot} />
      ))}
      {pins.map((p) => {
        const { x, y } = project(p.lat, p.lon);
        return (
          <g key={p.label}>
            <circle cx={x} cy={y} r={p.primary ? 11 : 8} fill="#fdce2a" opacity={0.25} className="motion-safe:animate-ping-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
            <circle cx={x} cy={y} r={p.primary ? 5 : 3.6} fill="#fdce2a" stroke={tone === "dark" ? "#2a1260" : "#ffffff"} strokeWidth={1.5} />
            <text x={x} y={y - (p.primary ? 11 : 8)} textAnchor="middle" fontSize={p.primary ? 10 : 8.5} fontWeight={700} fill={label}>
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const HQ_PIN: MapPin = { label: "Saint Lucia", lat: 14, lon: -61, primary: true };

export const ICONS = {
  mail: "M4 6h16v12H4z M4 7l8 6 8-6",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  call: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z M20 20l-4-4",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z",
  ticket: "M3 9V7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a3 3 0 0 0 0 6v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a3 3 0 0 0 0-6Z M14 6v2 M14 11v2 M14 16v2",
  arrow: "M7 17 17 7 M8 7h9v9",
  quote: "M7 7h4v4c0 3-1.5 5-4 6 M14 7h4v4c0 3-1.5 5-4 6",
} as const;

export function StrokeIcon({ name, className = "size-5" }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={ICONS[name]} />
    </svg>
  );
}
