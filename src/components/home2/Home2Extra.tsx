import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { links, stpFeatures, whyChoose } from "@/content/site";
import { Eyebrow, container } from "./Home2More";
import { MarketIndex } from "./Home2Promos";
import { Accent, DarkGlow, LightGrid, PillLink, Title } from "./Home2Ui";

const darkBand = "relative isolate overflow-hidden bg-brand-950 py-20 text-white lg:py-28";
const lightBand = "relative isolate overflow-hidden bg-white py-20 lg:py-28";

const CheckIcon = () => (
  <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Market instruments ---------- */

export function Home2Instruments() {
  return (
    <section className={lightBand}>
      <LightGrid />
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <Reveal>
            <Eyebrow tone="light">Market Instruments</Eyebrow>
            <Title tone="light" className="mt-5">
              Globally <Accent tone="light">STP Broker</Accent>.
            </Title>
          </Reveal>
          <Reveal delay={120}>
            <p className="font-display text-lg font-semibold text-ink">True STP Trading with Full Transparency</p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Move forward confidently and trade likes a pro. Pipze, best forex trading platform, brings you a modern trading platform that simplifies forex trading with powerful
              features, swift execution, currency exchange trading, and excellent customer support. Get started in less than 5 minutes!
            </p>
          </Reveal>
        </div>
        <Reveal delay={160} className="mt-12">
          <MarketIndex />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 50% deposit bonus ---------- */

const bonusPerks = ["Tradable bonus", "Withdrawable bonus", "Up to $40,000*"];

// Gold band: it sits between Live Quotes (light) and Platforms (dark), so it must read as neither.
export function Home2Bonus() {
  return (
    <section className="relative isolate overflow-hidden bg-gold-400 py-16 text-ink lg:py-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,rgb(20_8_34/0.06)_0_1px,transparent_1px_26px)]" />
      <div aria-hidden className="absolute -right-24 -bottom-40 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.45),transparent)]" />
      <div className={container}>
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr_auto] lg:gap-14">
            <div>
              <p className="font-display text-[6rem] leading-[0.85] font-semibold tracking-tighter text-brand-950 sm:text-[8rem]">
                50<span className="font-serif font-medium text-brand-700 italic">%</span>
              </p>
              <p className="mt-3 text-xs font-semibold tracking-[0.3em] text-brand-950/70 uppercase">Deposit bonus</p>
            </div>
            <div className="lg:border-l lg:border-brand-950/15 lg:pl-14">
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-brand-950/70 uppercase">
                <span aria-hidden className="h-px w-10 bg-brand-950/40" />
                Trade Smart Trade Confident
              </p>
              <h2 className="mt-4 max-w-xl font-display text-2xl leading-snug font-semibold text-brand-950 sm:text-3xl">
                Receive up to <em className="font-serif font-medium text-brand-700 italic">$40,000*</em> in tradable and withdrawable bonuses.
              </h2>
              <ul className="mt-6 flex flex-wrap items-center gap-2">
                {bonusPerks.map((perk) => (
                  <li key={perk} className="flex items-center gap-1.5 rounded-full bg-brand-950 px-3 py-1.5 text-xs font-medium text-white">
                    <CheckIcon />
                    {perk}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-brand-950/70">*Terms &amp; Conditions Apply.</p>
            </div>
            <a
              href={links.register}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 w-fit items-center gap-3 rounded-full bg-brand-950 py-1.5 pr-1.5 pl-7 text-base font-semibold text-white transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-950"
            >
              Claim Now
              <span className="grid size-11 place-items-center rounded-full bg-gold-400 text-brand-950 transition group-hover:translate-x-0.5">
                <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="size-4">
                  <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- STP execution ---------- */

const stpIconPaths: Record<string, ReactNode> = {
  "Direct Market Access": <path d="M4 12h13M13 6l6 6-6 6" />,
  "Fast & Smooth Execution": <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  "Better Pricing & Low Spreads": <path d="M4 17 9 12l4 3 7-8M15 7h5v5" />,
};

const lpRows = [52, 110, 168];

// Order route as described on the account pages: client order -> Pipze oneZero MT5 Bridge -> liquidity providers, no dealing desk.
function OrderRoute() {
  return (
    <svg viewBox="0 0 520 220" className="h-auto w-full" role="img" aria-label="Your order routed through the Pipze oneZero MT5 Bridge straight to liquidity providers">
      <defs>
        <linearGradient id="h2-route" x1="0" x2="1">
          <stop offset="0" stopColor="#8547c2" />
          <stop offset="1" stopColor="#fdce2a" />
        </linearGradient>
      </defs>
      <path d="M118 110H200" stroke="url(#h2-route)" strokeWidth="2.5" strokeDasharray="5 6" />
      {lpRows.map((y) => (
        <path key={y} id={`h2-lp-${y}`} d={`M320 110C360 110 360 ${y} 400 ${y}`} fill="none" stroke="url(#h2-route)" strokeWidth="2.5" strokeDasharray="5 6" />
      ))}

      <rect x="8" y="80" width="110" height="60" rx="16" fill="#ffffff" />
      <text x="63" y="106" textAnchor="middle" fontSize="11" fill="#6b5a80" fontWeight="600" letterSpacing="1.5">
        YOUR
      </text>
      <text x="63" y="124" textAnchor="middle" fontSize="15" fill="#140822" fontWeight="700">
        Order
      </text>

      <rect x="200" y="66" width="120" height="88" rx="20" fill="#5f259e" stroke="#b088ee" strokeOpacity="0.5" />
      <text x="260" y="98" textAnchor="middle" fontSize="11" fill="#d4b3f5" fontWeight="600" letterSpacing="1.5">
        PIPZE
      </text>
      <text x="260" y="117" textAnchor="middle" fontSize="14" fill="#ffffff" fontWeight="700">
        oneZero
      </text>
      <text x="260" y="135" textAnchor="middle" fontSize="12" fill="#fdce2a" fontWeight="600">
        MT5 Bridge
      </text>

      {lpRows.map((y, i) => (
        <g key={y}>
          <rect x="400" y={y - 20} width="112" height="40" rx="20" fill="#22103a" stroke="#fdce2a" strokeOpacity="0.45" />
          <circle cx="420" cy={y} r="5" fill="#fdce2a" />
          <text x="434" y={y + 4.5} fontSize="12.5" fill="#ffffff" fontWeight="600">
            Provider {i + 1}
          </text>
        </g>
      ))}

      <g className="motion-reduce:hidden">
        <circle r="4.5" fill="#fdce2a">
          <animateMotion dur="1.6s" repeatCount="indefinite" path="M118 110H200" />
        </circle>
        {lpRows.map((y, i) => (
          <circle key={y} r="4" fill="#fdce2a">
            <animateMotion dur="1.6s" begin={`${0.8 + i * 0.25}s`} repeatCount="indefinite">
              <mpath href={`#h2-lp-${y}`} />
            </animateMotion>
          </circle>
        ))}
      </g>
    </svg>
  );
}

export function Home2Stp() {
  return (
    <section className={darkBand}>
      <DarkGlow />
      <div className={container}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>STP Execution</Eyebrow>
            <p className="mt-5 text-sm font-medium text-gold-400">Trusted by Traders Worldwide</p>
            <Title className="mt-2">
              Globally <Accent>STP Broker</Accent>.
            </Title>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              Pipze forex low spread broker, offers direct market access with 0.0 pip spreads, fast execution, and no dealing desk trade globally with full transparency.
            </p>
            <div className="mt-8">
              <PillLink href={links.register}>Start Trading</PillLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(160deg,#22103a,#140822)] p-6 sm:p-8">
              <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1.5px)] bg-[size:22px_22px] [mask-image:radial-gradient(circle_at_60%_50%,#000,transparent_75%)]" />
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.22em] text-white/60 uppercase">Spreads from</p>
                  <p className="mt-1 font-display text-6xl leading-none font-semibold tracking-tighter text-gold-400">
                    0.0<span className="ml-2 font-serif text-2xl font-medium text-white italic">pips</span>
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {["No dealing desk", "Direct market access"].map((point) => (
                    <li key={point} className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85">
                      <CheckIcon />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <OrderRoute />
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 grid border-y border-white/10 md:grid-cols-3">
          {stpFeatures.map((feature, i) => (
            <li key={feature.title} className={`py-7 md:px-7 ${i > 0 ? "border-t border-white/10 md:border-t-0 md:border-l" : "md:pl-0"}`}>
              <Reveal delay={i * 80} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-ink">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {stpIconPaths[feature.title]}
                  </svg>
                </span>
                <span>
                  <h3 className="font-display text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{feature.text}</p>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Fast withdrawals ---------- */

// The live "award" artwork is the set of instant withdrawal methods.
const awards = [
  { src: "/images/award-1.webp", name: "Ethereum" },
  { src: "/images/award-2.webp", name: "USDT (Tether)" },
  { src: "/images/award-3.webp", name: "Mastercard" },
  { src: "/images/award-5.webp", name: "Visa" },
];

// Same figures as the AwardBand on the main home page.
const awardStats = [
  { value: "1,000", accent: "+", label: "CFD instruments across global markets" },
  { value: "0.0", accent: " pips", label: "Spreads starting from" },
  { value: "120", accent: "+", label: "Global currency pairs" },
  { value: "99.9", accent: "%", label: "Client satisfaction" },
];

export function Home2Awards() {
  return (
    <section className={lightBand}>
      <LightGrid />
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow tone="light">Award-winning broker</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-ink sm:text-[2.6rem]">
              Awarded For <Accent tone="light">Fastest Withdrawals Processing</Accent> in forex trading market easy deposit, instant access!
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              No delays, no confusion. Simple, straightforward, and quickest deposits &amp; withdrawals. Fund your trading account with a click via wire transfer or credit card.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {awards.map(({ src, name }) => (
                <li
                  key={src}
                  className="flex flex-col gap-5 rounded-2xl border border-line bg-surface-muted p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-700/30 hover:bg-white hover:shadow-[0_20px_40px_-28px_rgb(95_37_158/0.6)]"
                >
                  <span className="grid size-14 place-items-center rounded-xl bg-brand-950">
                    <Image src={src} alt="" width={56} height={56} className="h-auto max-h-9 w-auto max-w-11 object-contain" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">Fast withdrawals via</span>
                    <span className="mt-1 block font-display text-base font-semibold text-ink">{name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-line pt-10 lg:grid-cols-4">
          {awardStats.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col-reverse gap-2 pr-4 ${i > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""}`}>
              <dt className="text-sm leading-relaxed text-muted">{stat.label}</dt>
              <dd className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {stat.value}
                <span className="font-serif font-medium text-brand-700 italic">{stat.accent}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Why choose Pipze ---------- */

const whyIconPaths: Record<string, ReactNode> = {
  "Spreads Start from 0.0 Pips": <path d="M4 17 9 12l4 3 7-8M15 7h5v5" />,
  "Fast withdrawal and deposit": <path d="M7 7h11l-3-3M17 17H6l3 3" />,
  "Deep liquidity": <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,
  "Fast order execution": <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  "No Dealing Desk": <path d="M4 12h16M14 6l6 6-6 6" />,
  "Negative Balance Protection": <path d="M12 3 5 6v6c0 4 3 7.5 7 9 4-1.5 7-5 7-9V6zM9 12l2 2 4-4" />,
  "World-Class Customer Service": <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3z" />,
  "99.9% Client Satisfaction": <path d="m12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z" />,
};

// The two items whose titles carry a real figure get the feature tiles.
const whyFigures: Record<string, [string, string]> = {
  "Spreads Start from 0.0 Pips": ["0.0", "pips"],
  "99.9% Client Satisfaction": ["99.9", "%"],
};

export function Home2Why() {
  return (
    <section className={darkBand}>
      <DarkGlow />
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>Why Pipze</Eyebrow>
            <Title className="mt-5">
              Why Choose <Accent>Pipze</Accent>?
            </Title>
            <p className="mt-5 text-lg leading-relaxed text-white/70">Trade the world with a true STP broker.</p>
          </Reveal>
          <Reveal delay={120}>
            <PillLink href={links.register}>Open Live Account</PillLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {whyChoose.map((item, i) => {
            const figure = whyFigures[item.title];
            return (
              <li key={item.title} className={figure ? `sm:col-span-2 ${i === 0 ? "lg:row-span-2" : ""}` : ""}>
                <Reveal delay={(i % 4) * 70} className="h-full">
                  {figure ? (
                    <article
                      className={`relative isolate flex h-full min-h-64 flex-col overflow-hidden rounded-[1.6rem] p-7 sm:p-9 ${
                        i === 0 ? "bg-gold-400 text-ink" : "border border-white/10 bg-[linear-gradient(160deg,#5f259e,#22103a)] text-white"
                      }`}
                    >
                      <div aria-hidden className="absolute -right-16 -bottom-16 -z-10 size-64 rounded-full border-[28px] border-current opacity-[0.07]" />
                      <p className="font-display text-[5.5rem] leading-none font-semibold tracking-tighter sm:text-[7rem]">
                        {figure[0]}
                        <span className="font-serif text-4xl font-medium italic sm:text-5xl">{figure[1]}</span>
                      </p>
                      <h3 className="mt-auto pt-8 font-display text-2xl font-semibold">{item.title}</h3>
                      <p className={`mt-2 max-w-sm text-base leading-relaxed ${i === 0 ? "text-ink/75" : "text-white/70"}`}>{item.text}</p>
                    </article>
                  ) : (
                    <article className="group flex h-full flex-col rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:border-gold-400/40 hover:bg-white/[0.07]">
                      <span className="grid size-11 place-items-center rounded-full border border-gold-400/40 text-gold-400 transition group-hover:bg-gold-400 group-hover:text-ink">
                        <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          {whyIconPaths[item.title]}
                        </svg>
                      </span>
                      <h3 className="mt-8 font-display text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">{item.text}</p>
                    </article>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
