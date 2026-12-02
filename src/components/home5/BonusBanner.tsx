import { links } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const bonuses = [
  {
    value: "100%",
    label: "Tradable bonus",
    tagline: "Trade More with Extra Margin, Meet Volume & Withdraw",
    amount: "$25,000",
    before: "Get up to",
    after: "in tradable bonus and use it for extra margin.",
    perks: ["100% Deposit Bonus", "Up to $25,000", "Use for Extra Margin", "Not Withdrawable"],
  },
  {
    value: "50%",
    label: "Withdrawal bonus",
    tagline: "Trade More with Extra Margin, Meet Volume & Withdraw",
    amount: "$3,000",
    before: "Get up to",
    after: "withdrawal bonus with a simple trading requirement.",
    perks: ["50% Withdrawal Bonus", "Up to $3,000", "Use for Extra Margin", "Withdrawal requires completing 50% lot of the bonus amount"],
  },
];

export function BonusBanner() {
  return (
    <Section tone="dark" className="py-12! sm:py-16!" containerClassName="grid gap-6 lg:grid-cols-2">
      {bonuses.map((bonus) => (
      <Reveal key={bonus.label} className="h-full">
        <div className="relative isolate flex h-full flex-col gap-6 overflow-hidden rounded-[2rem] bg-gold-400 p-7 text-brand-950 sm:p-9">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,rgb(255_255_255/0.18)_0_2px,transparent_2px_26px)] [mask-image:linear-gradient(90deg,transparent,#000_70%)]" />
          <div aria-hidden className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.55),transparent)]" />

          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-[5rem] leading-[0.85] font-extrabold tracking-tighter sm:text-[6.5rem]">{bonus.value}</p>
              <p className="mt-2 text-sm font-bold tracking-[0.3em] uppercase">{bonus.label}</p>
            </div>
            <a
              href={links.register}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-brand-950 px-7 text-base font-bold text-white transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-950"
            >
              Claim Now
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div>
            <span className="text-sm font-bold text-brand-700">{bonus.tagline}</span>
            <h2 className="mt-2 font-display text-xl leading-snug font-bold sm:text-2xl">
              {bonus.before} <span className="rounded-lg bg-brand-950 px-2 text-gold-400">{bonus.amount}</span> {bonus.after}
            </h2>
            <ul className="mt-5 flex flex-wrap items-center gap-2">
              {bonus.perks.map((perk) => (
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
        </div>
      </Reveal>
      ))}
    </Section>
  );
}
