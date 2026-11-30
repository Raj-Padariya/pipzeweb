import Image from "next/image";
import type { ReactNode } from "react";
import { links, liquidityProviders, stpFeatures } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const featureIcons: Record<string, ReactNode> = {
  "Direct Market Access": <path d="M4 12h13M13 6l6 6-6 6" />,
  "Fast & Smooth Execution": <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  "Better Pricing & Low Spreads": <path d="M4 17 9 12l4 3 7-8M15 7h5v5" />,
};

type Station = { kind: "start" | "feature" | "end"; title: string; text: string; icon: ReactNode };

// The route an order takes: from the trader, through the three STP promises, out to the liquidity providers.
const stations: Station[] = [
  { kind: "start", title: "You place a trade", text: "Buy or sell from any Pipze platform.", icon: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" /> },
  ...stpFeatures.map((f): Station => ({ kind: "feature", title: f.title, text: f.text, icon: featureIcons[f.title] })),
  {
    kind: "end",
    title: "Liquidity providers",
    text: "Your order is filled straight from the market, no dealing desk.",
    icon: <path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />,
  },
];

const nodeStyles: Record<Station["kind"], string> = {
  start: "bg-white text-brand-700 ring-2 ring-brand-300",
  feature: "bg-[linear-gradient(150deg,#9a5fd6_0%,#7c3fbd_50%,#6e33b0_100%)] text-white shadow-[0_14px_28px_-12px_rgb(95_37_158/0.7)]",
  end: "bg-gold-400 text-brand-950 shadow-[0_14px_28px_-12px_rgb(253_206_42/0.9)]",
};

const shownLogos = liquidityProviders.slice(0, 3);

export function StpBroker() {
  return (
    <Section tone="light">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
        <SectionHeading
          label="STP Execution"
          eyebrow="Trusted by Traders Worldwide"
          title={
            <>
              Globally <span>STP Broker</span>.
            </>
          }
        />
        <div>
          <p className="text-base leading-relaxed text-muted">
            Pipze forex low spread broker, offers direct market access with 0.0 pip spreads, fast execution, and no dealing desk trade globally with full transparency.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ButtonLink href={links.register} className="rounded-full">
              Start Trading
            </ButtonLink>
            <span className="rounded-full bg-brand-800 px-4 py-2 text-sm font-semibold text-white">
              Spreads from <span className="text-gold-400">0.0 pips</span>
            </span>
          </div>
        </div>
      </div>

      <Reveal className="mt-12">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#f7f3fb] p-5 ring-1 ring-brand-300/40 sm:p-8 lg:px-6 lg:py-12">
          {/* Faint blueprint grid behind the route. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgb(133_71_194/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(133_71_194/0.08)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_80%)]"
          />

          <ol aria-label="How Pipze routes your order" className="relative grid gap-5 lg:grid-cols-5 lg:gap-0">
            {/* Route line on desktop, centred on the 68px nodes; phones draw a connector per stop instead. */}
            <span aria-hidden className="absolute top-[34px] right-[10%] left-[10%] hidden h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-300 via-brand-500 to-gold-400 lg:block">
              <span className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400 shadow-[0_0_0_4px_rgb(253_206_42/0.3),0_0_16px_rgb(253_206_42/0.9)] [animation:stp-travel_4s_ease-in-out_infinite] motion-reduce:hidden" />
            </span>

            {stations.map((s, i) => (
              <li key={s.title} className="group relative flex gap-4 lg:flex-col lg:items-center lg:px-2.5 lg:text-center">
                {i < stations.length - 1 && (
                  <span aria-hidden className={`absolute top-[68px] -bottom-5 left-[33px] w-1 -translate-x-1/2 lg:hidden ${s.kind === "feature" && stations[i + 1].kind === "end" ? "bg-gradient-to-b from-brand-500 to-gold-400" : "bg-brand-400"}`} />
                )}
                <span className="relative z-10 shrink-0 self-start rounded-full bg-[#f7f3fb] p-1.5 lg:self-center">
                  <span className={`grid size-14 place-items-center rounded-full transition duration-300 group-hover:-translate-y-1 ${nodeStyles[s.kind]}`}>
                    <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      {s.icon}
                    </svg>
                  </span>
                </span>

                <div className="flex-1 rounded-2xl bg-white p-4 ring-1 ring-brand-300/40 shadow-[0_16px_32px_-26px_rgb(61_23_102/0.5)] transition duration-300 group-hover:ring-brand-500/50 lg:mt-5 lg:w-full">
                  <h3 className="font-display text-base font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                  {s.kind === "end" && (
                    <div className="mt-3 flex items-center gap-1.5 lg:justify-center">
                      {shownLogos.map((src) => (
                        <span key={src} className="grid h-8 w-14 place-items-center rounded-lg bg-white px-1.5 ring-1 ring-brand-300/50">
                          <Image src={src} alt="" width={80} height={24} className="h-4 w-full object-contain" />
                        </span>
                      ))}
                      <span className="grid h-8 place-items-center rounded-lg bg-brand-700 px-2 text-xs font-bold text-white">
                        +{liquidityProviders.length - shownLogos.length}
                      </span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}
