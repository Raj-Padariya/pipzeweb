import Image from "next/image";
import { Ribbons } from "@/components/home5/Platforms";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// The live "award" artwork is the set of instant withdrawal methods.
const awards = [
  { src: "/images/award-1.webp", name: "Ethereum" },
  { src: "/images/award-2.webp", name: "USDT (Tether)" },
  { src: "/images/award-3.webp", name: "Mastercard" },
  { src: "/images/award-5.webp", name: "Visa" },
];

// Figures already stated elsewhere on the site (instruments, nav and why-choose copy).
const stats = [
  { value: "1,000", accent: "+", label: "CFD instruments across global markets" },
  { value: "0.0", accent: " pips", label: "Spreads starting from" },
  { value: "120", accent: "+", label: "Global currency pairs" },
  { value: "99.9", accent: "%", label: "Client satisfaction" },
];

export function AwardBand() {
  return (
    <Section tone="dark">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <SectionHeading
          label="Award-winning broker"
          title={
            <>
              Awarded For <span className="font-serif font-normal italic">Fastest Withdrawals Processing</span> in forex trading market easy deposit, instant access!
            </>
          }
          text="No delays, no confusion. Simple, straightforward, and quickest deposits & withdrawals. Fund your trading account with a click via wire transfer or credit card."
        />

        <Reveal delay={120}>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {awards.map(({ src, name }, i) => (
              <li
                key={src}
                className="group relative isolate flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-5 shadow-[0_24px_50px_-26px_rgb(0_0_0/0.6)] transition duration-300 hover:-translate-y-0.5 hover:border-gold-400/40 sm:p-6"
              >
                {/* Same diagonal swoosh + curved ribbon backdrop as the account panel. */}
                <Ribbons id={`award-${i}`} tone="dark" className="inset-0 h-full w-full" />
                <span className="grid size-12 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20 transition duration-300 group-hover:scale-105 sm:size-14">
                  <Image src={src} alt="" width={56} height={56} className="h-auto max-h-8 w-auto max-w-10 object-contain sm:max-h-9 sm:max-w-12" />
                </span>
                <span className="mt-8 block text-[10px] font-bold tracking-[0.16em] text-muted uppercase sm:mt-10">Fast withdrawals via</span>
                <span className="mt-1 block font-display text-sm font-semibold text-ink sm:text-base">{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-line pt-10 lg:grid-cols-4">
        {stats.map((stat, i) => {
          // Two columns on phones (divider before the right one), four on desktop (divider before every column but the first).
          const divider = i % 2 === 1 ? "border-l border-line pl-6 sm:pl-8" : i === 2 ? "lg:border-l lg:border-line lg:pl-8" : "";
          return (
            <div key={stat.label} className={`flex flex-col-reverse justify-end pr-4 ${divider}`}>
              <dt className="mt-2 text-sm leading-relaxed text-muted">{stat.label}</dt>
              <dd className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {stat.value}
                <span className="font-serif font-normal text-gold-400 italic">{stat.accent}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
