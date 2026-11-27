import Image from "next/image";
import { links, liquidityProviders, stpFeatures } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { IconMedal } from "@/components/ui/IconMedal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpreadCountdown } from "./SpreadCountdown";

const providers = liquidityProviders.slice(0, 4);

const featureIconProps = { "aria-hidden": true, viewBox: "0 0 32 32", className: "relative size-7", fill: "none", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Drawn icons for the three STP features, keyed by title: purple line work with one gold accent each.
const featureIcons: Record<string, React.ReactNode> = {
  "Direct Market Access": (
    <svg {...featureIconProps}>
      <circle cx="6" cy="22" r="3" stroke="#5f259e" />
      <path d="M9 22h6l9-12" stroke="#5f259e" />
      <path d="M19 10h5v5" stroke="#fdce2a" />
      <path d="M22 22h6M25 19v6" stroke="#5f259e" strokeOpacity="0.45" />
    </svg>
  ),
  "Fast & Smooth Execution": (
    <svg {...featureIconProps}>
      <circle cx="17" cy="18" r="10" stroke="#5f259e" />
      <path d="M14 4h6M17 4v4M25 9l2-2" stroke="#5f259e" />
      <path d="M18 12l-4 7h5l-2 5" stroke="#fdce2a" />
      <path d="M2 14h3M1 19h4M2 24h3" stroke="#5f259e" strokeOpacity="0.45" />
    </svg>
  ),
  "Better Pricing & Low Spreads": (
    <svg {...featureIconProps}>
      <path d="M4 15V5h10l14 14-10 10L4 15Z" stroke="#5f259e" />
      <circle cx="9.5" cy="10.5" r="2" stroke="#5f259e" />
      <path d="M16 14v9M12.5 19.5 16 23l3.5-3.5" stroke="#fdce2a" />
    </svg>
  ),
};
// Providers sit on the orbit at 45°, 135°, 225° and 315° (percent of the square board; orbit radius 38%).
const orbitSpots = [
  { x: 76.9, y: 23.1 },
  { x: 76.9, y: 76.9 },
  { x: 23.1, y: 76.9 },
  { x: 23.1, y: 23.1 },
];

// Pipze STP as a hub with the liquidity providers in orbit around it. Every 4s an order lands in the hub and one spoke
// carries it out to a provider (lp-hit is a 16s loop offset by 4s per provider, so they take turns).
function StpOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[19rem]">
      <div aria-hidden className="absolute inset-[12%] rounded-full border border-dashed border-white/20" />
      <div aria-hidden className="absolute inset-[26%] rounded-full border border-white/10" />
      <div aria-hidden className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle,rgb(253_206_42/0.18),transparent_70%)]" />

      <div className="absolute inset-0 animate-[hero-orbit_48s_linear_infinite] motion-reduce:animate-none">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
          {orbitSpots.map((s) => (
            <line key={s.x * 100 + s.y} x1="50" y1="50" x2={s.x} y2={s.y} stroke="rgb(255 255 255 / 0.3)" strokeWidth="0.5" strokeDasharray="1.5 1.5" className="animate-flow-dash motion-reduce:animate-none" />
          ))}
          {orbitSpots.map((s, i) => (
            <line
              key={`hit-${s.x * 100 + s.y}`}
              x1="50"
              y1="50"
              x2={s.x}
              y2={s.y}
              stroke="rgb(253 206 42)"
              strokeWidth="1"
              strokeLinecap="round"
              className="animate-lp-hit opacity-0 motion-reduce:hidden"
              style={{ animationDelay: `${i * 4}s` }}
            />
          ))}
        </svg>

        {providers.map((src, i) => (
          <span key={src} className="absolute -translate-1/2" style={{ left: `${orbitSpots[i].x}%`, top: `${orbitSpots[i].y}%` }}>
            {/* Counter-rotates so the logo stays upright while the orbit turns. */}
            <span className="relative grid h-10 w-[4.5rem] animate-[hero-orbit_48s_linear_infinite_reverse] place-items-center rounded-xl bg-white p-1.5 shadow-[0_10px_24px_-12px_rgb(0_0_0/0.8)] motion-reduce:animate-none">
              <Image src={src} alt="Liquidity provider" width={48} height={32} className="max-h-full w-auto object-contain" />
              <span aria-hidden className="absolute -inset-px animate-lp-hit rounded-xl opacity-0 shadow-[0_0_22px_2px_rgb(253_206_42/0.7)] ring-2 ring-gold-400 motion-reduce:hidden" style={{ animationDelay: `${i * 4}s` }} />
            </span>
          </span>
        ))}
      </div>

      {/* The hub: gold light circling its rim, a signal ring, and a flash each time an order lands. */}
      <div className="absolute inset-[31%]">
        <span aria-hidden className="absolute inset-0 animate-ring-ping rounded-full border border-gold-400/70 motion-reduce:hidden" />
        <div className="relative size-full overflow-hidden rounded-full p-[2px] shadow-[0_0_40px_-6px_rgb(253_206_42/0.7)]">
          <span aria-hidden className="absolute inset-0 bg-gold-400/30" />
          <span
            aria-hidden
            className="absolute inset-[-50%] animate-[hero-orbit_3s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,rgb(255_233_179)_60deg,rgb(253_206_42)_90deg,transparent_140deg,transparent_200deg,rgb(253_206_42/0.8)_260deg,transparent_310deg)] motion-reduce:animate-none"
          />
          <div className="relative flex size-full flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_30%,#3b1b6e,#1a0c33_75%)]">
            <span aria-hidden className="absolute inset-0 animate-stp-hit rounded-full bg-[radial-gradient(circle,rgb(253_206_42/0.45),transparent_70%)] opacity-0 motion-reduce:hidden" />
            <span className="relative grid size-9 place-items-center rounded-full bg-white shadow-[0_0_0_3px_rgb(255_255_255/0.15)]">
              <Image src="/images/favicon.png" alt="" width={28} height={28} className="size-6" />
            </span>
            <span className="relative mt-1 animate-text-shine bg-[linear-gradient(100deg,#fff_0%,#fff_35%,#fdce2a_50%,#fff_65%,#fff_100%)] bg-[length:200%_100%] bg-clip-text font-display text-sm font-bold text-transparent motion-reduce:animate-none">
              Pipze STP
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Compact order ticket: BUY is pressed at the start of each 4s routing cycle.
function OrderTicket() {
  return (
    <div className="w-full max-w-[15rem] rounded-2xl bg-white p-3 text-ink shadow-[0_18px_40px_-22px_rgb(0_0_0/0.8)]">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-muted">Your Order</span>
        <span className="font-display font-semibold">XAUUSD</span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5 text-center text-xs font-semibold text-white">
        <span className="rounded-lg bg-[#d9342b] py-1.5">SELL</span>
        <span className="relative overflow-hidden rounded-lg bg-[#2e8b3a] py-1.5">
          BUY
          <span aria-hidden className="absolute inset-0 animate-stp-press bg-white/40 opacity-0 motion-reduce:hidden" />
        </span>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-muted">
        <span className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-up opacity-75 motion-reduce:hidden" />
          <span className="relative size-1.5 rounded-full bg-up" />
        </span>
        Routed straight to Pipze STP
      </p>
    </div>
  );
}

