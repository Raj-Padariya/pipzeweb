import Link from "next/link";
import type { CSSProperties } from "react";
import type { ReactNode } from "react";
import { accounts, links, whyChoose } from "@/content/site";
import { InView } from "@/components/home3/Home3Motion";
import { ArrowIcon, Chip, GuideFrame, Heading, Icon, container } from "@/components/home3/Home3Ui";

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

/* ---------- 8. Why choose Pipze: bento with animated icon art ---------- */

function ArtGlow() {
  return <div aria-hidden className="absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/35 blur-3xl" />;
}

function WaveArt() {
  return (
    <svg aria-hidden viewBox="0 0 320 140" className="relative h-full w-full">
      <path d="M10 100 C 70 100, 80 40, 140 60 S 220 120, 310 20" fill="none" stroke="#fdce2a" strokeOpacity="0.25" strokeWidth="8" style={{ filter: "blur(6px)" }} />
      <path d="M10 100 C 70 100, 80 40, 140 60 S 220 120, 310 20" fill="none" stroke="#fdce2a" strokeWidth="2" pathLength={1} className="h3-dash" />
      {[
        [90, 62],
        [190, 92],
        [282, 34],
      ].map(([cx, cy], i) => (
        <circle key={cx} cx={cx} cy={cy} r="5" fill="#fff6cf" className="h3-twinkle" style={{ "--d": `${i * 0.6}s`, filter: "drop-shadow(0 0 6px #fdce2a)" } as CSSProperties} />
      ))}
    </svg>
  );
}

function CoinArt() {
  return (
    <svg aria-hidden viewBox="0 0 160 140" className="h3-bob relative h-full">
      <defs>
        <radialGradient id="h3-coin" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8547c2" />
          <stop offset="1" stopColor="#22103a" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="128" rx="44" ry="6" fill="#fdce2a" opacity="0.25" style={{ filter: "blur(4px)" }} />
      <circle cx="80" cy="66" r="46" fill="url(#h3-coin)" stroke="#d4b3f5" strokeOpacity="0.5" />
      <circle cx="80" cy="66" r="36" fill="none" stroke="white" strokeOpacity="0.12" />
      <path d="M86 38 64 72h16l-6 26 24-36H82l4-24Z" fill="#fdce2a" style={{ filter: "drop-shadow(0 0 8px #fdce2a)" }} />
    </svg>
  );
}

function ClockArt() {
  return (
    <svg aria-hidden viewBox="0 0 200 140" className="relative h-full">
      <ellipse cx="100" cy="70" rx="92" ry="30" fill="none" stroke="white" strokeOpacity="0.15" strokeDasharray="2 8" className="h3-spin-rev" />
      <ellipse cx="100" cy="70" rx="70" ry="62" fill="none" stroke="#fdce2a" strokeOpacity="0.25" strokeDasharray="1 10" className="h3-spin" />
      <circle cx="100" cy="70" r="44" fill="#22103a" stroke="#d4b3f5" strokeOpacity="0.5" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="100" y1="30" x2="100" y2={i % 3 === 0 ? 37 : 34} stroke="white" strokeOpacity="0.5" transform={`rotate(${i * 30} 100 70)`} />
      ))}
      <line x1="100" y1="70" x2="122" y2="56" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <g className="h3-spin">
        <circle cx="100" cy="70" r="40" fill="none" />
        <line x1="100" y1="70" x2="100" y2="36" stroke="#fdce2a" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="100" cy="70" r="3.5" fill="#fdce2a" />
    </svg>
  );
}

const phoneBars = [18, 30, 22, 40, 28, 50, 36, 58, 44, 64];

