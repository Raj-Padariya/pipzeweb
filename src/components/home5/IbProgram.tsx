import type { ReactNode } from "react";
import { links } from "@/content/site";
import { partnerReasons, partnerStats } from "@/content/partner";
import { ButtonLink } from "@/components/ui/Button";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const checks = partnerReasons[0].points;

const STYLES = `
@keyframes ib-sheen { 0% { transform: translateX(-120%) skewX(-20deg); } 60%,100% { transform: translateX(420%) skewX(-20deg); } }
@media (prefers-reduced-motion: reduce) { .ib-anim { animation: none !important; } }`;

// Same line-icon style as the Why Choose cards.
const statIcons = [
  <path key="partners" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
  <path key="commission" d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  <path key="volume" d="M22 7l-8.5 8.5-5-5L2 17M16 7h6v6" />,
  <path key="clients" d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />,
];

// Bento order and look: yellow hero tile, two white tiles, purple tile (uneven widths on a 5-column grid).
const tiles = [
  { stat: 0, tone: "gold", span: "col-span-2 lg:col-span-3" },
  { stat: 3, tone: "white", span: "col-span-1 lg:col-span-2" },
  { stat: 2, tone: "white", span: "col-span-1 lg:col-span-2" },
  { stat: 1, tone: "purple", span: "col-span-2 lg:col-span-3" },
] as const;

// "20,000+" → ["20,000", "+"], "$1,500+ Billion" → ["$1,500+", "Billion"]
function splitValue(value: string): [string, string] {
  const space = value.lastIndexOf(" ");
  if (space > 0) return [value.slice(0, space), value.slice(space + 1)];
  return value.endsWith("+") ? [value.slice(0, -1), "+"] : [value, ""];
}

