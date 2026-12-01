import Image from "next/image";
import type { ReactNode } from "react";
import { links } from "@/content/site";

import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";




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

const arrowUpRight = (
  <svg aria-hidden viewBox="0 0 24 24" className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const platformPages = [
  { label: "MT5 Forex Broker", href: "/mt5-forex-broker" },
  { label: "Copy Trading", href: "/forex-trading-platforms/copy-trading" },
  { label: "Pipze App", href: "/forex-trading-platforms/app" },
  { label: "Pipze Web Trade", href: "/forex-trading-platforms/web-trade-vp" },
  { label: "MT5 Web", href: "/forex-trading-platforms/web-trading" },
  { label: "MT5 Android", href: "/forex-trading-platforms/android" },
  { label: "MT5 iOS", href: "/forex-trading-platforms/ios" },
  { label: "MT5 Windows", href: "/forex-trading-platforms/windows" },
  { label: "MT5 Mac", href: "/forex-trading-platforms/mac" },
  { label: "Demo Account", href: "/forex-trading-platforms/demo-account" },
];

type CardTone = "dark" | "light";

type PlatformCardProps = {
  id: string;
  tone?: CardTone;
  image: string;
  imageAlt: string;
  className: string;
  imageBox: string;
  imageFit?: string;
  ribbonClass?: string;
  children: ReactNode;
};

// Soft 3D-looking ribbons behind the art, the way XM's promo tiles have a sculpted backdrop instead of a flat fill.
export function Ribbons({ id, tone, className }: { id: string; tone: CardTone; className: string }) {
  const [from, to] = tone === "dark" ? ["rgb(176 136 238 / 0.5)", "rgb(95 37 158 / 0)"] : ["rgb(255 255 255 / 0.95)", "rgb(212 179 245 / 0)"];
  const [edgeFrom, edgeTo] = tone === "dark" ? ["rgb(212 179 245 / 0.35)", "rgb(212 179 245 / 0)"] : ["rgb(176 136 238 / 0.35)", "rgb(176 136 238 / 0)"];
  return (
    <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute -z-10 [mask-image:linear-gradient(to_right,transparent,black_45%)] ${className}`}>
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={to} />
          <stop offset="0.55" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={edgeFrom} />
          <stop offset="1" stopColor={edgeTo} />
        </linearGradient>
      </defs>
      <g className="blur-[5px]">
        <path d="M-40 330 C 60 170, 150 330, 250 170 S 400 20, 460 -40" fill="none" stroke={`url(#${id}-fill)`} strokeWidth="90" strokeLinecap="round" />
        <path d="M60 360 C 150 230, 260 330, 330 200 S 430 110, 470 90" fill="none" stroke={`url(#${id}-fill)`} strokeWidth="46" strokeLinecap="round" opacity="0.7" />
      </g>
      <path d="M-40 300 C 60 140, 150 300, 250 140 S 400 -10, 460 -70" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="2" />
    </svg>
  );
}

// Promo tile: bold copy on the left, a large cut-out that bleeds off the card edge on the right over sculpted ribbons (on phones the art drops below the copy).
function PlatformCard({ id, tone = "dark", image, imageAlt, className, imageBox, imageFit = "object-center", ribbonClass = "inset-0 h-full w-full", children }: PlatformCardProps) {
  const toneClass = tone === "dark" ? "text-white shadow-[0_24px_60px_-28px_rgb(61_23_102/0.55)]" : "text-brand-900 ring-1 ring-brand-300/40";
  return (
    <article className={`relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] sm:min-h-[19rem] ${toneClass} ${className}`}>
      <Ribbons id={id} tone={tone} className={ribbonClass} />
      <div className="relative z-10 flex flex-1 flex-col p-7 sm:max-w-[56%] sm:p-8">{children}</div>
      <div className={`relative mx-7 h-60 sm:absolute sm:m-0 sm:h-auto ${imageBox}`}>
        <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 90vw" className={`object-contain drop-shadow-[0_22px_32px_rgb(20_6_40/0.35)] ${imageFit}`} />
      </div>
    </article>
  );
}

const cardTitle = "font-display text-[2rem] leading-tight font-bold tracking-tight";
const cardText = "mt-3 text-[0.95rem] leading-relaxed font-medium text-white/85";
const buttonBase = "group/link inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold whitespace-nowrap transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2";
const cardLink = `${buttonBase} bg-gold-400 text-brand-950 shadow-[0_12px_24px_-12px_rgb(253_206_42/0.7)] hover:bg-gold-300 focus-visible:outline-gold-400`;
const lightLink = `${buttonBase} bg-brand-700 text-white shadow-[0_12px_24px_-12px_rgb(95_37_158/0.6)] hover:bg-brand-600 focus-visible:outline-brand-500`;
const lightOutlineLink = `${buttonBase} border border-brand-700/40 text-brand-700 hover:border-brand-700 hover:bg-brand-700/5 focus-visible:outline-brand-500`;
const darkOutlineLink = `${buttonBase} border border-white/40 text-white hover:border-gold-400 hover:text-gold-400 focus-visible:outline-gold-400`;

export function Platforms() {
  return (
    <Section tone="muted">
      <SectionHeading
        align="center"
        label="Trading Platforms"
        eyebrow="Best Forex Broker, Trusted Globally"
        title={
          <>
            Industry-Leading <span>Forex Trading Platforms</span>.
          </>
        }
        text="For a truly world-class trading experience"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="h-full">
          <PlatformCard
            id="pf-pippro"
            image="/images/home/platforms/pippro-man.png"
            imageAlt="Smiling trader pointing at his phone"
            imageBox="sm:top-5 sm:right-6 sm:-bottom-24 sm:w-[44%]"
            imageFit="object-top"
            className="bg-[linear-gradient(120deg,#2a0f50_0%,#3d1766_45%,#5f259e_100%)]"
          >
            <h3 className={cardTitle}>PipPro App</h3>
            <p className={cardText}>Get full access to Pipze trading on mobile. PipPro is live on Google Play, so you can trade CFDs wherever you are.</p>
            <a
              href={links.pipproApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get PipPro on Google Play"
              className="mt-5 inline-flex w-fit rounded-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              <Image src="/images/platform/mt5-broker/google-play.png" alt="" width={162} height={48} className="h-10 w-auto" />
            </a>
            <div className="mt-auto pt-7">
              <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className={cardLink}>
                Get the App {arrowUpRight}
              </a>
            </div>
          </PlatformCard>
        </Reveal>

        <Reveal delay={100} className="h-full">
          <PlatformCard
            id="pf-mt5"
            image="/images/home/platforms/mt5-laptop.png"
            imageAlt="3D laptop showing a candlestick chart"
            imageBox="sm:top-12 sm:-right-16 sm:-bottom-8 sm:w-[62%]"
            imageFit="object-left"
            className="bg-[linear-gradient(135deg,#5f259e_0%,#4a1d80_50%,#2a0f50_100%)]"
          >
            <h3 className={cardTitle}>MetaTrader 5</h3>
            <p className={cardText}>The world&apos;s most advanced multi-asset platform, with Pipze pricing and execution.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={links.mt5Ios}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get MetaTrader 5 on the App Store"
                className="inline-flex rounded-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                <Image src="/images/app-store.png" alt="" width={162} height={48} className="h-10 w-auto" />
              </a>
              <a
                href={links.mt5Android}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get MetaTrader 5 on Google Play"
                className="inline-flex rounded-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                <Image src="/images/platform/mt5-broker/google-play.png" alt="" width={162} height={48} className="h-10 w-auto" />
              </a>
            </div>
            <div className="mt-auto grid w-fit grid-cols-2 gap-x-5 gap-y-1 pt-6">
              {mt5Downloads.map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`MetaTrader 5 for ${a.label}`}
                  className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-white transition hover:text-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                >
                  {osIcons[a.label]}
                  {a.label}
                </a>
              ))}
            </div>
          </PlatformCard>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.75fr]">
        <Reveal className="h-full">
          <PlatformCard
            id="pf-web"
            image="/images/home/platforms/webtrader-tablet.png"
            imageAlt="Tablet showing a trading dashboard"
            imageBox="sm:top-[48%] sm:-right-28 sm:-bottom-10 sm:w-[74%]"
            imageFit="object-left-top"
            className="bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)]"
          >
            <h3 className={cardTitle}>Web Trader</h3>
            <p className={cardText}>Trade from charts in any browser on Pipze Web Trade or MetaTrader 5 Web, with no downloads.</p>
            <div className="mt-auto flex flex-col gap-3 pt-7">
              <a href={links.webTrader} target="_blank" rel="noopener noreferrer" className={cardLink}>
                Pipze Web Trade {arrowUpRight}
              </a>
              <a href="/forex-trading-platforms/web-trading" className={darkOutlineLink}>
                MetaTrader 5 Web {arrowUpRight}
              </a>
            </div>
          </PlatformCard>
        </Reveal>

        <Reveal delay={100} className="h-full">
          <PlatformCard
            id="pf-explore"
            tone="light"
            image="/images/home/platforms/phone-hand-chart.png"
            imageAlt="Hand holding a phone showing a trading chart"
            imageBox="sm:top-8 sm:right-16 sm:-bottom-28 sm:w-[30%]"
            imageFit="object-top"
            className="bg-[linear-gradient(120deg,#ffffff_0%,#efe7fa_60%,#e4d6f6_100%)]"
          >
            <h3 className={`${cardTitle} text-brand-900`}>Explore all platforms</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed font-medium text-brand-900/75">
              Pipze gives traders access to <strong className="font-bold text-brand-900">1,000+ CFD products</strong>, including forex, indices, commodities, shares, ETFs, and even bonds.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {platformPages.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    className="inline-flex min-h-8 items-center rounded-full bg-white px-3 text-xs font-semibold text-brand-700 ring-1 ring-brand-300/60 transition hover:bg-brand-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
              <a href={links.register} className={lightLink}>
                Sign up Now {arrowUpRight}
              </a>
              <a href="/forex-trading-platforms/overview" className={lightOutlineLink}>
                Explore platforms {arrowUpRight}
              </a>
            </div>
          </PlatformCard>
        </Reveal>
      </div>

      {/* Countries from the original section, on a slow marquee. */}
      <Reveal className="mt-5">
        <div className="relative flex overflow-hidden rounded-[1.5rem] border border-brand-300/50 bg-white py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <p className="sr-only">Available in {countries.join(", ")}.</p>
          <div aria-hidden className="flex w-max shrink-0 animate-perk-marquee items-center motion-reduce:animate-none">
            {[...countries, ...countries].map((country, i) => (
              <span key={i} className="flex items-center gap-4 px-4 text-xs font-semibold tracking-[0.18em] whitespace-nowrap text-brand-700 uppercase">
                <span className="size-1.5 rotate-45 bg-gold-400" />
                {country}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
