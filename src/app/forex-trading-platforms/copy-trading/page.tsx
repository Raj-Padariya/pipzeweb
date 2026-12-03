import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { CopyIcon } from "@/components/platform/CopyIcon";
import { CopyTraderHeroCard } from "@/components/platform/CopyTraderHeroCard";
import { TradersLeaderboard } from "@/components/platform/TradersLeaderboard";
import { CopyEarningsCalculator } from "@/components/platform/CopyEarningsCalculator";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { ArtPanel, FloatChip, Glyph, MiniCandles, PhoneMock } from "@/components/platform/PlatformArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import {
  copyApp,
  copyFaq,
  copyFeatures,
  copyHero,
  copyRiskWarning,
  copySteps,
  masterProgram,
  masterTraders,
} from "@/content/platform-copy-trading";

export const metadata: Metadata = {
  title: "Copy Trading — Copy, Trade, and Earn in One Tap | Pipze",
  description: copyHero.text,
};

const audienceTabs = [
  { href: "#top-traders", label: "Copy Top Traders", icon: "person" as const },
  { href: "#master-trader", label: "Earn as Master Trader", icon: "trophy" as const },
];

export default function CopyTradingPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "Copy Trading" }]}
          eyebrow={copyHero.badge}
          title={
            <>
              Copy, Trade, and Earn in <span className="text-brand-700">One Tap</span>
            </>
          }
          text={
            <>
              {copyHero.text}
              <span className="mt-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                <span className="text-muted">I want to:</span>
                {audienceTabs.map((tab) => (
                  <a
                    key={tab.href}
                    href={tab.href}
                    className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-white px-3.5 transition hover:border-brand-700/40 hover:text-brand-700"
                  >
                    <CopyIcon name={tab.icon} className="size-4 text-brand-700" />
                    {tab.label}
                  </a>
                ))}
              </span>
            </>
          }
          actions={
            <div className="flex flex-col items-start gap-5">
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={links.register} size="lg">
                  Start Copy Trading Now
                </ButtonLink>
                <ButtonLink href="#how-it-works" variant="outline" size="lg">
                  How It Works
                </ButtonLink>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink">
                {copyHero.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <CopyIcon name="checkCircle" className="size-4 text-emerald-600" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          }
          aside={<CopyTraderHeroCard trader={masterTraders[0]} registerHref={links.register} />}
        />

        <Section tone="light" id="how-it-works">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="How It Works"
                title={
                  <>
                    Start Earning in <span>3 Simple Steps</span>
                  </>
                }
                text="No charts, no analysis, no stress. Just pick a master trader and watch your portfolio grow."
              />
              <ol className="mt-10 grid gap-4">
                {copySteps.map((step, i) => (
                  <li key={step.title} className="group relative flex gap-5 rounded-[1.75rem] bg-white p-5 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] transition hover:-translate-y-1 hover:ring-brand-400/70 sm:p-6">
                    <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-700 text-white">
                      <CopyIcon name={step.icon} className="size-6" />
                      <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-gold-400 text-xs font-bold text-ink ring-2 ring-white">{i + 1}</span>
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-md">
              <ArtPanel id="copy-steps" glyph="users" className="p-8 sm:p-10">
                <div role="img" aria-label="Copy a master trader's positions" className="theme-light relative grid gap-3">
                  <div className="rounded-[1.25rem] bg-white p-4 text-ink shadow-[0_24px_40px_-20px_rgb(20_6_40/0.7)]">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-full bg-gold-400 font-display text-sm font-bold text-brand-950">MT</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold">Master trader</p>
                        <p className="text-xs text-muted">Strategy provider</p>
                      </div>
                      <span className="rounded-full bg-brand-700 px-3 py-1 text-xs font-bold text-white">Copy</span>
                    </div>
                    <div className="mt-3 rounded-xl bg-surface-muted p-2">
                      <MiniCandles count={18} seed={12} line className="h-20 w-full" />
                    </div>
                  </div>
                  <div className="mx-auto h-8 w-0.5 rounded-full bg-gradient-to-b from-gold-400 to-white/40" />
                  <div className="rounded-[1.25rem] bg-white p-4 text-ink shadow-[0_24px_40px_-20px_rgb(20_6_40/0.7)]">
                    <p className="text-xs font-bold tracking-wide text-muted uppercase">Your account</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <span className="rounded-lg bg-emerald-500/10 px-2 py-1.5 text-xs font-bold text-emerald-700">Buy XAUUSD</span>
                      <span className="rounded-lg bg-rose-500/10 px-2 py-1.5 text-xs font-bold text-rose-700">Sell EURUSD</span>
                    </div>
                  </div>
                  <FloatChip glyph="swap" label="Auto-copied" className="absolute -top-4 -right-4" />
                </div>
              </ArtPanel>
            </Reveal>
          </div>
        </Section>

        <Section tone="muted" id="top-traders">
          <SectionHeading
            align="center"
            eyebrow="Master Traders Leaderboard"
            title={
              <>
                Follow the <span>Top Performers</span>
              </>
            }
            text="Verified, transparent track records. Sort and filter to find your perfect match."
          />
          <TradersLeaderboard traders={masterTraders} registerHref={links.register} />
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Why Pipze Copy Trading"
            title={
              <>
                Built for Beginners & <span>Pros</span>
              </>
            }
            text="Everything you need to trade smarter, none of the complexity."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copyFeatures.map((feature, i) => (
              <Reveal
                key={feature.title}
                delay={(i % 4) * 60}
                className="band-card group p-6 transition hover:-translate-y-1"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-700 transition group-hover:bg-gold-300">
                  <CopyIcon name={feature.icon} className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="Earnings Estimate"
            title={
              <>
                Calculate Your <span>Potential Earnings</span>
              </>
            }
            text="See how much you could earn by copying top traders. Past performance doesn't guarantee future results."
          />
          <CopyEarningsCalculator registerHref={links.register} />
        </Section>

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow="Mobile App"
                title={
                  <>
                    Trade on the Go with <span>Pipze App</span>
                  </>
                }
                text={copyApp.text}
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {copyApp.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-sm font-semibold text-ink">
                    <CopyIcon name="checkCircle" className="size-5 shrink-0 text-brand-700" />
                    {point}
                  </li>
                ))}
              </ul>
              <StoreBadges className="mt-8" />
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-xs">
              <ArtPanel id="copy-app" glyph="swap" tone="gold" className="px-8 pt-10 pb-8">
                <PhoneMock className="mx-auto w-52 motion-safe:animate-[float_6s_ease-in-out_infinite]">
                  <div role="img" aria-label="Pipze Copy Trading App" className="grid gap-2 p-3">
                    <p className="text-[11px] font-bold">Copy Trading</p>
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="rounded-xl bg-surface-muted p-2">
                        <div className="flex items-center gap-2">
                          <span className={`grid size-6 place-items-center rounded-full ${i === 0 ? "bg-gold-400 text-brand-950" : "bg-brand-700 text-white"}`}>
                            <Glyph name="user" className="size-3" />
                          </span>
                          <span aria-hidden className="h-1.5 flex-1 rounded-full bg-brand-300/60" />
                          <span className="rounded-full bg-brand-700 px-1.5 py-0.5 text-[8px] font-bold text-white">Copy</span>
                        </div>
                        <MiniCandles count={12} seed={i + 3} line className="mt-1.5 h-8 w-full" />
                      </div>
                    ))}
                  </div>
                </PhoneMock>
              </ArtPanel>
            </Reveal>
          </div>
        </Section>

        <Section tone="muted" id="master-trader">
          <div className="grid gap-10 rounded-[2rem] bg-white p-6 ring-1 ring-brand-300/40 sm:p-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14 lg:p-14">
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow="For Pro Traders"
                title={
                  <>
                    Already a Pro? <span>Earn From Your Skills</span>
                  </>
                }
                text={masterProgram.text}
              />
              <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
                {masterProgram.benefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-3 rounded-2xl bg-surface-muted p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700 text-white">
                      <CopyIcon name={benefit.icon} className="size-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-ink">{benefit.title}</p>
                      <p className="mt-0.5 text-sm text-muted">{benefit.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <ButtonLink href={masterProgram.href} size="lg" className="mt-8">
                Become a Master Trader
              </ButtonLink>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {masterProgram.stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={i * 70}
                  className={`rounded-[1.75rem] p-5 sm:p-6 ${i === 0 ? "bg-gold-400 text-brand-950" : "bg-white text-ink ring-1 ring-brand-300/40"}`}
                >
                  <p className={`font-display text-2xl font-bold sm:text-3xl ${i === 2 ? "text-emerald-700" : ""}`}>{stat.value}</p>
                  <p className={`mt-2 text-sm ${i === 0 ? "text-brand-950/75" : "text-muted"}`}>{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <PlatformFaq
          items={copyFaq}
          title={
            <>
              Copy Trading <span>FAQs</span>
            </>
          }
        />

        <Section tone="light">
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.12)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Ready to Start <span className="text-gold-400">Copy Trading?</span>
              </h2>
              <p className="mt-4 text-white/80">Join 50,000+ traders earning passive income on Pipze. Start in under 2 minutes.</p>
              <ButtonLink href={links.register} size="lg" className="mt-8">
                Open Live Account
              </ButtonLink>
            </div>
          </div>
          <div className="mt-6 flex gap-4 rounded-[24px] border border-amber-200 bg-amber-50 p-5 sm:p-6">
            <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
              <CopyIcon name="shield" className="size-5" />
            </span>
            <div>
              <p className="font-display font-bold text-ink">Risk Warning</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/80">
                {copyRiskWarning}{" "}
                <a href={links.riskDisclosure} className="font-semibold text-brand-700 underline underline-offset-2">
                  Risk Disclosure
                </a>{" "}
                and{" "}
                <a href={links.legalDocuments} className="font-semibold text-brand-700 underline underline-offset-2">
                  Terms &amp; Conditions
                </a>{" "}
                before trading.
              </p>
            </div>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
