import { links, securityPoints } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { PIPZE_MARK_PATHS } from "@/components/ui/PipzeMark";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const HIGHLIGHT = "Negative Balance Protection";

// Outline of the shield on a 420x420 board; the inner face is the same outline drawn smaller.
const SHIELD = "M210 40 330 86v114c0 90-54 150-120 178C144 350 90 290 90 200V86z";
const SHIELD_FACE = "M210 66 306 103v97c0 74-44 124-96 148-52-24-96-74-96-148v-97z";

const float = (dur: string, dy = -8) => <animateTransform attributeName="transform" type="translate" values={`0 0;0 ${dy};0 0`} dur={dur} repeatCount="indefinite" />;

function Coin({ x, y, r, dur }: { x: number; y: number; r: number; dur: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g>
        {float(dur, -10)}
        <circle r={r} cy={r * 0.18} fill="#a87400" />
        <circle r={r} fill="url(#fs-gold)" />
        <circle r={r * 0.72} fill="none" stroke="#fff1b8" strokeOpacity="0.7" strokeWidth="1.5" />
        <text y={r * 0.36} textAnchor="middle" fontSize={r * 1.05} fontWeight="800" fill="#8a5a00">
          $
        </text>
      </g>
    </g>
  );
}

// Glass shield with a gold rim and check badge, floating over a lit pedestal.
function ShieldArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 420 420" className={className}>
      <defs>
        <linearGradient id="fs-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.45" stopColor="#fdce2a" />
          <stop offset="1" stopColor="#c98f00" />
        </linearGradient>
        <linearGradient id="fs-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".22" stopColor="#f5bf12" />
          <stop offset=".45" stopColor="#fff0b3" />
          <stop offset=".7" stopColor="#c48f14" />
          <stop offset="1" stopColor="#7a5408" />
        </linearGradient>
        <linearGradient id="fs-glass" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#c9a2f7" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#8547c2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#3d1766" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="fs-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#b088ee" stopOpacity="0.55" />
          <stop offset="1" stopColor="#b088ee" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fs-beam" cx="0.5" cy="1" r="0.9">
          <stop offset="0" stopColor="#fdce2a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fdce2a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="210" cy="200" r="190" fill="url(#fs-glow)" className="animate-pulse [animation-duration:4s] motion-reduce:animate-none" />
      <path d="M120 392 170 250h80l50 142z" fill="url(#fs-beam)" />

      {/* Pedestal */}
      <ellipse cx="210" cy="396" rx="118" ry="16" fill="#22103a" />
      <ellipse cx="210" cy="388" rx="118" ry="16" fill="#3d1766" stroke="#fdce2a" strokeOpacity="0.7" strokeWidth="2" />
      <ellipse cx="210" cy="388" rx="84" ry="10" fill="none" stroke="#d4b3f5" strokeOpacity="0.45" strokeWidth="1.5" />

      <g>
        {float("5s")}
        {/* Extruded back edge gives the shield depth. */}
        <path d={SHIELD} transform="translate(12 12)" fill="#22103a" />
        <path d={SHIELD} fill="url(#fs-gold)" />
        <path d={SHIELD_FACE} fill="#2a0f50" />
        <path d={SHIELD_FACE} fill="url(#fs-glass)" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" />
        <path d="M210 66 114 103v97c0 46 17 82 44 110L210 66z" fill="#ffffff" fillOpacity="0.1" />
        <path d="M100 92 210 48" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="5" strokeLinecap="round" />

        {/* Embossed Pipze mark with a slowly turning dashed orbit. */}
        <circle cx="210" cy="206" r="72" fill="none" stroke="#fdce2a" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 10">
          <animateTransform attributeName="transform" type="rotate" values="0 210 206;360 210 206" dur="24s" repeatCount="indefinite" />
        </circle>
        <g transform="translate(123 119) scale(1.45)" fillRule="evenodd">
          <g transform="translate(2 3)" fill="#140528" opacity=".6">
            {PIPZE_MARK_PATHS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g fill="url(#fs-metal)">
            {PIPZE_MARK_PATHS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
      </g>

      <Coin x={74} y={150} r={22} dur="4.2s" />
      <Coin x={352} y={122} r={17} dur="3.6s" />
      <Coin x={350} y={292} r={24} dur="4.8s" />
      <Coin x={80} y={300} r={14} dur="3.9s" />

      {[
        [130, 56],
        [300, 40],
        [380, 210],
        [36, 228],
      ].map(([x, y], i) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path
            d="M0-9 2.2-2.2 9 0 2.2 2.2 0 9-2.2 2.2-9 0-2.2-2.2z"
            fill="#fee48a"
            className="origin-center animate-twinkle [transform-box:fill-box] motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.7}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

export function FundSecurity() {
  const [protectionPoint, ...restPoints] = securityPoints.slice(2);
  const protectionHasHighlight = protectionPoint.startsWith(HIGHLIGHT);

  return (
    <Section tone="light" glow="none">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#5f259e_0%,#3d1766_45%,#22103a_100%)] text-white shadow-[0_40px_80px_-40px_rgb(61_23_102/0.7)] ring-1 ring-white/10">
          {/* Flowing light ribbons behind everything. */}
          <svg aria-hidden viewBox="0 0 1200 520" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
            <path d="M-40 420C220 300 420 520 700 380S1080 120 1260 200" fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="60" />
            <path d="M-40 470C260 360 460 560 760 420S1100 200 1260 260" fill="none" stroke="#b088ee" strokeOpacity="0.18" strokeWidth="2" />
            <path d="M-40 380C240 260 440 470 720 340S1080 80 1260 150" fill="none" stroke="#fdce2a" strokeOpacity="0.25" strokeWidth="1.5" />
          </svg>
          <div aria-hidden className="pointer-events-none absolute -top-24 right-[12%] -z-10 size-96 rounded-full bg-brand-400/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-white/15 sm:inset-4" />

          <div className="grid items-center gap-6 px-6 py-10 sm:px-12 sm:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-16 lg:py-14">
            <div className="flex flex-col items-start">
              <h2 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl">
                Security of <span className="text-gold-400">Funds</span>
              </h2>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-800 shadow-sm">
                <svg aria-hidden viewBox="0 0 20 20" className="size-4 text-brand-700" fill="currentColor">
                  <path d="M10 1.5 3 4.5v5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9v-5l-7-3Z" />
                </svg>
                $1 Million Excess Loss Insurance Per Account
              </span>

              <p className="mt-6 max-w-xl font-display text-xl leading-snug font-semibold sm:text-2xl">{securityPoints[0]}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{securityPoints[1]}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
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

              <ButtonLink href={links.login} variant="primary" className="mt-8 rounded-full">
                Sign up Now
              </ButtonLink>
            </div>

            <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
              <ShieldArt className="h-auto w-full overflow-visible" />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