function PhoneArt() {
  return (
    <svg aria-hidden viewBox="0 0 260 150" className="relative h-full">
      <g transform="translate(130 75) skewX(-30) scale(1 0.7) rotate(-8)">
        <rect x="-100" y="-62" width="200" height="124" rx="16" fill="#140822" stroke="#d4b3f5" strokeOpacity="0.45" />
        <rect x="-90" y="-52" width="180" height="104" rx="10" fill="#22103a" />
        {phoneBars.map((h, i) => (
          <rect key={i} x={-80 + i * 16} y={40 - h} width="8" height={h} rx="2" fill={i % 3 === 1 ? "#d4b3f5" : "#fdce2a"} fillOpacity="0.85" />
        ))}
        <polyline points={phoneBars.map((h, i) => `${-76 + i * 16},${34 - h}`).join(" ")} fill="none" stroke="white" strokeWidth="1.5" pathLength={1} className="h3-dash" />
      </g>
      <ellipse cx="130" cy="138" rx="90" ry="8" fill="#8547c2" opacity="0.35" style={{ filter: "blur(6px)" }} />
    </svg>
  );
}

const bentoArt: { art: ReactNode; span: string }[] = [
  { art: <WaveArt />, span: "lg:col-span-5" },
  { art: <CoinArt />, span: "lg:col-span-7" },
  { art: <PhoneArt />, span: "lg:col-span-7" },
  { art: <ClockArt />, span: "lg:col-span-5" },
];

export function Home3WhyChoose() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <InView className={container}>
        <div className="h3-in">
          <Heading before="Why traders" accent="choose Pipze" />
        </div>
        <ul className="mx-auto mt-14 grid max-w-5xl gap-4 lg:grid-cols-12">
          {whyChoose.slice(0, 4).map((item, i) => (
            <li key={item.title} className={`h3-in ${bentoArt[i].span}`} style={delay(0.1 * i)}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20">
                <div aria-hidden className="h3-card-glow absolute inset-0" />
                <div className="relative grid h-40 place-items-center">
                  <ArtGlow />
                  {bentoArt[i].art}
                </div>
                <h3 className="relative mt-4 font-display text-xl font-semibold">{item.title}</h3>
                <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-white/60">{item.text}</p>
              </article>
            </li>
          ))}
        </ul>
      </InView>
    </section>
  );
}

/* ---------- 9. Interlude: neon wireframe ribbons ---------- */

const ribbons = [
  { d: "M-100 520 C 200 420, 260 120, 560 150 S 980 -40, 1300 40", core: true },
  { d: "M-100 300 C 120 260, 300 40, 520 -40", core: false },
  { d: "M300 640 C 600 560, 760 300, 980 260 S 1240 200, 1320 120", core: false },
];

const interludeNumbers = [
  { text: "0.0", className: "top-[58%] left-[18%]", d: 0 },
  { text: "1:500", className: "top-[18%] right-[10%]", d: 0.8 },
  { text: "0.8", className: "top-[30%] right-[30%]", d: 1.6 },
  { text: "50%", className: "bottom-[14%] right-[12%]", d: 0.4 },
  { text: "1.4", className: "bottom-[24%] left-[34%]", d: 2.2 },
  { text: "24/7", className: "top-[22%] left-[8%]", d: 1.2 },
];

export function Home3Interlude() {
  return (
    <section className="relative isolate grid h-[30rem] place-items-center overflow-hidden bg-[#08030f] sm:h-[36rem]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.05)_0_1px,transparent_1px_52px)]" />
      <svg aria-hidden viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full">
        {ribbons.map((ribbon) => (
          <g key={ribbon.d} fill="none" opacity={ribbon.core ? 1 : 0.55}>
            <path d={ribbon.d} stroke="#8547c2" strokeWidth="46" strokeOpacity="0.35" style={{ filter: "blur(14px)" }} />
            {[-14, -7, 0, 7, 14].map((offset) => (
              <path key={offset} d={ribbon.d} transform={`translate(0 ${offset})`} stroke="#d4b3f5" strokeOpacity="0.4" strokeWidth="1" className="h3-ribbon" />
            ))}
            {ribbon.core && <path d={ribbon.d} stroke="white" strokeWidth="2.5" style={{ filter: "drop-shadow(0 0 8px #fdce2a)" }} />}
          </g>
        ))}
      </svg>
      {interludeNumbers.map((n) => (
        <span key={n.text} aria-hidden className={`h3-flicker absolute font-mono text-lg font-semibold text-white/80 [text-shadow:0_0_12px_rgb(212_179_245/0.8)] ${n.className}`} style={delay(n.d)}>
          {n.text}
        </span>
      ))}
      <p className="h3-glow-text relative px-5 text-center font-display text-4xl font-medium tracking-tight sm:text-6xl">So where does your edge come from?</p>
    </section>
  );
}

