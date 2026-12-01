import Link from "next/link";
import type { CSSProperties } from "react";
import { links } from "@/content/site";
import { ArrowUpRight, DarkPill, Mark, TogglePill, container } from "./Home4Ui";

type PlatformIconName = "desktop" | "laptop" | "phone" | "android" | "globe";

function PlatformIcon({ name }: { name: PlatformIconName }) {
  const paths: Record<PlatformIconName, string> = {
    desktop: "M3 4h18v12H3zM8 20h8M12 16v4",
    laptop: "M5 5h14v10H5zM2 19h20",
    phone: "M8 2h8a1 1 0 011 1v18a1 1 0 01-1 1H8a1 1 0 01-1-1V3a1 1 0 011-1zM11 18h2",
    android: "M5 16V10a7 7 0 0114 0v6zM8 4l1.5 2.5M16 4l-1.5 2.5M9.5 11h.01M14.5 11h.01M5 19h14",
    globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z",
  };
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

const platforms: { label: string; icon: PlatformIconName; position: string; delay: string }[] = [
  { label: "Windows", icon: "desktop", position: "top-[14%] left-[7%]", delay: "0s" },
  { label: "macOS", icon: "laptop", position: "top-[10%] right-[9%]", delay: "-1.5s" },
  { label: "iOS", icon: "phone", position: "bottom-[16%] left-[12%]", delay: "-3s" },
  { label: "Android", icon: "android", position: "bottom-[12%] right-[8%]", delay: "-4.5s" },
  { label: "WebTrader", icon: "globe", position: "top-[44%] left-[2%] sm:left-[4%]", delay: "-2.2s" },
];

function PlatformsCard() {
  return (
    <Link
      href="/forex-trading-platforms/overview"
      className="group block overflow-hidden rounded-[28px] bg-[#f5f1fa] transition hover:bg-[#f0e9f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
    >
      <div className="relative h-56 sm:h-64">
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(rgb(95_37_158/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(95_37_158/0.06)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(circle_at_50%_50%,black,transparent_75%)]"
        />
        <svg aria-hidden viewBox="0 0 300 300" className="h4-spin absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 text-brand-700/20" fill="none" stroke="currentColor">
          <circle cx="150" cy="150" r="140" strokeDasharray="4 8" />
          <circle cx="150" cy="150" r="96" />
          <circle cx="150" cy="150" r="56" strokeDasharray="2 6" />
        </svg>
        <div className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[22px] bg-white shadow-[0_16px_34px_-14px_rgb(95_37_158/0.55)]">
          <span className="text-xl font-extrabold tracking-tight text-brand-700">MT5</span>
          <span className="text-[9px] font-semibold text-muted">MetaTrader 5</span>
        </div>
        {platforms.map((platform) => (
          <span
            key={platform.label}
            className={`h4-float absolute ${platform.position} flex items-center gap-1.5 rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink shadow-[0_10px_24px_-14px_rgb(20_8_34/0.5)] sm:px-3 sm:py-2 sm:text-xs`}
            style={{ animationDelay: platform.delay }}
          >
            <span className="text-brand-700">
              <PlatformIcon name={platform.icon} />
            </span>
            {platform.label}
          </span>
        ))}
      </div>
      <div className="px-6 pb-6">
        <h3 className="text-base font-semibold text-ink">MetaTrader 5 on every screen</h3>
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">Windows, macOS, iOS, Android and WebTrader: one account, every device.</p>
      </div>
    </Link>
  );
}

function SupportChatCard() {
  return (
    <div className="flex flex-col rounded-[28px] border border-line bg-[#faf8fd] p-4">
      <div className="space-y-3 rounded-[20px] bg-white p-3.5 shadow-[0_1px_0_rgb(22_11_38/0.04)]">
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-[10px] font-semibold text-muted">You</span>
          <p className="max-w-[90%] rounded-2xl rounded-tr-md bg-brand-700 px-3 py-2 text-[11px] leading-snug font-medium text-white">Can I trade gold from 0.01 lot?</p>
        </div>
        <div className="flex flex-col items-start gap-1.5">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-ink">
            <span className="flex size-4 items-center justify-center rounded-full bg-brand-700 text-[9px] leading-none font-extrabold text-white">p</span>
            Pipze Support
          </span>
          <p className="max-w-[92%] rounded-2xl rounded-tl-md border border-line px-3 py-2 text-[11px] leading-snug text-ink/80">
            Yes. XAUUSD and XAGUSD trade from 0.01 lot, with fast execution.
          </p>
          <span className="flex gap-1 pl-1" aria-hidden>
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h4-dot size-1.5 rounded-full bg-brand-400" style={{ animationDelay: `${dot * 0.15}s` }} />
            ))}
          </span>
        </div>
      </div>
      <h3 className="mt-5 px-1 text-base font-semibold text-ink">24/7 expert support</h3>
      <p className="mt-1.5 px-1 pb-1 text-sm leading-relaxed text-muted">Our support team is available around the clock to assist you instantly.</p>
    </div>
  );
}

