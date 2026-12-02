import Image from "next/image";
import { links, whyChoose } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

import { HeroChartMesh } from "./HeroChartMesh";


const stats = [
  { label: "Currency pairs", value: "120+" },
  { label: "Spreads from", value: "0.0 pips" },
  { label: "Leverage up to", value: "1:500" },
  { label: "Deposit from", value: "$50" },
];

const tickerItems = whyChoose.map((item) => item.title);

const HEADLINE = [
  { word: "Experience" },
  { word: "Stress" },
  { word: "Free" },
  { word: "and" },
  { word: "Profitable", gold: true },
  { word: "Forex" },
  { word: "Trading" },
  { word: "with" },
  { word: "Pipze." },
];

const STILL = "motion-reduce:[animation:none]";
const RISE = `[animation:promo-text-in_.7s_cubic-bezier(.2,.8,.2,1)_both] ${STILL}`;

export function Hero() {
  return (
    <section className="theme-dark relative isolate overflow-clip bg-[#2a0f50] pt-40 text-ink md:pt-48">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_50%_0%,rgb(133_71_194/0.6),transparent_60%),radial-gradient(40rem_34rem_at_0%_55%,rgb(110_51_176/0.45),transparent_65%),radial-gradient(40rem_34rem_at_100%_55%,rgb(110_51_176/0.45),transparent_65%),radial-gradient(40rem_30rem_at_50%_90%,rgb(253_206_42/0.12),transparent_60%)]" />

      <HeroChartMesh />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div className="text-center lg:text-left">
        <p className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white ${RISE}`}>
          <span className="relative flex size-2">
            <span className={`absolute inset-0 rounded-full bg-gold-400 animate-ping-slow ${STILL}`} />
            <span className="relative size-2 rounded-full bg-gold-400" />
          </span>
          STP Forex Trading
        </p>

        <h1 className="mx-auto mt-6 max-w-3xl text-[2.4rem] leading-[1.06] font-bold text-white sm:text-5xl lg:mx-0 xl:text-[3.6rem]">
          {HEADLINE.map(({ word, gold }, i) => (
            <span key={word}>
              <span className={`inline-block ${RISE} ${gold ? "hero-mark" : ""}`} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>

        <p className={`mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70 lg:mx-0 ${RISE}`} style={{ animationDelay: "0.75s" }}>
          Unlock a new era of currency exchange trading with our latest feature Pipze! Harness the power of expert Forex strategies and effortlessly mirror the success of seasoned traders.
        </p>

        <div className={`mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start ${RISE}`} style={{ animationDelay: "0.85s" }}>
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
        </div>
        </div>

        <div className={`relative ${RISE}`} style={{ animationDelay: "0.4s" }}>
          <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-[28rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(133_71_194/0.55),rgb(253_206_42/0.12)_45%,transparent_70%)] blur-2xl sm:size-[40rem]" />
          <Image
            src="/images/home/hero/pipze-devices.webp"
            alt="Pipze web trader on a laptop and the PipPro app on a phone"
            width={2407}
            height={1430}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`relative h-auto w-full drop-shadow-[0_40px_40px_rgb(10_2_25/0.7)] [animation:float_7s_ease-in-out_infinite] ${STILL}`}
          />
        </div>
        </div>

        <dl className="relative z-10 mx-auto mt-12 grid grid-cols-2 overflow-hidden rounded-3xl bg-gradient-to-r from-gold-400 via-[#ffd95a] to-gold-400 text-center text-brand-950 shadow-[0_30px_60px_-25px_rgb(253_206_42/0.55)] lg:grid-cols-4">
          <span aria-hidden className={`absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-reel-glint ${STILL}`} />
          {stats.map((stat, i) => (
            <div key={stat.label} className={`relative flex flex-col-reverse gap-1 border-brand-950/15 px-5 py-7 sm:px-8 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "max-lg:border-t lg:border-l" : ""}`}>
              <dt className="text-sm font-semibold text-brand-950/70">{stat.label}</dt>
              <dd className="font-display text-[1.75rem] font-bold whitespace-nowrap sm:text-[2.6rem]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative mt-14 overflow-hidden border-t border-white/10 bg-white/[0.04] py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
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