export function StpBroker() {
  return (
    <Section tone="light">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <SectionHeading
            label="STP Execution"
            eyebrow="Trusted by Traders Worldwide"
            title={
              <>
                Globally <span>STP Broker</span>.
              </>
            }
            text="Pipze forex low spread broker, offers direct market access with 0.0 pip spreads, fast execution, and no dealing desk trade globally with full transparency."
          />
          <ButtonLink href={links.register} className="mt-8 rounded-full">
            Start Trading
          </ButtonLink>
        </div>

        <Reveal delay={100}>
          <div className="relative isolate grid gap-8 overflow-hidden rounded-[2rem] bg-[#140a24] p-6 text-white shadow-[0_40px_80px_-40px_rgb(95_37_158/0.8)] ring-1 ring-white/10 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px overflow-hidden">
              <span className="absolute inset-y-0 w-2/5 animate-sweep-line bg-gradient-to-r from-transparent via-gold-300 to-transparent motion-reduce:hidden" />
            </span>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(22rem_20rem_at_70%_50%,rgb(95_37_158/0.7),transparent_70%),radial-gradient(16rem_12rem_at_0%_0%,rgb(253_206_42/0.1),transparent_70%)]" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(circle_at_70%_50%,#000,transparent_75%)]" />

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <p className="text-sm text-white/70">Spreads from</p>
              <SpreadCountdown />
              <p className="mt-1 font-display text-xl font-semibold">pips</p>
              <ul className="mt-4 flex flex-col items-center gap-2 text-xs font-medium text-white/80 sm:items-start">
                {["Direct market access", "No dealing desk"].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <svg aria-hidden viewBox="0 0 20 20" className="size-4 text-gold-400" fill="currentColor">
                      <path d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3-4.2 4.2a.75.75 0 0 1-1.06 0L6.3 10.8a.75.75 0 1 1 1.06-1.06l1.6 1.6 3.67-3.67a.75.75 0 1 1 1.07 1.06Z" />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6 w-full max-w-[15rem]">
                <OrderTicket />
              </div>
            </div>
            <StpOrbit />
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {stpFeatures.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 80} className="h-full">
            <article className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface-muted p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-700/30 hover:bg-white hover:shadow-[0_20px_40px_-28px_rgb(95_37_158/0.6)] sm:p-7">
              <IconMedal tone="brand">
                {featureIcons[feature.title]}
              </IconMedal>
              <h3 className="mt-6 font-display text-xl font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
