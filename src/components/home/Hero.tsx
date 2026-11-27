import Image from "next/image";
import { links, whyChoose } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroPromoSlider } from "./HeroPromoSlider";
import { HeroMarketStrip } from "./HeroMarketStrip";

const stats = [
  { label: "Currency pairs", value: "120+" },
  { label: "Spreads from", value: "0.0 pips" },
  { label: "Leverage up to", value: "1:500" },
  { label: "Deposit from", value: "$50" },
];

const tickerItems = whyChoose.map((item) => item.title);

export function Hero() {
  return (
    <section className="theme-dark relative isolate overflow-clip bg-brand-950 pt-44 text-ink md:pt-52">
      <Image src="/images/hero-bg.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-20 mix-blend-luminosity" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_10%_0%,rgb(95_37_158/0.55),transparent_60%),radial-gradient(40rem_30rem_at_95%_85%,rgb(253_206_42/0.12),transparent_60%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(180deg,#000,transparent_85%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <div className="[animation:fadeIn_.8s_ease-out_both]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white">
            <span className="size-2 rounded-full bg-gold-400" />
            STP Forex Trading
          </p>

          <h1 className="mt-6 text-[2.6rem] leading-[1.04] font-bold text-white sm:text-6xl lg:text-[4.1rem]">
            Experience Stress Free and <span className="underline-swoosh text-gold-400">Profitable</span> Forex Trading with Pipze.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Unlock a new era of currency exchange trading with our latest feature Pipze! Harness the power of expert Forex strategies and effortlessly mirror the success of seasoned traders.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={links.register} size="lg" className="rounded-full focus-visible:outline-gold-400">
              Open Live Account
            </ButtonLink>
            <ButtonLink
              href={links.demo}
              size="lg"
              variant="outline-light"
              arrow={false}
              className="rounded-full border-white/25 text-white hover:border-white/50 hover:bg-white/10 focus-visible:outline-gold-400"
            >
              Try Free Demo
            </ButtonLink>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              <span aria-hidden className="grid size-7 place-items-center rounded-full bg-[#25d366]">
                <Image src="/images/whatsapp.svg" alt="" width={16} height={16} className="size-4" />
              </span>
              Chat With Us
            </a>
          </div>
        </div>

        <div className="[animation:fadeIn_1s_.25s_ease-out_both]">
          <HeroPromoSlider />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:mt-20 lg:px-8">
        <HeroMarketStrip />

        <dl className="mt-10 grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-1 py-7 sm:py-9 ${i % 2 === 1 ? "pl-6 max-lg:border-l max-lg:border-white/10" : ""} ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-white/10" : ""}`}
            >
              <dt className="text-sm text-white/60">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-white sm:text-[2.6rem]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative overflow-hidden border-t border-white/10 bg-black/20 py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex w-max animate-marquee items-center motion-reduce:animate-none">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <li key={item + i} aria-hidden={i >= tickerItems.length} className="flex items-center gap-6 pr-6 text-sm font-medium whitespace-nowrap text-white/80">
              {item}
              <span aria-hidden className="size-2 rotate-45 rounded-[2px] bg-gold-400" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
