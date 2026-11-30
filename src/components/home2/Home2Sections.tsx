import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { StepsShowcase } from "@/components/home2/Home2Interactive";
import { links, liquidityProviders } from "@/content/site";


const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

function PillLink({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: "dark" | "gold" }) {
  const className = `group inline-flex min-h-12 items-center gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
    tone === "gold" ? "bg-gold-400 text-brand-950 hover:bg-gold-300" : "bg-brand-950 text-white hover:bg-brand-700"
  }`;
  const content = (
    <>
      {children}
      <span className={`grid size-9 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 ${tone === "gold" ? "bg-brand-950 text-gold-400" : "bg-gold-400 text-brand-950"}`}>
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="size-4">
          <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

export function Home2Marquee() {
  const logos = [...liquidityProviders, ...liquidityProviders];
  return (
    <section aria-label="Liquidity providers" className="overflow-hidden border-y border-line bg-surface-muted py-6">
      <div className="h2-marquee flex w-max items-center gap-16">
        {logos.map((src, i) => (
          <Image
            key={`${src}-${i}`}
            src={src}
            alt={i < liquidityProviders.length ? "Liquidity provider" : ""}
            aria-hidden={i >= liquidityProviders.length}
            width={140}
            height={40}
            className="h-8 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
          />
        ))}
      </div>
    </section>
  );
}

const glanceMarkets = ["Forex", "Indices", "Metals", "Energies", "Futures", "Crypto"];
const glanceDevices = ["Desktop", "Web", "Mobile"];

// Facts-at-a-glance strip. The "Why choose" points live in their own section further down, so they are not repeated here.
export function Home2Bento() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
        <Reveal variant="left">
          <h2 className="font-display text-4xl leading-tight font-bold text-ink sm:text-5xl">
            A trading platform that <em className="font-serif font-medium text-brand-700 italic">handles</em> it all.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">One secure STP account on MetaTrader 5 — every market, every device.</p>
          <div className="mt-9">
            <PillLink href="/forex-trading/instruments">See all instruments</PillLink>
          </div>
        </Reveal>

        <Reveal variant="right">
          <dl className="divide-y divide-line border-y border-line">
            <div className="grid gap-4 py-7 sm:grid-cols-[11.5rem_1fr] sm:items-center">
              <dt className="font-display text-5xl leading-none font-bold text-brand-700 sm:text-6xl">6</dt>
              <dd>
                <p className="font-display text-lg font-bold text-ink">Markets in one account</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {glanceMarkets.map((market) => (
                    <li key={market} className="rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink">
                      {market}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="grid gap-4 py-7 sm:grid-cols-[11.5rem_1fr] sm:items-center">
              <dt className="font-display text-5xl leading-none font-bold text-brand-700 sm:text-6xl">1:500</dt>
              <dd>
                <p className="font-display text-lg font-bold text-ink">Leverage, up to</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">Size positions to fit your strategy and risk appetite.</p>
              </dd>
            </div>
            <div className="grid gap-4 py-7 sm:grid-cols-[11.5rem_1fr] sm:items-center">
              <dt className="font-display text-5xl leading-none font-bold text-brand-700 sm:text-6xl">MT5</dt>
              <dd>
                <p className="font-display text-lg font-bold text-ink">On every device</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {glanceDevices.map((device) => (
                    <li key={device} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink">
                      {device}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Candlestick photo (Freepik free licence, "Image by freepik") behind the step cards.
 * The source is bright candles on black, so it is inverted, desaturated and multiplied onto the
 * section grey, then re-tinted brand purple; the wrapper carries the same grey so the blends stay inside it.
 */
function StepsBackdrop() {
  return (
    <div
      aria-hidden
      className="absolute inset-x-0 bottom-0 -z-10 h-[300px] overflow-hidden bg-[#e7e7e9] [mask-image:linear-gradient(to_bottom,transparent,black_45%)] sm:h-[400px] lg:h-[520px]"
    >
      <Image
        src="/images/home2/steps-candles.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_60%] mix-blend-multiply [filter:invert(1)_grayscale(1)_contrast(1.35)]"
      />
      <div className="absolute inset-0 bg-brand-600 mix-blend-color" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#e7e7e9]/70 to-transparent" />
    </div>
  );
}

export function Home2Steps() {
  return (
    <section className="relative isolate overflow-hidden bg-[#e7e7e9] pt-20 pb-40 sm:pb-56 lg:pt-28 lg:pb-64">
      <div className={container}>
        <h2 className="max-w-3xl font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
          Four simple steps to your first trade. Smarter tools for <em className="font-serif font-medium text-brand-700 italic">faster</em> growth.
        </h2>
        <div className="relative z-10 mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[220px_1fr]">
          <div className="flex items-center justify-between lg:flex-col lg:items-start lg:justify-start">
            <svg aria-hidden viewBox="0 0 120 200" className="hidden w-28 text-ink lg:block">
              <path d="M12 10 C 70 0, 80 20, 20 60 S 90 90, 30 120 S 80 160, 110 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" pathLength={1} className="h2-draw" />
            </svg>
            <svg aria-hidden viewBox="0 0 24 24" className="hidden size-8 text-ink lg:mt-12 lg:block">
              <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="currentColor" className="h2-spin origin-center [transform-box:fill-box]" />
            </svg>
            <div className="lg:mt-12">
              <PillLink href={links.register}>Start now</PillLink>
            </div>
          </div>
          <StepsShowcase />
        </div>
      </div>
      <StepsBackdrop />
    </section>
  );
}
