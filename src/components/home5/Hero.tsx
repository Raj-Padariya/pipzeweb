import { links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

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
    <section className="theme-dark relative isolate flex min-h-svh items-center overflow-clip bg-black pt-32 pb-16 text-ink">
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/hero-earth-poster.webp"
          className="absolute inset-x-0 top-40 bottom-0 -z-10 h-[calc(100%-10rem)] w-full object-contain object-right motion-reduce:hidden"
        >
          <source src="/videos/hero-earth.mp4" type="video/mp4" />
        </video>
        <div aria-hidden className="absolute inset-x-0 top-40 bottom-0 -z-20 hidden bg-[url(/videos/hero-earth-poster.webp)] bg-contain bg-right bg-no-repeat motion-reduce:block" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(0_0_0/0.55),transparent_55%)]" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-center lg:text-left">
        <h1 className="mx-auto max-w-3xl text-[2.4rem] leading-[1.06] font-bold text-white sm:text-5xl lg:mx-0 xl:text-[3.6rem]">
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
      </div>
    </section>
  );
}
