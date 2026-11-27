import Image from "next/image";
import { links, whyChoose } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroBackground } from "./HeroBackground";
import { promos, type Promo } from "./promos";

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

// Where each promo card floats around the trader from xl up (narrower screens get a swipe row); cards on both sides turn toward the centre.
const CARD_SLOTS: Record<string, { slot: string; side: "left" | "right"; bob: string }> = {
  bonus: { slot: "xl:top-[10%] xl:left-0", side: "left", bob: "0s" },
  app: { slot: "xl:top-[52%] xl:left-0", side: "left", bob: "1.4s" },
  "trade-win": { slot: "xl:top-[4%] xl:right-0", side: "right", bob: "0.7s" },
  scratch: { slot: "xl:top-[46%] xl:right-[4%]", side: "right", bob: "2.1s" },
};

function PromoThumb({ promo }: { promo: Promo }) {
  if (!promo.image) {
    return (
      <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_25%,#fff6c9,#fdce2a_45%,#c99700)] font-display text-lg font-bold text-brand-950 shadow-[0_8px_20px_-6px_rgb(253_206_42/0.7)]">
        {promo.figure}
      </span>
    );
  }
  const isIcon = promo.image.endsWith(".svg");
  return (
    <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-brand-600 ring-1 ring-white/20">
      <Image src={promo.image} alt="" fill sizes="56px" className={isIcon ? "object-contain p-2" : "object-cover"} />
    </span>
  );
}

