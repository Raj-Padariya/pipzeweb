import Link from "next/link";
import { links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Partner types and pillars from the program copy.
const audiences = [
  { title: "Individual Introducer", text: "Refer traders and grow your earnings with Pipze.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" },
  { title: "Fund Manager", text: "Scale the accounts you manage with premium trading benefits.", icon: "M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4" },
  { title: "Financial Institution", text: "An institutional program built to scale your business.", icon: "M4 20h16M6 20V9l6-4 6 4v11M10 20v-5h4v5" },
  { title: "Tools & Technology", text: "The tools, transparency and technology to grow.", icon: "M12 3 4 7v5c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V7l-8-4Zm-3 9 2 2 4-4" },
];

const flow = [
  { title: "Share your link", icon: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" },
  { title: "Clients trade", icon: "M4 19h16M7 15V9M12 15V5M17 15v-4" },
  { title: "You earn", icon: "M12 3v18M16.5 7.5C16 6 14.3 5 12 5c-2.8 0-4.5 1.3-4.5 3.3 0 4.7 9 2.5 9 7.4 0 2-1.8 3.3-4.5 3.3-2.4 0-4.1-1-4.6-2.6" },
];

function Glyph({ d, className }: { d: string; className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export function IbProgram() {
  return (
    <Section tone="muted">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal className="min-w-0">
          <SectionHeading
            label="Partner Program"
            eyebrow="IB & Institutional"
            title={
              <>
                Earn More. <span>Grow Faster.</span>
              </>
            }
            text="Join Pipze's Introducing Brokers (IB) and Institutional Program to unlock powerful earning opportunities and premium trading benefits. Whether you're an individual introducer, fund manager, or financial institution Pipze empowers you with the tools, transparency, and technology to scale your business."
          />

          <ol aria-label="How the partner program works" className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
            {flow.map((step, i) => (
              <li key={step.title} className="relative flex flex-col items-center rounded-2xl bg-white px-2 py-4 text-center ring-1 ring-brand-300/40 shadow-[0_14px_30px_-24px_rgb(61_23_102/0.45)] sm:px-3">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-700 text-white">
                  <Glyph d={step.icon} className="size-5" />
                </span>
                <span className="mt-3 font-display text-sm font-semibold text-ink">{step.title}</span>
                {i < flow.length - 1 && (
                  <span aria-hidden className="absolute top-1/2 -right-2.5 z-10 grid size-5 -translate-y-1/2 place-items-center rounded-full bg-gold-400 text-[11px] font-bold text-brand-900 ring-2 ring-white sm:-right-3 sm:size-6">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={links.login} className="rounded-full">
              Become an IB
            </ButtonLink>
            <Link
              href="/forex-partner-program/introducing-broker"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
            >
              Explore the IB program
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-5 text-white shadow-[0_30px_60px_-28px_rgb(61_23_102/0.8)] sm:p-7">
            <span aria-hidden className="pointer-events-none absolute inset-2.5 rounded-[1.6rem] ring-1 ring-white/10" />
            <span aria-hidden className="absolute -top-24 -right-16 -z-10 size-64 rounded-full bg-gold-400/15 blur-3xl" />
            <PipzeMark className="pointer-events-none absolute -right-10 -bottom-12 -z-10 size-56 text-white/[0.05]" />

            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-white text-brand-700">
                  <PipzeMark className="size-6" />
                </span>
                <span className="font-display text-lg font-semibold">Who it&apos;s for</span>
              </p>
              <span className="rounded-full bg-gold-400/15 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-gold-400 uppercase ring-1 ring-gold-400/30">
                Pipze Partner
              </span>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {audiences.map((a) => (
                <li
                  key={a.title}
                  className="group flex flex-col rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.11] hover:ring-gold-400/40"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-[linear-gradient(150deg,#9a5fd6_0%,#7c3fbd_50%,#6e33b0_100%)] text-white ring-1 ring-white/25 transition group-hover:scale-105">
                    <Glyph d={a.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold">{a.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