const channels = [
  {
    label: "Chat with Pipze on WhatsApp",
    href: links.whatsapp,
    external: true,
    position: "top-1 left-[12%]",
    path: "M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-4-1.1zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-1.9-.9-.8.9c-1-.4-1.9-1.3-2.3-2.3l.9-.8-.9-1.9z",
  },
  {
    label: "Call Pipze",
    href: links.phone,
    external: false,
    position: "top-1 right-[12%]",
    path: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  },
  {
    label: "Email Pipze support",
    href: links.email,
    external: true,
    position: "bottom-0 left-1/2 -translate-x-1/2",
    path: "M3 6h18v12H3zM3 7l9 6 9-6",
  },
];

function ChannelsCard() {
  return (
    <div className="flex flex-1 flex-col rounded-[28px] bg-brand-950 p-5 text-white">
      <h3 className="text-base font-semibold text-white">Reach us your way</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/65">WhatsApp, phone or email: talk to a real person whenever you need help.</p>
      <div className="relative mx-auto mt-5 h-40 w-full max-w-[15rem] lg:mt-auto">
        <svg aria-hidden viewBox="0 0 240 160" preserveAspectRatio="none" className="absolute inset-0 size-full text-white/15" fill="none" stroke="currentColor" strokeDasharray="3 5">
          <path d="M50 22 L120 80 L190 22 M120 80 L120 138" />
        </svg>
        <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-400 text-xl leading-none font-extrabold text-brand-950 shadow-[0_0_0_8px_rgb(253_206_42/0.15)]">
          p
        </span>
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            aria-label={channel.label}
            {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`absolute ${channel.position} flex size-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400`}
          >
            <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={channel.path} />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

function CryptoCard() {
  return (
    <div className="rounded-[28px] bg-[#ece1fa] p-5">
      <h3 className="text-base font-semibold text-ink">Crypto, open 24/7</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink/70">Trade Bitcoin, Ethereum and more, every day of the week.</p>
      <div className="mt-5 rounded-[20px] bg-white p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span className="text-muted">Market hours</span>
          <span className="flex items-center gap-1.5 text-emerald-600">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/70" />
              <span className="relative size-1.5 rounded-full bg-emerald-500" />
            </span>
            Always open
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {weekDays.map((day, index) => (
            <div key={index} className="flex flex-col items-center gap-1.5">
              <span className="h-12 w-full rounded-lg bg-gradient-to-t from-brand-700 to-brand-400" style={{ opacity: 0.55 + index * 0.065 }} />
              <span className="text-[10px] font-semibold text-muted">{day}</span>
            </div>
          ))}
        </div>
        <div className="h4-shimmer mt-3 h-2 w-3/4 rounded-full" />
      </div>
    </div>
  );
}

function SatisfactionCard() {
  return (
    <div className="flex flex-1 flex-col rounded-[28px] bg-gold-400 p-5 text-ink">
      <div className="relative mx-auto mt-1 size-36">
        <svg viewBox="0 0 36 36" className="size-full -rotate-90" aria-hidden>
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgb(22 11 38 / 0.12)" strokeWidth="2.6" />
          <circle
            cx="18"
            cy="18"
            r="15.5"
            fill="none"
            stroke="#160b26"
            strokeWidth="2.6"
            pathLength={100}
            className="h4-ring"
            style={{ "--h4-to": 0.1 } as CSSProperties}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold tracking-tight">99.9%</span>
          <span className="text-[9px] font-bold tracking-[0.14em] uppercase">Satisfaction</span>
        </div>
      </div>
      <h3 className="mt-auto pt-5 text-base font-semibold">Trusted by thousands of traders</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink/75">99.9% client satisfaction for reliability and performance.</p>
    </div>
  );
}

export function Home4Experience() {
  return (
    <section className="bg-white py-20 text-ink lg:py-28">
      <div className={`${container} grid gap-4 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]`}>
        <div className="flex flex-col gap-10 md:col-span-2 lg:col-span-1 lg:pr-6">
          <div>
            <h2 className="font-display text-[2.2rem] leading-[1.22] font-medium tracking-tight sm:text-5xl lg:text-[3.1rem]">
              Built for a <Mark onView>high-quality</Mark> <Mark onView>trading</Mark> experience
              <TogglePill icon="arrow" />
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              No dealing desk, deep liquidity and fast order execution, so every order reaches the market with minimal slippage and latency.
            </p>
          </div>
          <PlatformsCard />
        </div>
        <div className="flex flex-col gap-4">
          <SupportChatCard />
          <ChannelsCard />
        </div>
        <div className="flex flex-col gap-4">
          <CryptoCard />
          <SatisfactionCard />
        </div>
      </div>
    </section>
  );
}

export function Home4Statement() {
  return (
    <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,17rem)_1fr] lg:items-end lg:gap-16`}>
      <div className="order-2 lg:order-1">
        <p className="text-sm leading-relaxed text-muted">
          From sign-up to your first trade, every step stays simple: quick account opening, an extensive choice of deposit methods and spreads starting as low as 0.0.
        </p>
        <div className="mt-6">
          <DarkPill href={links.register} external>
            Get started
          </DarkPill>
        </div>
      </div>
      <h2 className="order-1 font-display text-[2.2rem] leading-[1.24] font-medium tracking-tight sm:text-5xl lg:order-2 lg:text-[3.5rem]">
        <Mark onView>Redefining</Mark> access to global markets, <Mark onView>one trade</Mark> at a time
        <TogglePill icon="eye" />
      </h2>
    </div>
  );
}

export function Home4Cta() {
  return (
    <section className="bg-white pt-4 pb-20 lg:pb-28">
      <div className={container}>
        <div className="relative isolate overflow-hidden rounded-[32px] bg-brand-700 px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <svg aria-hidden viewBox="0 0 400 400" className="h4-spin-rev absolute -top-32 -right-28 -z-10 size-[26rem] text-white/12" fill="none" stroke="currentColor">
            <circle cx="200" cy="200" r="190" strokeDasharray="4 10" />
            <circle cx="200" cy="200" r="140" />
            <circle cx="200" cy="200" r="90" strokeDasharray="2 8" />
          </svg>
          <div aria-hidden className="absolute -bottom-40 -left-20 -z-10 size-96 rounded-full bg-gold-400/25 blur-3xl" />
          <h2 className="max-w-3xl font-display text-[2rem] leading-[1.25] font-medium tracking-tight text-white sm:text-5xl">
            Take control of your trading with a <Mark onView>true STP</Mark> broker today
          </h2>
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Open a live account in minutes, or practise risk-free on a free demo account first.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={links.register}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-gold-400 px-6 text-sm font-semibold text-ink transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Open live account
                <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition hover:bg-white hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact us
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