/* ---------- 10. Spread ladder: pins rising on a perspective grid ---------- */

const pins = [
  { name: "Swap-Free", spread: "1.5", x: 80, h: 50 },
  { name: "Standard", spread: "1.4", x: 210, h: 90 },
  { name: "Pro", spread: "0.8", x: 345, h: 165 },
  { name: "ECN", spread: "0.0", x: 480, h: 250 },
];

function SpreadLadder() {
  const base = 318;
  return (
    <svg viewBox="0 0 560 380" className="h-auto w-full" role="img" aria-label="Spreads get tighter from Swap-Free (1.5 pips) to Standard (1.4), Pro (0.8) and ECN (from 0.0 pips)">
      <g stroke="white" strokeOpacity="0.08">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`wv${i}`} x1={140 + i * 40} x2={140 + i * 40} y1="70" y2="290" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`wh${i}`} x1="140" x2="460" y1={70 + i * 44} y2={70 + i * 44} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`fv${i}`} x1={140 + i * 26.6} y1="290" x2={20 + i * 43} y2="350" />
        ))}
        {[290, 304, 320, 338].map((y) => (
          <line key={`fh${y}`} x1="20" x2="540" y1={y} y2={y} />
        ))}
      </g>

      {pins.map((pin, i) => (
        <g key={pin.name} className="h3-pin" style={delay(0.2 + i * 0.2)}>
          <circle cx={pin.x} cy={base - pin.h} r="26" fill="#fdce2a" opacity="0.12" style={{ filter: "blur(8px)" }} />
          <line x1={pin.x} x2={pin.x} y1={base} y2={base - pin.h} stroke="white" strokeOpacity="0.7" />
          <circle cx={pin.x} cy={base - pin.h} r="7" fill="#fff6cf" style={{ filter: "drop-shadow(0 0 8px #fdce2a)" }} />
          <text x={pin.x} y={base - pin.h - 18} textAnchor="middle" fill="#fdce2a" fontSize="14" fontWeight="600">
            {pin.spread} pips
          </text>
        </g>
      ))}
      {pins.map((pin) => (
        <text key={`l-${pin.name}`} x={pin.x} y="372" textAnchor="middle" fill="white" fontSize="15" fontWeight="500">
          {pin.name}
        </text>
      ))}
    </svg>
  );
}

export function Home3Ladder() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="absolute -bottom-20 left-0 h-96 w-[36rem] rounded-full bg-brand-600/20 blur-3xl" />
      <InView className={container}>
        <h2 className="h3-in max-w-3xl font-display text-3xl leading-tight font-semibold tracking-tight sm:text-5xl lg:ml-[28%]">
          Every account is built to bring your <span className="h3-grad">trading costs down</span>
        </h2>
        <div className="mt-14 grid items-end gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="h3-in space-y-4 text-sm leading-relaxed text-white/60" style={delay(0.15)}>
            <p className="text-xs tracking-[0.2em] text-white/45 uppercase">[ Pipze accounts ]</p>
            <p>
              Pipze offers six account types on MetaTrader 5. Spreads start from 1.5 pips on Swap-Free, 1.4 on Standard, 1.2 on CENT and 0.8 on Pro.
            </p>
            <p>
              On the ECN account, spreads start from <strong className="font-semibold text-white">0.0 pips</strong>.
            </p>
            <p className="font-semibold text-white">Every account comes with leverage up to 1:500.</p>
          </div>
          <div className="h3-in" style={delay(0.25)}>
            <SpreadLadder />
          </div>
        </div>
      </InView>
    </section>
  );
}

/* ---------- 11. Platform: "All in one place" + tilted terminal mockup ---------- */

