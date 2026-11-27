import { links, securityPoints } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

// Isometric lattice (a triangular grid seen as stacked cubes) around the centre of a 600x600 board.
const CENTER = 300;
const UNIT = 62;
const DIR_A = { x: UNIT * 0.866, y: UNIT * 0.5 };
const DIR_B = { x: 0, y: UNIT };
const RADIUS = UNIT * 3.3;

const point = (a: number, b: number) => ({ x: CENTER + a * DIR_A.x, y: CENTER + a * DIR_A.y + b * DIR_B.y });
const distance = (p: { x: number; y: number }) => Math.hypot(p.x - CENTER, p.y - CENTER);
// Stable pseudo-random 0-99 so server and client render the same lattice.
const hash = (a: number, b: number, salt: number) => Math.abs((a * 73856093) ^ (b * 19349663) ^ (salt * 83492791)) % 100;

const nodes: { a: number; b: number; x: number; y: number; d: number }[] = [];
for (let a = -5; a <= 5; a++) {
  for (let b = -5; b <= 5; b++) {
    const p = point(a, b);
    const d = distance(p);
    if (d <= RADIUS) nodes.push({ a, b, ...p, d });
  }
}
const inLattice = new Set(nodes.map((n) => `${n.a},${n.b}`));

const edges = nodes.flatMap((n) =>
  [
    [1, 0],
    [0, 1],
    [-1, 1],
  ].flatMap(([da, db], dir) => {
    if (!inLattice.has(`${n.a + da},${n.b + db}`)) return [];
    const to = point(n.a + da, n.b + db);
    const mid = distance({ x: (n.x + to.x) / 2, y: (n.y + to.y) / 2 });
    // Dense in the middle, broken up towards the edge.
    if (mid > UNIT * 1.4 && hash(n.a, n.b, dir + 1) > 62) return [];
    return [{ key: `${n.a},${n.b},${dir}`, x1: n.x, y1: n.y, x2: to.x, y2: to.y, d: mid }];
  }),
);

const stars = nodes.filter((n) => n.d < UNIT * 0.1 || hash(n.a, n.b, 7) < 30);

// Light pulses run along a subset of edges, rippling outward from the centre on a loop.
const pulses = edges.filter((e) => hash(Math.round(e.x1), Math.round(e.y2), 3) < 55);

const particles = Array.from({ length: 22 }, (_, i) => ({
  x: 80 + ((i * 137) % 440),
  y: 140 + ((i * 89) % 380),
  r: i % 4 === 0 ? 1.6 : 1,
  delay: (i * 0.73) % 9,
}));

const fade = (d: number) => Math.max(0.08, 1 - d / (RADIUS * 1.05));

function Lattice() {
  return (
    <svg aria-hidden viewBox="0 0 600 600" className="absolute inset-0 size-full overflow-visible">
      <defs>
        <radialGradient id="lattice-core">
          <stop offset="0" stopColor="var(--color-brand-300)" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="var(--color-brand-300)" stopOpacity="0.22" />
          <stop offset="1" stopColor="var(--color-brand-300)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CENTER} cy={CENTER} r="230" fill="url(#lattice-core)" />

      {edges.map((e) => (
        <line
          key={e.key}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          pathLength={1}
          stroke="var(--color-brand-500)"
          strokeOpacity={fade(e.d) * 0.7}
          strokeWidth="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          className="transition-[stroke-dashoffset] duration-[1400ms] ease-out in-[.is-visible]:[stroke-dashoffset:0] motion-reduce:[stroke-dashoffset:0]"
          style={{ transitionDelay: `${Math.round((e.d / UNIT) * 220)}ms` }}
        />
      ))}

      {pulses.map((e) => (
        <line
          key={`pulse-${e.key}`}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          pathLength={1}
          stroke="var(--color-gold-500)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="0.25 1.25"
          className="animate-trace motion-reduce:hidden"
          // Outward ripple plus a per-edge offset spread over the 3.4s loop, so some pulse is always moving.
          style={{ animationDelay: `${(((e.d / UNIT) * 0.45 + (hash(Math.round(e.x2), Math.round(e.y1), 5) % 5) * 0.68) % 3.4).toFixed(2)}s`, strokeDashoffset: 0.25 }}
        />
      ))}

      {stars.map((n, i) => {
        const size = n.d < UNIT ? 14 : 8;
        return (
          <g
            key={`${n.a},${n.b}`}
            transform={`translate(${n.x} ${n.y})`}
            opacity={fade(n.d) + 0.15}
          >
            <g className="origin-center animate-twinkle [transform-box:fill-box]" style={{ animationDelay: `${(i * 0.41) % 3.2}s` }}>
              <path d={`M${-size} 0H${size}M0 ${-size}V${size}`} stroke="var(--color-brand-300)" strokeOpacity="0.6" strokeWidth="0.8" />
              <circle r="2.4" fill="var(--color-gold-400)" />
              <circle r="7" fill="var(--color-brand-500)" fillOpacity="0.15" />
            </g>
          </g>
        );
      })}

      {particles.map((p) => (
        <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={p.r} fill="var(--color-brand-500)" className="animate-drift opacity-0 motion-reduce:hidden" style={{ animationDelay: `${p.delay}s` }} />
      ))}
    </svg>
  );
}

const HIGHLIGHT = "Negative Balance Protection";

export function FundSecurity() {
  const [protectionPoint, ...restPoints] = securityPoints.slice(2);
  const protectionHasHighlight = protectionPoint.startsWith(HIGHLIGHT);

  return (
    <Section tone="dark" glow="none" containerClassName="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
      <Reveal className="relative mx-auto aspect-square w-full max-w-xl">
        <Lattice />
        <h2 className="absolute inset-0 flex flex-col justify-center font-display text-5xl leading-[1.05] font-light tracking-tight text-ink [text-shadow:0_0_30px_rgb(22_11_38/0.95)] sm:text-7xl lg:text-[5.25rem]">
          <span className="-ml-2 sm:-ml-6">Security</span>
          <span className="ml-[22%]">
            of <span className="text-accent">Funds</span>
          </span>
        </h2>
      </Reveal>

      <Reveal delay={120} className="flex flex-col items-start">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-700/15 bg-white px-4 py-2 text-xs font-medium text-brand-800 shadow-sm">
          <svg aria-hidden viewBox="0 0 20 20" className="size-4 text-brand-700" fill="currentColor">
            <path d="M10 1.5 3 4.5v5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9v-5l-7-3Z" />
          </svg>
          $1 Million Excess Loss Insurance Per Account
        </span>

        <p className="mt-7 font-display text-2xl leading-snug font-semibold text-ink sm:text-3xl">{securityPoints[0]}</p>
        <p className="mt-5 text-base leading-relaxed text-muted">{securityPoints[1]}</p>

        <p className="mt-5 text-base leading-relaxed text-muted">
          {protectionHasHighlight ? (
            <>
              <span className="font-semibold text-gold-400">{HIGHLIGHT}</span>
              {protectionPoint.slice(HIGHLIGHT.length)}
            </>
          ) : (
            protectionPoint
          )}{" "}
          {restPoints.join(" ")}
        </p>

        <ButtonLink href={links.login} variant="primary" className="mt-9 rounded-full">
          Sign up Now
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
