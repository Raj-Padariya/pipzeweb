import Image from "next/image";
import Link from "next/link";
import { links, liquidityProviders } from "@/content/site";
import { ArrowUpRight, Mark, Notch, TogglePill, container } from "./Home4Ui";

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0z" />
    </svg>
  );
}

function HeroChip({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-semibold text-ink sm:text-xs">
      <span className="size-1.5 rounded-full bg-brand-700" />
      {children}
    </span>
  );
}

export function Home4Hero() {
  return (
    <section className="relative overflow-hidden bg-white text-ink">
      <div className={`${container} grid gap-10 pt-40 pb-16 sm:pt-48 lg:grid-cols-[1fr_1.02fr] lg:gap-12 lg:pt-52 lg:pb-20`}>
        <div className="flex flex-col">
          <h1 className="font-display text-[2.5rem] leading-[1.2] font-medium tracking-tight sm:text-6xl sm:leading-[1.18] lg:text-[3.6rem] xl:text-[4.1rem]">
            Trade global markets with <Mark>true STP</Mark> <Mark delay={0.65}>execution</Mark>
            <TogglePill />
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            Access 120+ instruments on MetaTrader 5 across forex, metals, indices, energies and crypto, with spreads from 0.0 pips and leverage up to 1:500.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={links.register}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-700 px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgb(95_37_158/0.7)] transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              Open live account
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              href={links.demo}
              className="inline-flex min-h-12 items-center rounded-full border border-ink/15 px-6 text-sm font-semibold text-ink transition hover:border-ink/40 hover:bg-[#f6f2fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              Try free demo
            </Link>
          </div>

          <div className="mt-10 lg:mt-auto lg:pt-10">
            <div className="relative max-w-lg rounded-[28px] bg-[#f1ecf7] p-6 sm:p-7">
              <Notch corner="tr">
                <Link
                  href="/forex-academy"
                  aria-label="Open the Pipze Forex Academy"
                  className="flex size-11 items-center justify-center rounded-full bg-ink text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </Notch>
              <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">Free guide</p>
              <h2 className="mt-2 pr-16 text-lg leading-snug font-semibold">Guide: The Pipze Forex Academy</h2>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">Courses, ebooks and a trading glossary: everything you need before your first trade.</p>
              <Link href="/forex-academy" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-700">
                Start learning <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="relative h-[22rem] overflow-hidden rounded-[28px] bg-brand-900 sm:h-[26rem] lg:h-[27rem]">
            <Image
              src="/images/home4/hero-trader.jpg"
              alt="Trader checking the markets on a laptop"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[50%_28%]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950/45 via-transparent to-transparent" />
            <Notch corner="tl">
              <div className="flex gap-1.5">
                <HeroChip>MetaTrader 5</HeroChip>
                <HeroChip>STP execution</HeroChip>
              </div>
            </Notch>
            <Notch corner="br">
              <Link
                href={links.demo}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-700 px-4 text-xs font-semibold text-white transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
              >
                Start a demo
                <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden>
                  <path d="M7 4.5v15l13-7.5z" />
                </svg>
              </Link>
            </Notch>
            <div className="h4-float absolute bottom-6 left-5 hidden items-center gap-3 rounded-2xl bg-white/90 p-3 pr-4 shadow-[0_18px_40px_-16px_rgb(20_8_34/0.55)] backdrop-blur sm:flex">
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span>
                <span className="block text-xs font-semibold text-ink">Order filled</span>
                <span className="block text-[11px] text-muted">EURUSD · Buy 0.01 lot · Market</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[28px] bg-[#ece1fa] p-5 sm:p-6">
              <p className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
                <span className="text-brand-700">+</span>120
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink/70 sm:text-sm">Instruments to trade on MetaTrader 5</p>
            </div>
            <div className="relative overflow-hidden rounded-[28px] bg-brand-950 p-5 text-white sm:p-6">
              <svg aria-hidden viewBox="0 0 200 200" className="h4-spin absolute -right-16 -bottom-16 size-48 text-white/10" fill="none" stroke="currentColor">
                <circle cx="100" cy="100" r="96" strokeDasharray="3 7" />
                <circle cx="100" cy="100" r="70" />
                <circle cx="100" cy="100" r="44" strokeDasharray="2 6" />
              </svg>
              <div className="flex gap-1.5 text-gold-400">
                <Sparkle className="size-4" />
                <Sparkle className="size-4" />
                <Sparkle className="size-4" />
              </div>
              <p className="relative mt-4 text-lg leading-tight font-medium sm:text-2xl">Spreads from 0.0 pips</p>
              <p className="relative mt-1 text-xs text-white/65 sm:text-sm">on ECN accounts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home4Liquidity() {
  const logos = [...liquidityProviders, ...liquidityProviders];

  return (
    <section aria-label="Liquidity providers" className="border-y border-line bg-[#f6f2fa] py-8">
      <div className={`${container} flex flex-col items-center gap-5 md:flex-row md:gap-10`}>
        <p className="shrink-0 text-center text-sm font-medium text-muted md:w-44 md:text-left">Priced by deep global liquidity</p>
        <div className="relative w-full min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="h4-marquee flex w-max items-center">
            {logos.map((src, index) => {
              const isCopy = index >= liquidityProviders.length;
              return (
                <Image
                  key={`${src}-${index}`}
                  src={src}
                  alt={isCopy ? "" : `Liquidity provider ${index + 1}`}
                  aria-hidden={isCopy || undefined}
                  width={160}
                  height={48}
                  className="mr-14 h-8 w-auto opacity-55 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