const candles = Array.from({ length: 34 }, (_, i) => {
  const mid = 120 - i * 2.1 + Math.sin(i * 0.9) * 18 + Math.sin(i * 2.3) * 7;
  const open = mid + Math.sin(i * 1.7) * 9;
  const close = mid - Math.cos(i * 1.3) * 9;
  return { x: 14 + i * 17, open, close, high: Math.min(open, close) - 6 - (i % 4) * 2, low: Math.max(open, close) + 5 + (i % 3) * 3 };
});

function TerminalMockup() {
  const tile = "grid size-8 place-items-center rounded-lg bg-white/5 text-white/60";
  return (
    <div aria-hidden className="rounded-2xl border border-white/15 bg-[#140822] p-3 text-[11px] shadow-[0_-30px_80px_-30px_rgb(133_71_194/0.7)] sm:p-4">
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-lg bg-gold-400 font-display font-bold text-brand-950">P</span>
        <span className="rounded-lg bg-brand-700 px-3 py-2 font-semibold text-white">Dashboard</span>
        <span className="hidden rounded-lg bg-white/5 px-3 py-2 text-white/60 sm:inline">Chart</span>
        <span className="hidden rounded-lg bg-white/5 px-3 py-2 text-white/60 sm:inline">Orders</span>
        <span className="ml-auto rounded-lg border border-white/10 px-3 py-1.5">
          <span className="block font-semibold text-white">XAU/USD</span>
          <span className="text-white/45">Metals · MT5</span>
        </span>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[auto_1fr_13rem]">
        <div className="hidden flex-col gap-2 sm:flex">
          {["M4 19V5m0 14h16M8 15l3-4 3 2 4-6", "M12 5v14M5 12h14", "M4 6h16M4 12h16M4 18h10", "M12 3a9 9 0 1 0 9 9"].map((d) => (
            <span key={d} className={tile}>
              <Icon className="size-4">
                <path d={d} />
              </Icon>
            </span>
          ))}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
          <div className="flex items-center gap-2 text-white/50">
            <span className="font-semibold text-white">Performance</span>
            <span className="ml-auto rounded-md bg-white/5 px-2 py-0.5">H1</span>
            <span className="rounded-md bg-white/5 px-2 py-0.5">D1</span>
          </div>
          <svg viewBox="0 0 600 190" className="mt-2 h-auto w-full">
            {[40, 80, 120, 160].map((y) => (
              <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="white" strokeOpacity="0.06" />
            ))}
            {candles.map((c) => {
              const up = c.close < c.open;
              return (
                <g key={c.x} stroke={up ? "#fdce2a" : "#b088ee"} fill={up ? "#fdce2a" : "#b088ee"}>
                  <line x1={c.x + 4} x2={c.x + 4} y1={c.high} y2={c.low} strokeWidth="1.2" />
                  <rect x={c.x} y={Math.min(c.open, c.close)} width="8" height={Math.max(2, Math.abs(c.open - c.close))} rx="1" />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="hidden flex-col gap-3 sm:flex">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <p className="font-semibold text-white">Accounts</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-center">
              <span className="rounded-lg bg-white/5 py-2 text-white/70">Demo</span>
              <span className="rounded-lg bg-brand-700 py-2 text-white">Live</span>
            </div>
          </div>
          <div className="rounded-xl bg-[linear-gradient(135deg,#5f259e,#22103a)] p-3">
            <p className="font-semibold text-white">New order</p>
            <p className="mt-1 text-white/55">Volume 0.01 lot</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center font-semibold">
              <span className="rounded-lg bg-white/10 py-2 text-white">Sell</span>
              <span className="rounded-lg bg-gold-400 py-2 text-brand-950">Buy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Home3Platform() {
  return (
    <section className="relative overflow-hidden pt-24 lg:pt-32">
      <div aria-hidden className="h3-beam absolute top-0 left-1/2 h-full w-[56rem] -translate-x-1/2" />
      <InView className={container}>
        <GuideFrame className="h3-in mx-auto max-w-4xl">
          <div className="rounded-[28px] border border-white/10 px-6 py-14 text-center sm:px-16">
            <Chip>
              <span aria-hidden className="size-1.5 rounded-full bg-gold-400" />
              MetaTrader 5
            </Chip>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-6xl">All in one place</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Trade forex, indices, metals, energies, futures and crypto on MetaTrader 5, with spreads from 0.0 pips and leverage up to 1:500, on desktop, web and mobile.
            </p>
            <Link href="/forex-trading-platforms/overview" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-white">
              Explore the platforms
              <span className="transition-transform group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </Link>
          </div>
        </GuideFrame>
        <div className="h3-in mx-auto mt-16 max-w-5xl [perspective:1400px]" style={delay(0.25)}>
          <div className="origin-bottom [transform:rotateX(16deg)]">
            <TerminalMockup />
          </div>
        </div>
      </InView>
    </section>
  );
}

/* ---------- 12. Closing: "Let's Trade" over glass discs ---------- */

const discs = [
  { className: "left-[4%] top-[18%] size-56 sm:size-72", r: -18, d: 0, tint: "from-brand-400/60 to-brand-700/20" },
  { className: "left-[26%] top-[4%] size-64 sm:size-96", r: 12, d: 1.2, tint: "from-brand-300/50 to-brand-600/20" },
  { className: "right-[24%] top-[10%] size-60 sm:size-80", r: -8, d: 0.6, tint: "from-gold-400/70 to-brand-500/30" },
  { className: "right-[2%] top-[22%] size-52 sm:size-72", r: 20, d: 1.8, tint: "from-brand-400/50 to-gold-400/30" },
];

export function Home3Closing() {
  return (
    <section className="relative overflow-hidden pt-24 pb-24 lg:pb-32">
      <div className="relative h-[16rem] sm:h-[24rem]">
        {discs.map((disc) => (
          <div
            key={disc.className}
            aria-hidden
            className={`h3-bob absolute rounded-full border border-white/25 bg-gradient-to-br ${disc.tint} shadow-[inset_0_2px_0_rgb(255_255_255/0.35),0_30px_60px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md ${disc.className}`}
            style={{ "--r": `${disc.r}deg`, ...delay(disc.d), transform: `rotate(${disc.r}deg)` } as CSSProperties}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 flex overflow-hidden">
          <p aria-hidden className="h3-marquee flex shrink-0 font-display text-[clamp(6rem,20vw,17rem)] leading-[0.8] font-semibold tracking-tighter whitespace-nowrap text-white">
            <span className="pr-[0.3em]">Let&apos;s Trade</span>
            <span className="pr-[0.3em]">Let&apos;s Trade</span>
          </p>
        </div>
      </div>

      <InView className={`${container} mt-14 text-center`}>
        <h2 className="h3-in font-display text-3xl font-semibold tracking-tight sm:text-4xl">Talk to our team</h2>
        <p className="h3-in mx-auto mt-3 max-w-md text-sm text-white/60" style={delay(0.1)}>
          24/7 professional customer support, on WhatsApp, phone and email.
        </p>
        <div className="h3-in mt-8 flex flex-wrap justify-center gap-3" style={delay(0.2)}>
          <a
            href={links.register}
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-gold-400 py-1.5 pr-1.5 pl-6 text-sm font-semibold text-brand-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Open Live Account
            <span className="grid size-9 place-items-center rounded-full bg-brand-950 text-gold-400">
              <ArrowIcon />
            </span>
          </a>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-sm font-medium transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            Chat on WhatsApp
          </a>
          <a href={links.phone} className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-sm font-medium transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400">
            Call support
          </a>
        </div>
      </InView>
    </section>
  );
}

/* ---------- 6. Account "programs" ---------- */

const accountHref: Record<string, string> = {
  Standard: "/forex-trading-accounts/standard",
  ECN: "/forex-trading-accounts/ecn",
  CENT: "/forex-trading-accounts/cent",
  "Swap-Free": "/forex-trading-accounts/swap-free",
  "Zero Spread": "/forex-trading-accounts/zero-spread",
};

const spreadOf = (specs: (typeof accounts)[number]["specs"]) => specs.find(([label]) => label.startsWith("Spread"))?.[1].match(/[\d.]+/)?.[0];

export function Home3Programs() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="absolute top-10 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl" />
      <InView className={`${container} relative`}>
        <div className="h3-in">
          <Heading before="Choose your" accent="account" sub="What is your experience, and how do you like to trade?" />
        </div>

        <ul className="group/programs mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account, i) => {
            const spread = spreadOf(account.specs);
            return (
              <li key={account.name} className="h3-in" style={delay(0.08 * i)}>
                <article className="group relative flex h-full min-h-72 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-6 transition duration-500 group-hover/programs:opacity-45 hover:-translate-y-1 hover:border-gold-400/40 hover:opacity-100! focus-within:opacity-100!">
                  <div aria-hidden className="h3-card-glow absolute inset-0" style={{ "--gx": "85%", "--gy": "10%" } as CSSProperties} />
                  <svg aria-hidden viewBox="0 0 220 240" className="pointer-events-none absolute -right-6 -bottom-10 h-56 opacity-20 transition duration-700 group-hover:opacity-60">
                    <path d="M0 60h70l30 30v60M0 190h40l20-20h60" fill="none" stroke="#fdce2a" strokeOpacity="0.6" pathLength={1} strokeDasharray="1" strokeDashoffset="1" className="transition-[stroke-dashoffset] duration-1000 group-hover:[stroke-dashoffset:0]" />
                    <text x="200" y="215" textAnchor="end" fontSize="230" fontWeight="700" fill="none" stroke="#fdce2a" strokeWidth="1.5" className="font-display">
                      {i + 1}
                    </text>
                  </svg>

                  <div className="relative flex items-start justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-lg border border-gold-400/40 bg-gold-400/10 font-display text-lg font-semibold text-gold-400">{i + 1}</span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/80">
                      {account.recommended ? "Most popular" : spread ? `Spreads from ${spread} pips` : "MetaTrader 5"}
                    </span>
                  </div>

                  <h3 className="relative mt-auto pt-10 font-display text-2xl font-semibold">{account.name}</h3>
                  <dl className="relative mt-3 space-y-1 text-sm">
                    {account.specs.slice(0, 2).map(([label, value]) => (
                      <div key={label} className="flex gap-2">
                        <dt className="text-white/50">{label}:</dt>
                        <dd className="text-white/85">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={accountHref[account.name] ?? "/forex-trading-accounts/overview"}
                    className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-gold-400/30 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-gold-400"
                  >
                    Learn more <span aria-hidden>»</span>
                    <span className="sr-only">about the {account.name} account</span>
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      </InView>
    </section>
  );
}

/* ---------- 3. Instrument ticker + "Start trading" ---------- */

const categoryDot = {
  Forex: "bg-brand-400",
  Metals: "bg-gold-400",
  Indices: "bg-[#38bdf8]",
  Energies: "bg-[#fb923c]",
  Crypto: "bg-[#34d399]",
} as const;

type Ticker = { symbol: string; category: keyof typeof categoryDot };

const tickerRows: Ticker[][] = [
  [
    { symbol: "EUR/USD", category: "Forex" },
    { symbol: "XAU/USD", category: "Metals" },
    { symbol: "US30", category: "Indices" },
    { symbol: "WTI Crude", category: "Energies" },
    { symbol: "BTC/USD", category: "Crypto" },
    { symbol: "GBP/USD", category: "Forex" },
    { symbol: "NAS100", category: "Indices" },
  ],
  [
    { symbol: "XAG/USD", category: "Metals" },
    { symbol: "ETH/USD", category: "Crypto" },
    { symbol: "USD/JPY", category: "Forex" },
    { symbol: "GER40", category: "Indices" },
    { symbol: "Brent Crude", category: "Energies" },
    { symbol: "Natural Gas", category: "Energies" },
    { symbol: "AUD/USD", category: "Forex" },
  ],
];

function TickerRow({ items, reverse }: { items: Ticker[]; reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <ul className={`flex shrink-0 gap-3 pr-3 ${reverse ? "h3-marquee-rev" : "h3-marquee"}`}>
        {[...items, ...items].map((item, i) => (
          <li key={`${item.symbol}-${i}`} aria-hidden={i >= items.length} className="flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs">
            <span className={`size-2 rounded-full ${categoryDot[item.category]}`} />
            <span className="font-semibold text-white">{item.symbol}</span>
            <span className="text-white/45">{item.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const HELIX_PERIOD = 160;

function helixPoints(phase: number) {
  return Array.from({ length: 61 }, (_, i) => {
    const y = -HELIX_PERIOD + i * 16;
    const x = 120 + 78 * Math.sin((y / HELIX_PERIOD) * 2 * Math.PI + phase);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y}`;
  }).join(" ");
}

const strandA = helixPoints(0);
const strandB = helixPoints(Math.PI);
const rungs = Array.from({ length: 40 }, (_, i) => {
  const y = -HELIX_PERIOD + i * 20;
  const angle = (y / HELIX_PERIOD) * 2 * Math.PI;
  return { y, x1: 120 + 78 * Math.sin(angle), x2: 120 - 78 * Math.sin(angle), depth: (Math.cos(angle) + 1) / 2 };
});

/** A glassy double helix; the inner group scrolls one period so the loop is seamless. */
function GlassHelix() {
  return (
    <svg aria-hidden viewBox="0 0 240 640" className="h-full w-auto [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
      <defs>
        <linearGradient id="h3-strand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#d4b3f5" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.85" />
        </linearGradient>
        <filter id="h3-helix-glow" x="-30%" y="-10%" width="160%" height="120%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g className="h3-helix">
        {rungs.map((r) => (
          <line key={r.y} x1={r.x1} x2={r.x2} y1={r.y} y2={r.y} stroke="#fdce2a" strokeOpacity={0.15 + r.depth * 0.45} strokeWidth="1.5" />
        ))}
        {[strandA, strandB].map((d) => (
          <g key={d} fill="none" strokeLinecap="round">
            <path d={d} stroke="#b088ee" strokeOpacity="0.5" strokeWidth="26" filter="url(#h3-helix-glow)" />
            <path d={d} stroke="url(#h3-strand)" strokeOpacity="0.22" strokeWidth="22" />
            <path d={d} stroke="white" strokeOpacity="0.85" strokeWidth="1.6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Home3Markets() {
  return (
    <section className="relative overflow-hidden pb-24 lg:pb-32">
      <div className="space-y-3 py-10">
        <TickerRow items={tickerRows[0]} />
        <TickerRow items={tickerRows[1]} reverse />
      </div>

      <InView className={`${container} mt-10 grid items-end gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div className="relative z-10 pb-4">
          <p className="font-display text-4xl leading-tight font-medium sm:text-5xl">
            {["Stop", "guessing", "the", "market."].map((word, i) => (
              <span key={word} className="h3-in mr-3 inline-block" style={delay(i * 0.12)}>
                {word}
              </span>
            ))}
          </p>
          <p className="h3-in mt-5 max-w-sm text-base leading-relaxed text-white/60" style={delay(0.5)}>
            Trade 120+ currency pairs, global indices, metals, energies, CFD futures and crypto from one MetaTrader 5 account.
          </p>
          <Link
            href="/forex-trading/instruments"
            className="h3-in group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white"
            style={delay(0.6)}
          >
            <span className="grid size-10 place-items-center rounded-full bg-gold-400 text-brand-950 transition group-hover:translate-x-1">
              <ArrowIcon />
            </span>
            Explore instruments
          </Link>
        </div>

        <div aria-hidden className="relative h-[22rem] overflow-hidden sm:h-[30rem]">
          <div className="flex flex-col font-display text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.86] font-semibold tracking-tight whitespace-nowrap text-gold-400">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="h3-in" style={delay(0.08 * i)}>
                <span style={{ opacity: 1 - i * 0.12 }}>Start trading</span>
              </span>
            ))}
          </div>
          <div className="absolute inset-y-0 left-[38%] flex justify-center">
            <GlassHelix />
          </div>
        </div>
      </InView>
    </section>
  );
}
