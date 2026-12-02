// Animated market backdrop for the home hero: a perspective wireframe "terrain" with two price lines drawn across it.
// Geometry is computed once at module load, so the SVG is static markup and every animation is CSS / SMIL.

const W = 1600;
const H = 700;
const ROWS = 16;
const COLS = 44;
const X_START = -400;
const X_END = 2000;

type Point = readonly [number, number];

// Rising market curve with a few overlapping waves so each ridge looks like a price chart.
function ridge(t: number, phase: number) {
  return 120 + 300 * t + 46 * Math.sin(t * 9 + phase) + 28 * Math.sin(t * 17 + 1 + phase * 1.6) + 16 * Math.sin(t * 31 + 2 + phase * 2.2);
}

// depth 0 = far back (narrow, flat, high on screen), 1 = front (wide, tall, low on screen).
function project(x: number, depth: number, height: number): Point {
  const spread = 0.55 + 0.45 * depth;
  const baseY = 300 + depth * 380;
  const amplitude = 0.35 + 0.65 * depth;
  return [W / 2 + (x - W / 2) * spread, baseY - height * amplitude * 0.9];
}

function series(depth: number, phase: number, lift = 0): Point[] {
  return Array.from({ length: COLS + 1 }, (_, c) => {
    const x = X_START + ((X_END - X_START) * c) / COLS;
    const t = c / COLS;
    return project(x, depth, ridge(t, phase) + lift);
  });
}

const toPath = (points: Point[]) => points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

const meshRows = Array.from({ length: ROWS }, (_, r) => series(r / (ROWS - 1), r * 0.35));
const meshColumns = Array.from({ length: COLS + 1 }, (_, c) => toPath(meshRows.map((row) => row[c]))).join("");

const goldLine = series(0.78, 0.2, 70);
const lilacLine = series(0.42, 1.4, 50);
const goldPath = toPath(goldLine);
const lilacPath = toPath(lilacLine);

// The mesh rises in, the two price lines draw once, and each marker appears as its line reaches it. Then everything holds still.
const DRAW_SECONDS = 3;
const DRAW_DELAY = 0.6;
const markers = [
  ...[14, 22, 30, 37].map((index, i) => ({ line: goldLine, index, label: ["EURUSD", "GBPUSD", "XAUUSD", "US30"][i], gold: true })),
  ...[12, 20, 27].map((index, i) => ({ line: lilacLine, index, label: ["USDJPY", "AUDUSD", "BTCUSD"][i], gold: false })),
];

const STYLES = `
.hcm-mesh { transform-origin: 50% 100%; animation: hcm-rise 1.6s cubic-bezier(.2,.8,.2,1) both; }
.hcm-line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: hcm-draw ${DRAW_SECONDS}s ease-out ${DRAW_DELAY}s forwards; }
.hcm-pop { opacity: 0; transform-box: fill-box; transform-origin: center; animation: hcm-pop .5s cubic-bezier(.2,.9,.25,1.4) forwards; }
@keyframes hcm-rise { from { opacity: 0; transform: translateY(40px) scaleY(.6); } to { opacity: 1; transform: none; } }
@keyframes hcm-draw { to { stroke-dashoffset: 0; } }
@keyframes hcm-pop { from { opacity: 0; transform: scale(.2); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .hcm-mesh, .hcm-line, .hcm-pop { animation: none; opacity: 1; stroke-dashoffset: 0; transform: none; }
}`;

export function HeroChartMesh() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[34%] bottom-0 -z-10 overflow-hidden opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_85%,transparent)]"
    >
      {/* Scales with the width (never narrower than 1100px) so labels stay small on wide screens and the mesh still fills phones. */}
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute bottom-[6%] left-1/2 h-auto w-[max(100%,1100px)] -translate-x-1/2">
        <style>{STYLES}</style>

        <g className="hcm-mesh" fill="none">
          {meshRows.map((row, r) => (
            <path key={r} d={toPath(row)} stroke="#d4b3f5" strokeOpacity={0.1 + (r / (ROWS - 1)) * 0.25} strokeWidth="1" />
          ))}
          <path d={meshColumns} stroke="#d4b3f5" strokeOpacity="0.16" strokeWidth="1" />
        </g>

        <path className="hcm-line" pathLength={1} d={lilacPath} fill="none" stroke="#b088ee" strokeWidth="2" strokeLinejoin="round" />
        <path className="hcm-line" pathLength={1} d={goldPath} fill="none" stroke="#fdce2a" strokeWidth="2.4" strokeLinejoin="round" />

        {markers.map(({ line, index, label, gold }) => {
          const [x, y] = line[index];
          const color = gold ? "#fdce2a" : "#b088ee";

          const appearAt = DRAW_DELAY + (DRAW_SECONDS * index) / COLS;
          return (
            <g key={label} className="hcm-pop" style={{ animationDelay: `${appearAt.toFixed(2)}s` }}>
              <circle cx={x} cy={y} r="9" fill="none" stroke={color} strokeOpacity="0.5" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="5" fill={color} stroke="#2a0f50" strokeWidth="2" />
              <text x={x} y={y - 18} textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="0.06em" fill={color} fillOpacity="0.9">
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
