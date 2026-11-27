import Image from "next/image";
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
    <Section tone="light">
      <SectionHeading
        label="Award-winning broker"
        title={
          <>
            Awarded For <span>Fastest Withdrawals Processing</span> in forex trading market easy deposit, instant access!
          </>
        }
        text="No delays, no confusion. Simple, straightforward, and quickest deposits & withdrawals. Fund your trading account with a click via wire transfer or credit card."
      />

      <Reveal delay={120}>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {awards.map(({ src, name }) => (
            <li
              key={src}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-[0_18px_40px_-22px_rgb(95_37_158/0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-20px_rgb(95_37_158/0.55)] sm:gap-4 sm:p-4"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-950 sm:size-14">
                <Image src={src} alt="" width={56} height={56} className="h-auto max-h-8 w-auto max-w-10 object-contain sm:max-h-9 sm:max-w-12" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-bold tracking-[0.16em] text-muted uppercase">Fast withdrawals via</span>
                <span className="mt-0.5 block font-display text-sm font-bold text-ink sm:text-base">{name}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>

      <dl className="mt-10 grid grid-cols-2 rounded-2xl border border-line bg-surface-muted lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse justify-end px-5 py-6 sm:px-6 ${i > 0 ? "lg:border-l lg:border-line" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-line" : ""} ${i > 1 ? "max-lg:border-t max-lg:border-line" : ""}`}
          >
            <dt className="mt-1 max-w-[16rem] text-sm leading-relaxed text-muted">{stat.label}</dt>
            <dd className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {stat.value}
              <span className="text-brand-700">{stat.accent}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
