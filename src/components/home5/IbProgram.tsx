import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { links } from "@/content/site";
import { partnerReasons, partnerStats } from "@/content/partner";
import { ButtonLink } from "@/components/ui/Button";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const STYLES = `
@keyframes ib-photo { from { opacity: 0; transform: scale(.7) translateY(30px); } to { opacity: 1; transform: none; } }
@keyframes ib-pop { from { opacity: 0; transform: scale(.5) translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes ib-chip { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes ib-ping { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(2.6); opacity: 0; } }
.ib-hs.is-visible .ib-photo { animation: ib-photo 1s cubic-bezier(.2,.8,.2,1) .2s both; }
.ib-hs.is-visible .ib-pop { animation: ib-pop .6s cubic-bezier(.2,.9,.3,1.4) var(--d, .8s) both; }
@media (prefers-reduced-motion: reduce) { .ib-anim, .ib-hs * { animation: none !important; } }`;

const reasons = [...partnerReasons[0].points.slice(0, 2), ...partnerReasons.slice(1).map((r) => r.title)];

function Chip({ children, style }: { children: ReactNode; style: CSSProperties }) {
  return (
    <span
      className="ib-anim absolute z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold whitespace-nowrap text-brand-950 shadow-[0_12px_30px_-12px_rgb(61_23_102/0.45)] ring-1 ring-line backdrop-blur"
      style={style}
    >
      <span className="size-1.5 rounded-full bg-gold-500" />
      {children}
    </span>
  );
}

const icons = [
  <path key="p" d="M16 19a4 4 0 0 0-8 0M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM22 19a4 4 0 0 0-3-3.9M2 19a4 4 0 0 1 3-3.9M17 5.1a3 3 0 0 1 0 5.8M7 5.1a3 3 0 0 0 0 5.8" />,
  <path key="c" d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  <path key="t" d="M3 3v18h18M7 15l4-4 3 3 6-6" />,
  <path key="g" d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />,
];

