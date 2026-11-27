import Image from "next/image";
import type { ReactNode } from "react";
import { links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";


// Products from the copy: forex, indices, commodities, shares, ETFs, bonds.
const products = ["Forex", "Indices", "Commodities", "Shares", "ETFs", "Bonds"];

const countries = ["Latin America", "Thailand", "Philippines", "China", "India", "Bahrain", "Kuwait", "Oman", "Qatar", "Saudi Arabia", "United Arab Emirates", "and beyond"];

const iconProps = { "aria-hidden": true, viewBox: "0 0 24 24", className: "size-4", fill: "currentColor" } as const;

const osIcons: Record<string, ReactNode> = {
  iOS: (
    <svg {...iconProps}>
      <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
    </svg>
  ),
  Android: (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M6 3.5v17l14-8.5-14-8.5Z" />
    </svg>
  ),
  Windows: (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3.5 3.5h7.5v7.5H3.5zM13 3.5h7.5v7.5H13zM3.5 13h7.5v7.5H3.5zM13 13h7.5v7.5H13z" />
    </svg>
  ),
  "Google Play": (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M6 3.5v17l14-8.5-14-8.5Z" />
    </svg>
  ),
  macOS: (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M5 6.5a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 6.5V16H5V6.5ZM2.5 19h19" />
    </svg>
  ),
};

type PlatformCard = {
  name: string;
  sub: string;
  tag: string;
  text: string;
  mark: ReactNode;
  actions: { label: string; href: string }[];
};

const platforms: PlatformCard[] = [
  {
    name: "MetaTrader 5",
    sub: "Desktop & mobile",
    tag: "Advanced",
    text: "Experience the world's most advanced multi-asset platform, with Pipze pricing and execution.",
    mark: <span className="font-display text-sm font-extrabold">MT5</span>,
    actions: [
      { label: "iOS", href: links.mt5Ios },
      { label: "Android", href: links.mt5Android },
      { label: "Windows", href: links.mt5Windows },
      { label: "macOS", href: links.mt5Mac },
    ],
  },
  {
    name: "PipPro",
    sub: "Pipze mobile app",
    tag: "Live",
    text: "PipPro is live on Google Play. Trade CFDs with ease on mobile, wherever you are.",
    mark: <Image src="/images/pippro-app-icon.svg" alt="" width={32} height={32} className="size-8 rounded-lg" />,
    actions: [{ label: "Google Play", href: links.pipproApp }],
  },
];

export function Platforms() {
  return (
    <Section tone="dark" glow="top">
      <SectionHeading
        label="Trading Platforms"
        eyebrow="Best Forex Broker, Trusted Globally"
        title={
          <>
            Industry-Leading <span>Forex Trading Platforms</span>.
          </>
        }
        text="For a truly world-class trading experience"
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
        {/* Device stage: Pipze's real multi-device render floating over a spotlight, with a shine masked to the devices. */}
        <Reveal className="h-full">
          <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#120b1d] p-7 sm:p-9">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(34rem_20rem_at_50%_78%,rgb(95_37_158/0.55),transparent_70%),radial-gradient(20rem_14rem_at_0%_0%,rgb(253_206_42/0.1),transparent_70%)]" />
            <p className="text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase">MetaTrader 5 · PipPro · Web Trader</p>
            <h3 className="mt-2 max-w-sm font-display text-2xl leading-snug font-bold text-white sm:text-[1.7rem]">
              The industry-standard platforms, connected to Pipze.
            </h3>
            <div className="relative -mx-3 mt-auto pt-10 sm:-mx-5">
              <div aria-hidden className="absolute inset-x-12 -bottom-2 h-10 rounded-[50%] bg-black/70 blur-xl" />
              <div className="relative aspect-[2220/1198] animate-bob motion-reduce:animate-none">
                <Image
                  src="/images/platform.webp"
                  alt="Pipze trading platform on desktop, laptop, tablet and phone"
                  fill
                  sizes="(min-width: 1024px) 36rem, 92vw"
                  className="object-contain drop-shadow-[0_24px_30px_rgb(0_0_0/0.5)]"
                />
                <div aria-hidden className="absolute inset-0 overflow-hidden [mask-image:url(/images/platform.webp)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]">
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-5">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <article className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-gold-400/40 hover:bg-white/[0.05] sm:p-7">
                {/* A light runs along the top edge of each card. */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-px overflow-hidden">
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-reel-glint bg-gradient-to-r from-transparent via-gold-400 to-transparent" style={{ animationDelay: `${i * 0.8}s` }} />
                </span>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-brand-950 ring-4 ring-white/10 transition group-hover:ring-gold-400/30">{p.mark}</span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{p.name}</h3>
                      <p className="text-xs text-white/55">{p.sub}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-white/70 uppercase">{p.tag}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/70">{p.text}</p>

                <div className={`mt-5 grid gap-2 ${p.actions.length > 1 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-1 sm:max-w-xs"}`}>
                  {p.actions.map((a) => (
                    <a
                      key={a.label}
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={p.actions.length > 1 ? `${p.name} for ${a.label}` : undefined}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                    >
                      {osIcons[a.label]}
                      {a.label}
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          {/* CTAs sit in the space left under the platform cards, so they add no height to the section. */}
          <Reveal delay={200} className="mt-auto flex flex-wrap items-center gap-3 lg:pb-1">
            <ButtonLink href={links.register} className="rounded-full">
              Sign up Now
            </ButtonLink>
            <ButtonLink href={links.webTrader} variant="outline" className="rounded-full">
              Launch Web Trader
            </ButtonLink>
            <ButtonLink href="/forex-trading-platforms/overview" variant="outline" className="rounded-full">
              Explore platforms
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      {/* Copy from the original section: products and countries, with the countries on a slow marquee. */}
      <Reveal className="mt-5">
        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03]">
          <div className="flex flex-col gap-6 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-white/70">
              One of the world&apos;s leading CFD brokers with over 5+ years of market experience, Pipze best forex trading platform provides traders with access to 1,000+ CFD products, including forex, indices, commodities, shares, ETFs, and even bonds.
            </p>
            <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
              {products.map((product) => (
                <span key={product} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-sm font-semibold text-white">
                  {product}
                </span>
              ))}
            </div>
          </div>
          <div className="relative flex overflow-hidden border-t border-white/10 py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <p className="sr-only">Available in {countries.join(", ")}.</p>
            <div aria-hidden className="flex w-max shrink-0 animate-perk-marquee items-center motion-reduce:animate-none">
              {[...countries, ...countries].map((country, i) => (
                <span key={i} className="flex items-center gap-4 px-4 text-xs font-semibold tracking-[0.18em] whitespace-nowrap text-gold-400/85 uppercase">
                  <span className="size-1.5 rotate-45 bg-gold-400/70" />
                  {country}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

    </Section>
  );
}
