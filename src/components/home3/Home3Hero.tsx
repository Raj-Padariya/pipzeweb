import type { CSSProperties } from "react";
import { links, socials } from "@/content/site";
import { ArrowIcon, Icon, container } from "@/components/home3/Home3Ui";

type Glyph = { text: string; boxed?: boolean; className: string; r: number; dx: number; dy: number; delay: number };

// Generic market notation drifting at the edges of the room — no prices, just symbols traders read.
const glyphs: Glyph[] = [
  { text: "1:500", boxed: true, className: "top-[30%] left-[7%] text-2xl", r: -6, dx: 10, dy: -16, delay: 0 },
  { text: "EUR/USD", className: "top-[44%] left-[13%] text-xl", r: 4, dx: -8, dy: -12, delay: 1.2 },
  { text: "0.0", boxed: true, className: "top-[62%] left-[9%] text-3xl", r: 3, dx: 8, dy: -10, delay: 2.1 },
  { text: "+0.8 pips", className: "top-[74%] left-[20%] text-lg", r: -3, dx: 12, dy: -8, delay: 0.6 },
  { text: "XAU", boxed: true, className: "top-[28%] right-[9%] text-3xl", r: 5, dx: -10, dy: -14, delay: 1.6 },
  { text: "√σ²", className: "top-[46%] right-[16%] text-2xl", r: -8, dx: 6, dy: -12, delay: 0.3 },
  { text: "50%", boxed: true, className: "top-[64%] right-[7%] text-3xl", r: -4, dx: -6, dy: -16, delay: 2.6 },
  { text: "24/7", className: "top-[78%] right-[22%] text-xl", r: 6, dx: 10, dy: -10, delay: 1 },
];

const sparks = Array.from({ length: 14 }, (_, i) => ({
  left: 38 + ((i * 37) % 26),
  top: 18 + ((i * 53) % 60),
  delay: (i * 0.41) % 3.6,
}));

const tags = [
  { label: "MetaTrader 5", icon: <path d="M4 19V5m0 14h16M8 15l3-4 3 2 4-6" /> },
  { label: "STP execution", icon: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" /> },
  { label: "Spreads from 0.0 pips", icon: <path d="M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5" /> },
  { label: "Leverage up to 1:500", icon: <path d="M12 4v16M5 9l7-5 7 5M7 20h10" /> },
];

const socialShort: Record<(typeof socials)[number]["label"], string> = {
  Facebook: "f",
  Instagram: "ig",
  YouTube: "yt",
  LinkedIn: "in",
  Pinterest: "p",
  X: "x",
};

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

export function Home3Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(70rem_40rem_at_50%_-10%,rgb(95_37_158/0.55),transparent_65%),radial-gradient(40rem_30rem_at_50%_110%,rgb(133_71_194/0.25),transparent_70%)]" />
      <div aria-hidden className="h3-room absolute inset-x-[-20%] bottom-0 -z-10 h-[46%]" />
      <div aria-hidden className="absolute inset-x-[-20%] top-0 -z-10 h-[30%] -scale-y-100">
        <div className="h3-room size-full opacity-60" />
      </div>
      <div aria-hidden className="h3-beam absolute top-0 left-1/2 -z-10 h-[85%] w-[64rem] -translate-x-1/2" />

      {sparks.map((s) => (
        <span
          key={`${s.left}-${s.top}`}
          aria-hidden
          className="h3-twinkle absolute size-1 rounded-full bg-white"
          style={{ left: `${s.left}%`, top: `${s.top}%`, ...delay(s.delay) }}
        />
      ))}

      {glyphs.map((g) => (
        <span
          key={g.text}
          aria-hidden
          className={`h3-float absolute hidden font-display font-light text-white/25 md:block ${g.className} ${g.boxed ? "rounded-md border-2 border-white/20 px-2 py-0.5" : ""}`}
          style={{ "--r": `${g.r}deg`, "--dx": `${g.dx}px`, "--dy": `${g.dy}px`, animationDelay: `${g.delay}s` } as CSSProperties}
        >
          {g.text}
        </span>
      ))}

      <div className={`${container} relative flex flex-1 flex-col items-center justify-center pt-44 pb-28 text-center sm:pt-48 lg:pt-52`}>
        <p className="h3-rise flex items-center gap-2 text-sm text-white/75" style={delay(0.05)}>
          Trade the World, with
          <span className="inline-flex items-center gap-1.5 rounded-md border border-gold-400/40 bg-gold-400/10 px-2 py-0.5 text-gold-400">
            <span aria-hidden className="size-1.5 rounded-full bg-gold-400" />
            Pipze
          </span>
        </p>

        <h1 className="mt-6 font-display text-[2.5rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-[5.4rem]">
          <span className="h3-rise h3-glow-text block" style={delay(0.15)}>
            Trade The World
          </span>
          <span className="h3-rise block" style={delay(0.3)}>
            With <span className="h3-grad">Modern Precision</span>
          </span>
        </h1>

        <ul className="h3-rise mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-white/70 sm:text-sm" style={delay(0.45)}>
          {tags.map((tag) => (
            <li key={tag.label} className="flex items-center gap-2">
              <span className="text-gold-400">
                <Icon className="size-4">{tag.icon}</Icon>
              </span>
              {tag.label}
            </li>
          ))}
        </ul>

        <div className="h3-rise mt-10 flex flex-wrap justify-center gap-3" style={delay(0.6)}>
          <a
            href={links.register}
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-6 text-sm font-semibold text-ink transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            Open Live Account
            <span className="grid size-9 place-items-center rounded-full bg-gold-400 text-brand-950 transition-transform group-hover:translate-x-0.5">
              <ArrowIcon />
            </span>
          </a>
          <a
            href={links.demo}
            className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-sm font-medium text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            Try a free demo
          </a>
        </div>
      </div>

      <div className={`${container} relative flex items-center justify-between pb-8 text-xs text-white/60`}>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">Follow us</span>
          <ul className="flex gap-1.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/5 text-[11px] font-semibold text-white/80 uppercase transition hover:border-gold-400 hover:text-gold-400 focus-visible:outline-2 focus-visible:outline-gold-400"
                >
                  {socialShort[s.label]}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a href="#h3-stats" className="flex items-center gap-1.5 transition hover:text-white">
          Scroll <span className="text-white/40">to explore</span>
          <Icon className="size-4 animate-bounce">
            <path d="M12 5v14m-5-5 5 5 5-5" />
          </Icon>
        </a>
      </div>
    </section>
  );
}