export function IbProgram() {
  return (
    <Section tone="muted">
      <style>{STYLES}</style>
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-white p-6 ring-1 ring-line shadow-[0_40px_80px_-50px_rgb(61_23_102/0.45)] sm:p-10">
          <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_80%_0%,rgb(212_179_245/0.35),transparent_70%)]" />

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">
                <PipzeMark className="size-5 text-gold-500" />
                Pipze Partners
                <span className="h-3 w-px bg-line" />
                <span className="text-muted">Introducing Broker (IB)</span>
              </p>
              <h2 className="mt-5 font-display text-4xl leading-[1.08] font-bold text-brand-950 sm:text-[2.75rem]">
                Pipze Introducing Brokers &amp;
                <span className="block bg-gradient-to-r from-brand-700 via-[#a86de0] to-gold-500 bg-clip-text text-transparent">Institutional Program</span>
              </h2>
              <p className="mt-5 font-display text-lg font-bold text-brand-800">Earn More. Grow Faster. Partner with Pipze.</p>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">
                Join Pipze&apos;s Introducing Brokers (IB) and Institutional Program to unlock powerful earning opportunities and premium trading
                benefits. Whether you&apos;re an individual introducer, fund manager, or financial institution Pipze empowers you with the tools,
                transparency, and technology to scale your business.
              </p>
              <div className="mt-8">
                <ButtonLink href={links.login} className="rounded-full !bg-gold-400 !text-brand-950 shadow-[0_14px_30px_-12px_rgb(245_191_18/0.9)] hover:!bg-gold-300">
                  Become an IB
                </ButtonLink>
              </div>
            </div>

            <Reveal variant="zoom" className="ib-hs relative mx-auto w-full max-w-lg py-6 sm:pr-6">
              <span aria-hidden className="absolute -top-2 -right-2 size-40 rounded-full bg-gold-400/30 blur-3xl" />
              <span aria-hidden className="absolute -bottom-4 -left-4 size-48 rounded-full bg-brand-300/40 blur-3xl" />
              <span aria-hidden className="absolute inset-y-0 right-0 left-10 rounded-[2rem] bg-[linear-gradient(145deg,#8a4fd0,#4a1a80)] sm:left-14" />

              <div className="ib-photo relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_70px_-30px_rgb(42_15_80/0.7)] ring-4 ring-white">
                <Image
                  src="/images/home/ib/partner-deal.webp"
                  alt="Two business partners shaking hands over a signed agreement"
                  fill
                  sizes="(min-width: 1024px) 512px, 90vw"
                  className="object-cover object-[45%_50%]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/10 to-transparent" />
                <div className="ib-pop absolute bottom-4 left-4" style={{ "--d": "1.1s" } as CSSProperties}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 py-1.5 pr-4 pl-1.5 text-sm font-bold whitespace-nowrap text-white ring-1 ring-white/30 backdrop-blur-md">
                    <span className="grid size-7 place-items-center rounded-full bg-gold-400">
                      <PipzeMark className="size-4 text-brand-950" />
                    </span>
                    Become a Pipze partner
                  </span>
                </div>
              </div>

              <div className="ib-pop absolute -top-1 -left-3 z-10 sm:-left-6" style={{ "--d": ".8s" } as CSSProperties}>
                <div className="rounded-2xl bg-white px-4 py-3 text-center shadow-[0_20px_40px_-16px_rgb(42_15_80/0.55)] ring-1 ring-line">
                  <p className="font-display text-3xl leading-none font-extrabold text-brand-700">46%</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">Max commission</p>
                </div>
              </div>

              <Chip style={{ top: "18%", right: 0, animation: "ib-chip 4s ease-in-out infinite" }}>{reasons[0]}</Chip>
              <Chip style={{ top: "30%", right: 0, animation: "ib-chip 4s ease-in-out -1.5s infinite" }}>{reasons[1]}</Chip>
              <Chip style={{ bottom: "2%", right: 0, animation: "ib-chip 4s ease-in-out -3s infinite" }}>{partnerReasons[2].title}</Chip>
            </Reveal>
          </div>

          {/* Partner network at a glance */}
          <div className="relative isolate mt-12 overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#2a0f50_0%,#3d1766_55%,#33135f_100%)] ring-1 ring-brand-800 shadow-[0_30px_60px_-30px_rgb(42_15_80/0.7)]">
            <span aria-hidden className="pointer-events-none absolute -top-24 right-10 -z-10 size-72 rounded-full bg-gold-400/15 blur-3xl" />
            <span aria-hidden className="pointer-events-none absolute -bottom-24 left-10 -z-10 size-72 rounded-full bg-brand-500/30 blur-3xl" />
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
              <p className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-500" />
                The Pipze partner network
              </p>
              <p className="flex items-center gap-2 text-xs font-semibold text-white/70">
                <span className="relative grid size-2.5 place-items-center">
                  <span className="ib-anim absolute size-2.5 rounded-full bg-emerald-400" style={{ animation: "ib-ping 2s ease-out infinite" }} />
                  <span className="size-2 rounded-full bg-emerald-500" />
                </span>
                Growing every month
              </p>
            </div>
            <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
              {partnerStats.map((s, i) => (
                <div
                  key={s.label}
                  className={`group relative flex flex-col gap-4 border-white/10 p-6 transition hover:bg-white/5 ${i < 3 ? "border-b lg:border-b-0" : ""} ${i === 2 ? "sm:border-b-0" : ""} ${i % 2 === 0 ? "sm:border-r" : ""} ${i === 1 ? "lg:border-r" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(145deg,#8a4fd0,#4a1a80)] text-gold-400 shadow-[0_12px_24px_-8px_rgb(0_0_0/0.55),inset_0_1px_0_rgb(255_255_255/0.25)] ring-1 ring-white/15 transition group-hover:-translate-y-0.5">
                      <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {icons[i]}
                      </svg>
                    </span>
                    <span
                      aria-hidden
                      className="font-display text-4xl leading-none font-extrabold text-transparent transition duration-300 group-hover:text-gold-400/20"
                      style={{ WebkitTextStroke: "1.5px rgb(253 206 42 / 0.45)" }}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-col-reverse">
                    <dt className="text-sm text-white/60">{s.label}</dt>
                    <dd className="font-display text-2xl font-extrabold whitespace-nowrap text-white">{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
