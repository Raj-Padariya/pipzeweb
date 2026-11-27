import { links } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const perks = ["Tradable bonus", "Withdrawable bonus", "Up to $40,000*"];

export function BonusBanner() {
  return (
    <Section tone="light" className="py-8! sm:py-12!">
      <Reveal>
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-[2rem] bg-gold-400 p-7 text-brand-950 sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:gap-12 lg:px-12">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,rgb(255_255_255/0.18)_0_2px,transparent_2px_26px)] [mask-image:linear-gradient(90deg,transparent,#000_70%)]" />
          <div aria-hidden className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.55),transparent)]" />

          <div className="relative">
            <p className="font-display text-[6.5rem] leading-[0.85] font-extrabold tracking-tighter sm:text-[8.5rem]">50%</p>
            <p className="mt-2 text-sm font-bold tracking-[0.3em] uppercase">Deposit bonus</p>
          </div>

          <div>
            <span className="text-sm font-bold text-brand-700">Trade Smart Trade Confident</span>
            <h2 className="mt-2 max-w-xl font-display text-2xl leading-snug font-bold sm:text-3xl">
              Receive up to <span className="rounded-lg bg-brand-950 px-2 text-gold-400">$40,000*</span> in tradable and withdrawable bonuses.
            </h2>
            <ul className="mt-5 flex flex-wrap items-center gap-2">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-1.5 rounded-full bg-brand-950/10 px-3 py-1.5 text-xs font-bold">
                  <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {perk}
                </li>
              ))}
              <li className="px-1 text-xs font-medium text-brand-950/75">*Terms &amp; Conditions Apply.</li>
            </ul>
          </div>

          <a
            href={links.register}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 w-fit items-center gap-2 rounded-full bg-brand-950 px-8 text-base font-bold text-white transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-950"
          >
            Claim Now
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