function PromoCard({ promo, index }: { promo: Promo; index: number }) {
  const place = CARD_SLOTS[promo.id] ?? { slot: "", side: "left" as const, bob: "0s" };
  const left = place.side === "left";
  return (
    <div className={`w-[17rem] shrink-0 snap-start xl:absolute xl:z-10 ${place.slot} ${left ? "xl:[transform:rotateY(10deg)]" : "xl:[transform:rotateY(-10deg)]"}`}>
      <div className={`[animation:promo-pop_.8s_cubic-bezier(.2,.9,.25,1.2)_both] ${STILL}`} style={{ animationDelay: `${0.9 + index * 0.15}s` }}>
        <a
          href={promo.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group relative flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-3 pr-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl transition hover:border-gold-400/70 hover:bg-white/[0.12] hover:shadow-[0_0_40px_-8px_rgb(253_206_42/0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 xl:animate-bob ${STILL}`}
          style={{ animationDelay: place.bob }}
        >
          <PromoThumb promo={promo} />
          <span className="min-w-0">
            <span className="block text-[10px] font-bold tracking-[0.18em] text-gold-400 uppercase">{promo.tag}</span>
            <span className="mt-0.5 block truncate text-sm font-bold text-white">{promo.title}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-white/65 transition group-hover:text-gold-300">
              {promo.cta}
              <svg aria-hidden viewBox="0 0 16 16" className="size-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
          {/* Connector toward the trader, ending in a pulsing dot. */}
          <span aria-hidden className={`absolute top-1/2 hidden h-px w-12 xl:block ${left ? "-right-12 bg-gradient-to-r" : "-left-12 bg-gradient-to-l"} from-gold-400/70 to-transparent`}>
            <span className={`absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-gold-400 shadow-[0_0_10px_2px_rgb(253_206_42/0.7)] animate-dot-pulse ${STILL} ${left ? "-right-1" : "-left-1"}`} />
          </span>
        </a>
      </div>
    </div>
  );
}

function OrbitRing({ className, duration, reverse = false }: { className: string; duration: string; reverse?: boolean }) {
  return (
    <div className={`absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-gold-400/25 ${className}`}>
      <div className={`absolute inset-0 animate-hero-orbit ${STILL}`} style={{ animationDuration: duration, animationDirection: reverse ? "reverse" : "normal" }}>
        <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-gold-300 shadow-[0_0_16px_4px_rgb(253_206_42/0.7)]" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="theme-dark relative isolate overflow-clip bg-brand-950 pt-40 text-ink md:pt-48">
      <Image src="/images/hero-bg.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-20 mix-blend-luminosity" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_50%_0%,rgb(95_37_158/0.55),transparent_60%),radial-gradient(40rem_30rem_at_50%_90%,rgb(253_206_42/0.12),transparent_60%)]" />
      <HeroBackground />

      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white ${RISE}`}>
          <span className="relative flex size-2">
            <span className={`absolute inset-0 rounded-full bg-gold-400 animate-ping-slow ${STILL}`} />
            <span className="relative size-2 rounded-full bg-gold-400" />
          </span>
          STP Forex Trading
        </p>

        <h1 className="mx-auto mt-6 max-w-5xl text-[2.6rem] leading-[1.04] font-bold text-white sm:text-6xl lg:text-[4.6rem]">
          {HEADLINE.map(({ word, gold }, i) => (
            <span key={word}>
              <span className={`inline-block ${RISE} ${gold ? "hero-mark" : ""}`} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>

        <p className={`mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 ${RISE}`} style={{ animationDelay: "0.75s" }}>
          Unlock a new era of currency exchange trading with our latest feature Pipze! Harness the power of expert Forex strategies and effortlessly mirror the success of seasoned traders.
        </p>

        <div className={`mt-9 flex flex-wrap items-center justify-center gap-3 ${RISE}`} style={{ animationDelay: "0.85s" }}>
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

        {/* Stage: the trader rises out of a glowing horizon, orbits circle behind him, promo cards float on both sides. */}
        <div className="relative mt-12 text-left xl:h-[34rem] xl:[perspective:1200px]">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[22rem] sm:h-[28rem] xl:h-full">
            <div className="absolute top-1/2 left-1/2 size-[26rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(133_71_194/0.55),rgb(253_206_42/0.12)_45%,transparent_70%)] blur-2xl sm:size-[34rem]" />
            <div className="absolute top-[48%] left-1/2 size-[24rem] -translate-1/2 [transform:rotateX(74deg)] sm:size-[34rem]">
              <OrbitRing className="size-full" duration="14s" />
            </div>
            <div className="absolute top-[44%] left-1/2 size-[20rem] -translate-1/2 [transform:rotateZ(-22deg)_rotateX(70deg)] sm:size-[28rem]">
              <OrbitRing className="size-full border-white/15" duration="10s" reverse />
            </div>
            {/* Wider than the viewport so the horizon arc runs edge to edge instead of showing its ends; the section's overflow-clip trims it. */}
            <div className="absolute top-[70%] left-1/2 h-full w-[120vw] -translate-x-1/2 rounded-[50%] border-t border-gold-400/60 bg-[radial-gradient(ellipse_at_50%_0%,rgb(133_71_194/0.6),transparent_55%)] shadow-[0_-30px_120px_-30px_rgb(253_206_42/0.5)]" />
          </div>

          <div className={`relative mx-auto h-[22rem] w-full max-w-[38rem] sm:h-[28rem] xl:absolute xl:inset-x-0 xl:bottom-0 xl:h-full [animation:hero-trader-in_1.1s_cubic-bezier(.2,.8,.2,1)_.4s_both] ${STILL}`}>
            <Image
              src="/images/hero-trader.webp"
              alt="Pipze trader holding the PipPro app"
              fill
              priority
              sizes="(min-width: 1024px) 608px, 90vw"
              className="object-contain object-bottom [mask-image:linear-gradient(#000_78%,transparent)]"
            />
          </div>

          <div className="-mx-4 mt-6 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:justify-center xl:contents">
            {promos.map((promo, i) => (
              <PromoCard key={promo.id} promo={promo} index={i} />
            ))}
          </div>
        </div>

        <dl className="relative z-10 mx-auto mt-6 grid max-w-5xl grid-cols-2 overflow-hidden rounded-3xl border border-white/12 bg-brand-950/70 text-left shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl lg:grid-cols-4 xl:-mt-16">
          <span aria-hidden className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
          <span aria-hidden className={`absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent animate-reel-glint ${STILL}`} />
          {stats.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col-reverse gap-1 border-white/10 px-5 py-6 sm:px-8 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "max-lg:border-t lg:border-l" : ""}`}>
              <dt className="text-sm text-white/60">{stat.label}</dt>
              <dd className="font-display text-[1.75rem] font-bold whitespace-nowrap text-white sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative mt-14 overflow-hidden border-t border-white/10 bg-black/20 py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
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
