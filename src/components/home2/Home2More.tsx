import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

function Icon({ children, className = "size-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      {children}
    </svg>
  );
}

export const ArrowIcon = () => (
  <Icon className="size-4">
    <path d="M5 12h14m-5-5 5 5-5 5" />
  </Icon>
);

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-medium tracking-[0.24em] uppercase ${tone === "dark" ? "text-white/60" : "text-ink/55"}`}>
      <span aria-hidden className={`h-px w-10 ${tone === "dark" ? "bg-white/40" : "bg-ink/30"}`} />
      {children}
    </p>
  );
}

/* ---------- Platforms: MT5 on every device ---------- */

const devices = [
  { label: "MT5 Windows", desc: "Professional trading on your desktop", href: "/forex-trading-platforms/windows", icon: <path d="M3 5.5 10 4.5v7H3zM12 4.2 21 3v8.5h-9zM3 12.5h7v7l-7-1zM12 12.5h9V21l-9-1.2z" /> },
  { label: "MT5 Mac OS", desc: "Optimized MT5 for your Mac", href: "/forex-trading-platforms/mac", icon: <path d="M4 5h16v10H4zM2 19h20M9 15l-1 4m7-4 1 4" /> },
  { label: "MT5 Web Platform", desc: "No downloads, just trading, straight from your browser", href: "/forex-trading-platforms/web-trading", icon: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" /> },
  { label: "MT5 Android", desc: "Trade on the go with full mobility", href: "/forex-trading-platforms/android", icon: <path d="M7 3h10v18H7zM11 18h2" /> },
  { label: "MT5 iOS", desc: "Seamless trading from your iPhone or iPad", href: "/forex-trading-platforms/ios", icon: <path d="M6 2h12v20H6zM10 5h4M12 18.5h.01" /> },
];

const chartBars = [42, 58, 50, 70, 62, 84, 76, 96, 88, 112, 104, 126];

function DevicesArt() {
  return (
    <svg viewBox="0 0 560 400" className="h-auto w-full" role="img" aria-label="MetaTrader 5 on a laptop and a phone">
      <defs>
        <linearGradient id="h2m-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d1766" />
          <stop offset="1" stopColor="#140822" />
        </linearGradient>
        <linearGradient id="h2m-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdce2a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fdce2a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="290" cy="360" rx="250" ry="22" fill="#8547c2" opacity="0.35" style={{ filter: "blur(10px)" }} />

      <rect x="60" y="40" width="420" height="270" rx="16" fill="#140822" stroke="#d4b3f5" strokeOpacity="0.35" />
      <rect x="74" y="54" width="392" height="242" rx="8" fill="url(#h2m-screen)" />
      <path d="M20 318h500l-26 26H46z" fill="#2c1449" stroke="#d4b3f5" strokeOpacity="0.3" />
      <rect x="240" y="318" width="60" height="6" rx="3" fill="#140822" />

      <g transform="translate(92 76)">
        <rect width="88" height="10" rx="5" fill="white" opacity="0.5" />
        <rect x="300" width="56" height="10" rx="5" fill="#fdce2a" opacity="0.8" />
        {[50, 100, 150].map((y) => (
          <line key={y} x1="0" x2="356" y1={y} y2={y} stroke="white" strokeOpacity="0.07" />
        ))}
        {chartBars.map((h, i) => (
          <g key={i} fill={i % 4 === 2 ? "#b088ee" : "#fdce2a"} stroke={i % 4 === 2 ? "#b088ee" : "#fdce2a"}>
            <line x1={14 + i * 29} x2={14 + i * 29} y1={192 - h - 12} y2={192 - h + 30} strokeWidth="1.5" />
            <rect x={8 + i * 29} y={192 - h} width="12" height="22" rx="2" />
          </g>
        ))}
        <path d={`M0 200 ${chartBars.map((h, i) => `L${14 + i * 29} ${192 - h + 8}`).join(" ")} L356 200 Z`} fill="url(#h2m-area)" />
        <path d={chartBars.map((h, i) => `${i === 0 ? "M" : "L"}${14 + i * 29} ${192 - h + 8}`).join(" ")} fill="none" stroke="white" strokeWidth="2" pathLength={1} className="h2-draw" />
      </g>

      <g transform="translate(400 150)">
        <rect width="120" height="230" rx="22" fill="#140822" stroke="#d4b3f5" strokeOpacity="0.5" />
        <rect x="8" y="10" width="104" height="210" rx="16" fill="url(#h2m-screen)" />
        <rect x="44" y="18" width="32" height="6" rx="3" fill="#140822" />
        <rect x="20" y="40" width="50" height="7" rx="3.5" fill="white" opacity="0.55" />
        <rect x="20" y="54" width="34" height="6" rx="3" fill="white" opacity="0.25" />
        <path d="M18 150 C 34 140, 40 118, 56 124 S 82 96, 102 80" fill="none" stroke="#fdce2a" strokeWidth="2.5" pathLength={1} className="h2-draw" />
        <rect x="18" y="176" width="40" height="26" rx="8" fill="white" opacity="0.12" />
        <rect x="62" y="176" width="40" height="26" rx="8" fill="#fdce2a" />
      </g>
    </svg>
  );
}

export function Home2Platforms() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -top-40 right-0 -z-10 h-[30rem] w-[40rem] rounded-full bg-brand-600/30 blur-3xl" />
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        <Reveal>
          <Eyebrow>Platforms</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-tight font-semibold sm:text-4xl lg:text-[2.75rem]">
            One MetaTrader 5 account, <em className="font-serif font-medium text-gold-400 italic">every</em> device.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70">
            Trade on Pipze&apos;s powerful MT5 platform, anytime, anywhere, on any device.
          </p>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {devices.map((device) => (
              <li key={device.label}>
                <Link
                  href={device.href}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-gold-400/50 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-gold-400"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-gold-400 transition group-hover:bg-gold-400 group-hover:text-brand-950">
                    <Icon>{device.icon}</Icon>
                  </span>
                  <span>
                    <span className="block font-semibold">{device.label}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-white/60">{device.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/forex-trading-platforms/overview"
                className="group flex h-full min-h-20 items-center justify-between gap-4 rounded-2xl bg-gold-400 p-4 pl-5 font-semibold text-brand-950 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                Explore all platforms
                <span className="grid size-10 place-items-center rounded-full bg-brand-950 text-gold-400 transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <DevicesArt />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Partner program ---------- */

const partnerLinks = [
  { label: "Introducing Broker", desc: "Earn commissions by referring clients", href: "/forex-partner-program/introducing-broker" },
  { label: "Switch Bonus Promotion", desc: "CPA & hybrid commission structures", href: "/forex-partner-program/switch-bonus-promotions" },
  { label: "Marketing Support", desc: "Materials and help to grow your network", href: "/forex-partner-program/marketing-supports" },
];

function NetworkArt() {
  const nodes = [
    [70, 70],
    [290, 60],
    [330, 200],
    [250, 300],
    [60, 260],
  ];
  return (
    <svg aria-hidden viewBox="0 0 380 360" className="pointer-events-none absolute -right-10 -bottom-10 hidden h-80 opacity-60 lg:block">
      {nodes.map(([x, y]) => (
        <line key={`l-${x}`} x1="190" y1="180" x2={x} y2={y} stroke="#fdce2a" strokeOpacity="0.45" strokeDasharray="3 6" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={`n-${x}`} cx={x} cy={y} r={i % 2 ? 10 : 14} fill="#5f259e" stroke="#d4b3f5" strokeOpacity="0.6" />
      ))}
      <circle cx="190" cy="180" r="34" fill="#fdce2a" />
      <circle cx="190" cy="170" r="7" fill="none" stroke="#140822" strokeWidth="3" />
      <path d="M176 195a14 14 0 0 1 28 0" fill="none" stroke="#140822" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Home2Partner() {
  return (
    <section className="bg-[#f4f1f8] py-20 lg:py-28">
      <div className={container}>
        <Reveal className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#5f259e,#22103a)] p-8 text-white sm:p-12 lg:p-16">
          <NetworkArt />
          <div className="relative max-w-2xl">
            <Eyebrow>Partner program</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight font-semibold sm:text-4xl lg:text-[2.75rem]">
              Grow with Pipze as an <em className="font-serif font-medium text-gold-400 italic">Introducing Broker</em>.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">Earn commissions by referring clients, with CPA and hybrid commission structures and marketing support.</p>
          </div>
          <ul className="relative mt-10 grid gap-3 md:grid-cols-3 lg:max-w-4xl">
            {partnerLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur transition hover:border-gold-400/60 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-gold-400"
                >
                  <span className="font-semibold">{item.label}</span>
                  <span className="mt-1 text-sm leading-snug text-white/65">{item.desc}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-400">
                    Learn more
                    <span className="transition-transform group-hover:translate-x-1">
                      <ArrowIcon />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/forex-partner-program/pipze-overview"
            className="relative mt-10 inline-flex min-h-12 items-center gap-3 rounded-full bg-gold-400 py-1.5 pr-1.5 pl-6 text-sm font-semibold text-ink transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Become a partner
            <span className="grid size-9 place-items-center rounded-full bg-ink text-gold-400">
              <ArrowIcon />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}