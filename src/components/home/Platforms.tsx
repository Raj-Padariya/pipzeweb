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

const appleLogo =
  "M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z";

// Brand marks for each MetaTrader 5 download: Apple for iOS and macOS, the Android robot, the Windows panes.
const osIcons: Record<string, ReactNode> = {
  iOS: (
    <svg {...iconProps}>
      <path d={appleLogo} />
    </svg>
  ),
  Android: (
    <svg {...iconProps}>
      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z" />
    </svg>
  ),
  Windows: (
    <svg {...iconProps}>
      <path d="M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z" />
    </svg>
  ),
  macOS: (
    <svg {...iconProps}>
      <path d={appleLogo} />
    </svg>
  ),
};

const mt5Downloads = [
  { label: "iOS", href: links.mt5Ios },
  { label: "Android", href: links.mt5Android },
  { label: "Windows", href: links.mt5Windows },
  { label: "macOS", href: links.mt5Mac },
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
            <p className="text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase">PipPro · MetaTrader 5 · Web Trader</p>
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
          {/* PipPro is Pipze's own app, so it leads: a gold light runs round its border and its icon sits in an orbit. */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] p-px shadow-[0_30px_70px_-40px_rgb(253_206_42/0.7)]">
              <div aria-hidden className="absolute inset-0 bg-gold-400/25" />
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 -mt-[40rem] -ml-[40rem] size-[80rem] animate-[hero-orbit_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,rgb(253_206_42/1)_60deg,transparent_120deg,transparent_180deg,rgb(133_71_194/0.9)_240deg,transparent_300deg)] motion-reduce:animate-none"
              />

              <article className="relative isolate overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#170d26] p-6 sm:p-7">
                <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(22rem_14rem_at_0%_0%,rgb(253_206_42/0.16),transparent_70%),radial-gradient(24rem_16rem_at_100%_100%,rgb(95_37_158/0.6),transparent_70%)]" />
                <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                  <span className="absolute inset-y-0 left-0 w-1/4 animate-reel-glint bg-gradient-to-r from-transparent via-gold-300/10 to-transparent motion-reduce:hidden" />
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <span className="relative grid size-16 shrink-0 place-items-center">
                      <span aria-hidden className="absolute inset-0 animate-pulse rounded-2xl bg-gold-400/35 blur-xl motion-reduce:animate-none" />
                      {/* Dashed orbit with a gold satellite circling the icon. */}
                      <span aria-hidden className="absolute -inset-3 animate-[spin_9s_linear_infinite] rounded-full border border-dashed border-gold-400/45 motion-reduce:animate-none">
                        <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400 shadow-[0_0_10px_2px_rgb(253_206_42/0.8)]" />
                      </span>
                      <Image
                        src="/images/pippro-app-icon.svg"
                        alt="PipPro app icon"
                        width={64}
                        height={64}
                        className="relative size-16 rounded-2xl shadow-[0_12px_30px_-10px_rgb(95_37_158/0.9)] ring-1 ring-white/20"
                      />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.18em] text-gold-400 uppercase">Pipze&apos;s own app</p>
                      <h3 className="font-display text-2xl font-bold">
                        <span className="animate-text-shine bg-[linear-gradient(100deg,#fff_0%,#fff_35%,#fdce2a_50%,#fff_65%,#fff_100%)] bg-[length:200%_100%] bg-clip-text text-transparent">
                          PipPro
                        </span>
                      </h3>
                      <p className="text-xs text-white/55">Pipze mobile app</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-up/15 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-up uppercase ring-1 ring-up/30">
                    <span className="relative flex size-1.5">
                      <span className="absolute inset-0 animate-ping rounded-full bg-up opacity-75" />
                      <span className="relative size-1.5 rounded-full bg-up" />
                    </span>
                    Live
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/75">PipPro is live on Google Play. Trade CFDs with ease on mobile, wherever you are.</p>

                <a
                  href={links.pipproApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get PipPro on Google Play"
                  className="mt-5 inline-flex rounded-xl transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgb(253_206_42/0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                >
                  <Image src="/images/platform/mt5-broker/google-play.png" alt="" width={162} height={48} className="h-12 w-auto" />
                </a>
              </article>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <article className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-gold-400/40 hover:bg-white/[0.05] sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white ring-4 ring-white/10 transition group-hover:ring-gold-400/30">
                    <Image src="/images/markets/forex/mt5.png" alt="MetaTrader 5 logo" width={36} height={34} className="h-8 w-auto" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">MetaTrader 5</h3>
                    <p className="text-xs text-white/55">Desktop &amp; mobile</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-white/70 uppercase">Advanced</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Experience the world&apos;s most advanced multi-asset platform, with Pipze pricing and execution.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {mt5Downloads.map((a) => (
                  <a
                    key={a.label}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`MetaTrader 5 for ${a.label}`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                  >
                    {osIcons[a.label]}
                    {a.label}
                  </a>
                ))}
              </div>
            </article>
          </Reveal>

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