function Icon({ children, className = "size-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function IbProgram() {
  return (
    <Section tone="muted">
      <style>{STYLES}</style>
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-white p-6 ring-1 ring-line shadow-[0_40px_80px_-50px_rgb(61_23_102/0.45)] sm:p-10">
          <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_85%_0%,rgb(212_179_245/0.4),transparent_70%),radial-gradient(40%_40%_at_0%_100%,rgb(253_206_42/0.12),transparent_70%)]" />

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">
                Pipze Partners
                <span className="h-3 w-px bg-line" />
                <span className="rounded-full bg-gold-400 px-2.5 py-1 text-brand-950 shadow-[0_8px_18px_-8px_rgb(245_191_18/0.9)]">Introducing Broker (IB)</span>
              </p>
              <h2 className="mt-5 font-display text-4xl leading-[1.08] font-bold text-brand-950 sm:text-[2.75rem]">
                Pipze{" "}
                <span className="relative z-0 whitespace-nowrap">
                  Introducing Brokers
                  <span aria-hidden className="absolute inset-x-[-0.15em] bottom-[0.06em] -z-10 h-[0.42em] -skew-x-6 rounded-sm bg-gold-400/80" />
                </span>{" "}
                &amp;
                <span className="block bg-gradient-to-r from-brand-700 via-[#a86de0] to-gold-500 bg-clip-text text-transparent">Institutional Program</span>
              </h2>
              <p className="mt-5 font-display text-lg font-bold text-brand-800">Earn More. Grow Faster. Partner with Pipze.</p>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">
                Join Pipze&apos;s Introducing Brokers (IB) and Institutional Program to unlock powerful earning opportunities and premium trading
                benefits. Whether you&apos;re an individual introducer, fund manager, or financial institution Pipze empowers you with the tools,
                transparency, and technology to scale your business.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {checks.map((c) => (
                  <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-brand-950/[0.04] px-3 py-1.5 text-xs font-semibold text-brand-950 ring-1 ring-line">
                    <span className="grid size-4 place-items-center rounded-full bg-gold-400 text-brand-950">
                      <Icon className="size-2.5">
                        <path d="m5 12 5 5 9-10" />
                      </Icon>
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
            <dl className="grid grid-cols-2 gap-3 lg:grid-cols-5">
              {tiles.map((t, i) => {
                const s = partnerStats[t.stat];
                const [num, accent] = splitValue(s.value);
                const big = t.tone !== "white";
                return (
                  <Reveal key={s.label} delay={i * 90} className={t.span}>
                    <div
                      className={`group relative isolate flex h-full min-h-40 flex-col overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1 ${
                        t.tone === "gold"
                          ? "bg-gold-400 text-brand-950 shadow-[0_30px_50px_-30px_rgb(201_143_0/0.8)]"
                          : t.tone === "purple"
                            ? "bg-[linear-gradient(135deg,#6e33b0_0%,#3d1766_60%,#2a0f50_100%)] text-white shadow-[0_30px_50px_-28px_rgb(42_15_80/0.85)]"
                            : "bg-white text-brand-950 ring-1 ring-line shadow-[0_24px_50px_-34px_rgb(61_23_102/0.5)]"
                      } ${big ? "lg:min-h-48" : ""}`}
                    >
                      <span
                        className={`grid size-12 place-items-center rounded-2xl ring-1 transition duration-300 group-hover:-translate-y-0.5 ${
                          t.tone === "purple"
                            ? "bg-[linear-gradient(150deg,#9a5fd6_0%,#7c3fbd_50%,#6e33b0_100%)] text-white shadow-[0_12px_24px_-10px_rgb(20_6_40/0.7)] ring-white/30"
                            : "bg-[linear-gradient(135deg,#8547c2_0%,#5f259e_55%,#3d1766_100%)] text-gold-400 shadow-[0_12px_24px_-10px_rgb(95_37_158/0.7)] ring-white/40"
                        }`}
                      >
                        <Icon className="size-6">{statIcons[t.stat]}</Icon>
                      </span>
                      {big ? (
                        <PipzeMark
                          className={`absolute -right-8 -bottom-10 -z-10 size-40 transition duration-500 group-hover:rotate-6 ${t.tone === "gold" ? "text-brand-950/[0.07]" : "text-white/[0.07]"}`}
                        />
                      ) : (
                        <Icon className="absolute -top-3 -right-3 -z-10 size-28 text-brand-500/[0.08] transition group-hover:text-brand-500/[0.14]">{statIcons[t.stat]}</Icon>
                      )}

                      <div className="mt-auto flex flex-col-reverse pt-4">
                        <dt className={`mt-1.5 text-xs sm:text-sm ${t.tone === "purple" ? "text-white/70" : t.tone === "gold" ? "text-brand-950/70" : "text-muted"}`}>
                          {s.prefix && <span className="font-semibold">{s.prefix} </span>}
                          {s.label}
                        </dt>
                        <dd
                          className={`font-display leading-none font-semibold tracking-tighter whitespace-nowrap ${
                            big ? "text-4xl sm:text-5xl lg:text-[2rem] xl:text-[2.6rem]" : "text-2xl xl:text-3xl"
                          }`}
                        >
                          {num}
                          <span className={`ml-1 font-serif font-medium italic ${big ? "text-2xl" : "text-lg"} ${t.tone === "purple" ? "text-gold-400" : "text-brand-700"}`}>
                            {accent}
                          </span>
                        </dd>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </dl>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink
                href={links.login}
                className="relative overflow-hidden !rounded-full !bg-[linear-gradient(100deg,#fdce2a,#ffe27a_45%,#f5bf12)] !px-7 !py-3 !font-bold !text-brand-950 shadow-[0_14px_30px_-12px_rgb(245_191_18/0.95)] ring-1 ring-[#e0aa00]/40 hover:-translate-y-0.5"
              >
                <span
                  aria-hidden
                  className="ib-anim pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                  style={{ animation: "ib-sheen 3s ease-in-out infinite" }}
                />
                <span className="relative">Become an IB</span>
              </ButtonLink>
              <ButtonLink
                href="/forex-partner-program/introducing-broker"
                variant="outline"
                className="!rounded-full !border-brand-700/30 !px-7 !py-3 !font-bold !text-brand-700 hover:-translate-y-0.5 hover:!border-brand-700 hover:!bg-brand-700/5"
              >
                Learn More
              </ButtonLink>
            </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
