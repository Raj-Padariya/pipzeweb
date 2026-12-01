import Image from "next/image";
import { links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FUNDED = "https://pipzefunded.com";

// Every link in the pipzefunded.com header, in the same order.
const nav = [
  { label: "Challenges", href: `${FUNDED}/challenges` },
  { label: "Pipze Funded App", href: `${FUNDED}/mobile-app`, isNew: true },
  { label: "How it works", href: `${FUNDED}/#how-it-works` },
  { label: "Rewards", href: `${FUNDED}/#rewards` },
  { label: "Rules", href: `${FUNDED}/rules` },
  { label: "FAQ", href: `${FUNDED}/#faq` },
];

const googlePlay = "https://play.google.com/store/apps/details?id=com.pipprop.app";

// Plans, prices and rules as published on pipzefunded.com.
const challenges = [
  { name: "2-Step", detail: "2 phases · up to 80% share", price: "$13.50" },
  { name: "1-Step", detail: "1 phase · up to 90% share", price: "$16" },
  { name: "Instant", detail: "Funded from day one", price: "$36" },
];

const stats = [
  { value: "90%", label: "Reward share" },
  { value: "$200K", label: "Max account" },
  { value: "14 days", label: "First reward" },
];

const perks = ["News trading", "Weekend holding", "Unlimited trading period", "1:100 leverage", "Pay with Bank Transfer or UPI"];

const LOGO = "/images/home/funded/pipze-funded-logo.png";

function ExternalIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h4v4M13 3 7 9M11 9.5V13H3V5h3.5" />
    </svg>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function PipzeFunded() {
  return (
    <Section tone="dark" glow="center">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="flex flex-col gap-6">
          <Reveal>
            <a
              href={FUNDED}
              {...ext}
              className="group inline-flex items-center gap-3 rounded-2xl bg-white py-2 pr-4 pl-3 shadow-[0_18px_40px_-18px_rgb(253_206_42/0.6)] ring-1 ring-gold-400/40 transition hover:-translate-y-0.5"
            >
              <Image src={LOGO} alt="Pipze Funded" width={877} height={282} className="h-8 w-auto" />
              <span className="flex items-center gap-1 border-l border-brand-300/60 pl-3 text-xs font-bold text-brand-700">
                Our prop firm
                <ExternalIcon className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Reveal>
          <SectionHeading
            label="Pipze Funded"
            eyebrow="Prop Trading Challenges"
            title={
              <>
                Trade our capital. <span>Keep up to 90%</span> of the profit.
              </>
            }
            text="Pipze runs simulated evaluations on live market data. Pass the rules on an account up to $200K, get funded, and request rewards on the cycle published for your plan."
          />
          <Reveal>
            <ul className="flex flex-wrap gap-2">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/10 ring-inset">
                  <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {perk}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={links.funded} className="rounded-full">
                Start a Challenge
              </ButtonLink>
              <ButtonLink href={FUNDED} variant="outline" className="rounded-full">
                Visit pipzefunded.com
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="relative">
            <span aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[38rem] -translate-1/2 animate-[tap-border_60s_linear_infinite] rounded-full bg-[repeating-conic-gradient(from_0deg,rgb(253_206_42/0.1)_0deg_7deg,transparent_7deg_20deg)] [mask-image:radial-gradient(closest-side,black,transparent)] motion-reduce:animate-none" />
            <span className="animate-float absolute -bottom-6 -left-3 z-20 rounded-2xl bg-gold-400 px-3.5 py-2 text-brand-950 shadow-[0_16px_32px_-12px_rgb(253_206_42/0.9)] motion-reduce:animate-none sm:-left-8">
              <span className="block text-[9px] font-bold tracking-[0.18em] uppercase">Keep up to</span>
              <span className="block font-display text-xl leading-none font-extrabold">90%</span>
            </span>

            {/* A browser window showing pipzefunded.com, so it reads as its own site. */}
            <div className="relative overflow-hidden rounded-[1.6rem] p-[2px] shadow-[0_50px_100px_-40px_rgb(0_0_0/0.85)]">
              <span aria-hidden className="absolute top-1/2 left-1/2 size-[220%] -translate-1/2 animate-[tap-border_7s_linear_infinite] bg-[conic-gradient(from_0deg,#fdce2a,#8547c2,#fff3c4,#5f259e,#fdce2a)] motion-reduce:animate-none" />
              <div className="relative overflow-hidden rounded-[calc(1.6rem-2px)] bg-[#f7f3fb] text-brand-950">
                {/* Browser chrome */}
                <div className="flex items-center gap-3 border-b border-brand-300/40 bg-white px-4 py-2.5">
                  <span aria-hidden className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" />
                  </span>
                  <a
                    href={FUNDED}
                    {...ext}
                    className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-[#f7f3fb] px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-brand-300/40 transition hover:ring-brand-500"
                  >
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3 shrink-0" fill="currentColor">
                      <path d="M5 7V5a3 3 0 0 1 6 0v2h.5A1.5 1.5 0 0 1 13 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 13.5v-5A1.5 1.5 0 0 1 4.5 7H5Zm1.5 0h3V5a1.5 1.5 0 0 0-3 0v2Z" />
                    </svg>
                    <span className="truncate">pipzefunded.com</span>
                    <ExternalIcon className="ml-auto size-3.5 shrink-0" />
                  </a>
                </div>

                {/* Site header with all of its links */}
                <div className="border-b border-brand-300/40 bg-white px-4 py-3 sm:px-5">
                  <div className="flex items-center justify-between gap-3">
                    <a href={FUNDED} {...ext} aria-label="Pipze Funded home">
                      <Image src={LOGO} alt="Pipze Funded" width={877} height={282} className="h-7 w-auto sm:h-8" />
                    </a>
                    <div className="flex items-center gap-2">
                      <a href={`${FUNDED}/login`} {...ext} className="rounded-full px-3 py-1.5 text-xs font-bold text-brand-800 transition hover:bg-brand-300/20">
                        Sign in
                      </a>
                      <a href={`${FUNDED}/register`} {...ext} className="rounded-full bg-brand-700 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-brand-800">
                        Create account
                      </a>
                    </div>
                  </div>
                  <nav aria-label="Pipze Funded" className="mt-3 flex flex-wrap items-center gap-1.5">
                    {nav.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        {...ext}
                        className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-brand-800 ring-1 ring-brand-300/50 transition hover:bg-brand-700 hover:text-white hover:ring-brand-700"
                      >
                        {item.label}
                        {item.isNew && <span className="rounded-full bg-gold-400 px-1.5 text-[9px] font-extrabold text-brand-950">NEW</span>}
                      </a>
                    ))}
                    <a
                      href={googlePlay}
                      {...ext}
                      className="flex items-center gap-1.5 rounded-full bg-brand-950 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-brand-700"
                    >
                      <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
                        <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1Zm11 8.5 2.6-2.6 3.2 1.8c.9.5.9 1.6 0 2.1l-3.2 1.8-2.6-2.6v-.5Zm-1.1-1.1L5 1.3l10.8 6.1-2.3 2.3Zm0 4.6 2.3 2.3L5 22.7l8.5-8.4Z" />
                      </svg>
                      Live on Google Play
                    </a>
                  </nav>
                </div>

                {/* Page body */}
                <div className="relative p-4 sm:p-5">
                  <span aria-hidden className="absolute -top-20 -right-20 size-64 animate-pulse rounded-full bg-gold-400/25 blur-3xl motion-reduce:animate-none" />
                  <div className="relative flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 font-display text-base font-bold whitespace-nowrap">
                      <span aria-hidden className="relative flex size-2.5">
                        <span className="absolute inset-0 animate-ping rounded-full bg-brand-700 motion-reduce:hidden" />
                        <span className="relative size-2.5 rounded-full bg-brand-700" />
                      </span>
                      Choose your challenge
                    </p>
                    <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold tracking-[0.16em] whitespace-nowrap text-brand-700 uppercase ring-1 ring-brand-300/50">
                      Accounts $5K – $200K
                    </span>
                  </div>

                  <ul className="relative mt-4 grid gap-2.5">
                    {challenges.map((c, i) => {
                      const popular = i === 0;
                      return (
                        <li key={c.name}>
                          <Reveal delay={200 + i * 120}>
                            <a
                              href={`${FUNDED}/challenges`}
                              {...ext}
                              className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl px-4 py-3.5 transition duration-300 hover:-translate-y-1 ${
                                popular
                                  ? "bg-gold-400 shadow-[0_18px_36px_-18px_rgb(253_206_42/0.9)]"
                                  : "bg-white ring-1 ring-brand-300/50 hover:shadow-[0_18px_36px_-20px_rgb(95_37_158/0.5)] hover:ring-brand-500"
                              }`}
                            >
                              {popular && <span aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/70 to-transparent motion-reduce:hidden" />}
                              <div className="relative">
                                <p className="flex items-center gap-2 font-display text-base font-bold">
                                  Pipze {c.name}
                                  {popular && <span className="animate-pulse rounded-full bg-brand-800 px-2 py-0.5 text-[9px] font-bold tracking-wider text-gold-400 uppercase motion-reduce:animate-none">Popular</span>}
                                </p>
                                <p className="text-xs text-brand-950/65">{c.detail}</p>
                              </div>
                              <div className="relative text-right transition-transform duration-300 group-hover:scale-110">
                                <p className="text-[9px] font-bold tracking-[0.18em] text-brand-700 uppercase">From</p>
                                <p className={`font-display text-xl leading-tight font-extrabold ${popular ? "" : "text-brand-700"}`}>{c.price}</p>
                              </div>
                            </a>
                          </Reveal>
                        </li>
                      );
                    })}
                  </ul>

                  <Reveal delay={560}>
                    <dl className="relative mt-4 grid grid-cols-3 divide-x divide-brand-300/40 rounded-2xl bg-white py-3 ring-1 ring-brand-300/50">
                      {stats.map((s) => (
                        <div key={s.label} className="flex flex-col-reverse items-center px-2 text-center">
                          <dt className="mt-0.5 text-[11px] text-brand-950/60">{s.label}</dt>
                          <dd className="font-display text-lg font-bold text-brand-700">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
