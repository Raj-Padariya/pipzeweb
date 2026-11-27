import { links } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { IbAudienceTiles } from "./IbAudienceTiles";
import { IbPartnerCard } from "./IbPartnerCard";

// Staggered so the dust never rises in step.
const motes = [
  { left: "30%", delay: "0s", duration: "10s" },
  { left: "44%", delay: "1.6s", duration: "12s" },
  { left: "58%", delay: "3.1s", duration: "10s" },
  { left: "71%", delay: "0.8s", duration: "11s" },
  { left: "37%", delay: "5.2s", duration: "13s" },
  { left: "64%", delay: "6.4s", duration: "10s" },
  { left: "52%", delay: "7.9s", duration: "12s" },
  { left: "78%", delay: "4.4s", duration: "14s" },
];

const perks = ["Individual Introducers", "Fund Managers", "Financial Institutions", "Powerful Earning Opportunities", "Premium Trading Benefits", "Full Transparency", "Earn More · Grow Faster"];

export function IbProgram() {
  return (
    <Section tone="dark">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-gold-400/15 bg-[#0e0914]">
          {/* Spotlight beams falling on the card. */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(28rem_30rem_at_78%_0%,rgb(253_206_42/0.18),transparent_70%),radial-gradient(40rem_18rem_at_78%_100%,rgb(253_206_42/0.08),transparent_70%),radial-gradient(30rem_20rem_at_0%_100%,rgb(95_37_158/0.35),transparent_70%)]" />
          <div aria-hidden className="absolute inset-y-0 right-[12%] -z-10 w-1/3 bg-[linear-gradient(to_bottom,rgb(253_206_42/0.12),transparent_70%)] [clip-path:polygon(35%_0,65%_0,100%_100%,0_100%)]" />

          <div className="grid items-center gap-12 p-7 sm:p-10 lg:grid-cols-2 lg:p-14">
            <div>
              <p className="flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-gold-400 uppercase">
                Pipze Partner Program
                <span aria-hidden className="h-3 w-px bg-white/25" />
                <span className="text-white/55">IB &amp; Institutional</span>
              </p>
              <h2 className="mt-5 font-display text-5xl leading-[1.05] font-bold text-white sm:text-6xl">
                Earn More.
                <br />
                <span className="animate-text-shine bg-[linear-gradient(100deg,#f5d77a_0%,#f5d77a_35%,#fff6d1_50%,#f5d77a_65%,#f5d77a_100%)] bg-[length:200%_100%] bg-clip-text text-transparent motion-reduce:animate-none">
                  Grow Faster.
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
                Join Pipze&apos;s <strong className="font-semibold text-white">Introducing Brokers (IB) and Institutional Program</strong> to unlock powerful earning opportunities and premium trading benefits. Whether you&apos;re an individual introducer, fund manager, or financial institution Pipze empowers you with the tools, transparency, and technology to scale your business.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={links.login}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-7 text-sm font-bold tracking-[0.12em] text-brand-950 uppercase shadow-[0_14px_36px_-12px_rgb(253_206_42/0.9)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                >
                  <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                  <span className="relative">Become an IB</span>
                  <span aria-hidden className="relative transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>

            <div className="relative flex flex-col items-center">
              {/* Gold dust drifting up through the spotlight. */}
              <div aria-hidden className="pointer-events-none absolute -inset-y-14 -inset-x-6 overflow-hidden motion-reduce:hidden">
                {motes.map((m) => (
                  <i
                    key={m.left}
                    className="absolute -bottom-2 size-[3px] animate-mote rounded-full bg-gold-100 opacity-0 shadow-[0_0_6px_rgb(253_206_42/0.9)]"
                    style={{ left: m.left, animationDelay: m.delay, animationDuration: m.duration }}
                  />
                ))}
              </div>
              <div className="relative w-full max-w-md animate-card-float motion-reduce:animate-none">
                <IbPartnerCard />
              </div>
              <p className="relative mt-12 flex items-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-white/45 uppercase">
                <span aria-hidden className="h-px w-10 bg-white/20" />
                <span className="hidden sm:inline">Move to tilt ·</span> Tap to flip
                <span aria-hidden className="h-px w-10 bg-white/20" />
              </p>
            </div>
          </div>

          <div className="relative mx-4 mb-4 overflow-hidden rounded-[1.5rem] border border-gold-400/15 bg-[radial-gradient(60%_90%_at_50%_0%,rgb(253_206_42/0.08),transparent_60%),linear-gradient(rgb(21_18_31/0.94),rgb(14_12_21/0.94))] sm:mx-7 sm:mb-7 lg:mx-10">
            <span aria-hidden className="absolute top-0 -left-[40%] z-10 h-px w-[40%] animate-sweep-line bg-gradient-to-r from-transparent via-gold-100 to-transparent motion-reduce:hidden" />
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
              <p className="flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-gold-400 uppercase">
                <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400" />
                Who it&apos;s for
              </p>
              <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-white/50 uppercase">
                <span aria-hidden className="size-2 animate-dot-pulse rounded-full bg-gold-400 motion-reduce:animate-none" />
                Introducers · Managers · Institutions
              </p>
            </div>
            <IbAudienceTiles />
          </div>

          <div className="relative flex overflow-hidden border-t border-white/10 py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div aria-hidden className="flex w-max shrink-0 animate-perk-marquee items-center motion-reduce:animate-none">
              {[...perks, ...perks].map((perk, i) => (
                <span key={i} className="flex items-center gap-6 px-6 text-xs font-semibold tracking-[0.22em] whitespace-nowrap text-gold-300/80 uppercase">
                  <span className="size-1.5 rotate-45 bg-gold-400/70" />
                  {perk}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
