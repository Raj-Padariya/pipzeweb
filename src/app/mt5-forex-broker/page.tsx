import type { Metadata } from "next";
import { AppScreen, ArtPanel, FloatChip, PhoneMock, ScreenMock, TerminalScreen } from "@/components/platform/PlatformArt";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Mt4Mt5TogglePanel } from "@/components/platform/Mt4Mt5TogglePanel";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { mt4VsMt5, mt5BrokerFaq, mt5BrokerHero, mt5BuiltFor, mt5Devices, mt5Stats, mt5Transfer, mt5Vps, whyMt5 } from "@/content/platform-mt5-broker";

export const metadata: Metadata = {
  title: "Powered by Pipze — Trade Smarter with MT5 | Pipze",
  description: mt5BrokerHero.text,
};

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="size-3.5" aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DeviceIcon({ kind }: { kind: "desktop" | "web" | "mobile" }) {
  const paths = {
    desktop: "M3 5h18v11H3zM8 20h8M12 16v4",
    web: "M3 6h18v13H3zM3 10h18M7 8h.01M10 8h.01",
    mobile: "M7 3h10v18H7zM11 18h2",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-6" aria-hidden>
      <path d={paths[kind]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Mt5ForexBrokerPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "MT5 Forex Broker" }]}
          eyebrow={mt5BrokerHero.eyebrow}
          title={
            <>
              Powered by Pipze — <span className="text-brand-700">Trade Smarter with MT5</span>
            </>
          }
          text={mt5BrokerHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="/forex-trading-platforms/demo-account" variant="outline" size="lg">
                Try Demo Account
              </ButtonLink>
            </>
          }
          aside={<Mt4Mt5TogglePanel rows={mt4VsMt5} />}
        />

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="MT5 & Forex Market: Key Statistics"
            title={
              <>
                Global Adoption & <span>Market Reach</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mt5Stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 70} className="rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] transition hover:-translate-y-1 hover:ring-brand-400/70">
                <p className="font-display text-3xl font-bold text-brand-700">{stat.value}</p>
                <p className="mt-3 font-semibold text-ink">{stat.label}</p>
                <p className="mt-1 inline-flex rounded-full bg-gold-400/20 px-2.5 py-0.5 text-xs font-semibold text-ink">{stat.note}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Key Functions"
                title={
                  <>
                    Built for <span>Professional Traders</span>
                  </>
                }
                text={mt5BuiltFor.text}
              />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {mt5BuiltFor.points.map((point, i) => (
                  <Reveal key={point} delay={i * 50} className="band-card flex items-center gap-3 rounded-2xl px-4 py-3.5">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-700 text-white">
                      <Check />
                    </span>
                    <span className="text-sm font-semibold text-ink">{point}</span>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-lg">
              <ArtPanel id="mt5-features" glyph="desktop" className="p-6 sm:p-10">
                <div role="img" aria-label="MT5 Features" className="relative">
                  <ScreenMock kind="desktop" title="Pipze MetaTrader 5">
                    <TerminalScreen symbol="XAUUSD" seed={4} />
                  </ScreenMock>
                  <FloatChip glyph="layers" label="Advanced charting" className="absolute -top-3 -left-2 sm:-left-6" />
                </div>
              </ArtPanel>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Comparison"
            title={
              <>
                MT4 vs MT5: <span>Platform Comparison</span>
              </>
            }
            text="While MT4 remains widely used, MT5 is objectively the more powerful, future-proof platform."
          />
          <Reveal className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead>
                <tr className="bg-surface-muted">
                  <th scope="col" className="px-5 py-4 font-semibold text-muted sm:px-7">Feature</th>
                  <th scope="col" className="px-5 py-4 font-semibold text-ink sm:px-7">MetaTrader 4</th>
                  <th scope="col" className="bg-brand-700 px-5 py-4 font-semibold text-white sm:px-7">MetaTrader 5</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {mt4VsMt5.map((row) => (
                  <tr key={row.feature} className="transition hover:bg-surface-muted/60">
                    <th scope="row" className="px-5 py-4 font-semibold text-ink sm:px-7">{row.feature}</th>
                    <td className="px-5 py-4 text-muted sm:px-7">{row.mt4}</td>
                    <td className="bg-brand-700/5 px-5 py-4 font-semibold text-brand-700 sm:px-7">{row.mt5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="mx-auto w-full max-w-md">
              <ArtPanel id="mt5-why" glyph="rocket" tone="gold" className="p-6 sm:p-8">
                <div role="img" aria-label="Why Choose MT5" className="relative grid gap-4">
                  <ScreenMock kind="browser" title="MT5 · Multi-asset">
                    <AppScreen kind="positions" wide />
                  </ScreenMock>
                  <FloatChip glyph="bolt" label="Faster execution" className="absolute -bottom-3 -left-2" />
                </div>
              </ArtPanel>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Why MT5"
                title={
                  <>
                    Why You Should Choose MetaTrader MT5 with <span>Pipze</span>
                  </>
                }
              />
              <p className="mt-5 font-semibold text-ink">{whyMt5.lead}</p>
              <p className="mt-2 leading-relaxed text-muted">{whyMt5.text}</p>
              <div className="mt-8 grid gap-3">
                {whyMt5.points.map((point, i) => (
                  <Reveal key={point.title} delay={i * 70} className="flex gap-4 rounded-[1.75rem] bg-white p-5 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-400 font-display font-bold text-brand-950">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink">{point.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{point.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Platforms"
            title={
              <>
                MetaTrader 5 — Available on <span>Every Platform</span>
              </>
            }
            text="Trade your way, on the device of your choice."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Reveal className="flex flex-col items-start rounded-[1.75rem] bg-white p-7 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-700/8 text-brand-700">
                <DeviceIcon kind="desktop" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{mt5Devices.desktop.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{mt5Devices.desktop.text}</p>
              <ButtonLink href={links.mt5Windows} className="mt-6">
                {mt5Devices.desktop.cta}
              </ButtonLink>
            </Reveal>
            <Reveal delay={80} className="flex flex-col items-start rounded-[1.75rem] bg-white p-7 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-700/8 text-brand-700">
                <DeviceIcon kind="web" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{mt5Devices.web.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{mt5Devices.web.text}</p>
              <ButtonLink href={links.webTrader} variant="outline" className="mt-6">
                {mt5Devices.web.cta}
              </ButtonLink>
            </Reveal>
            <Reveal delay={160} className="flex flex-col items-start rounded-[1.75rem] bg-white p-7 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-700/8 text-brand-700">
                <DeviceIcon kind="mobile" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink">{mt5Devices.mobile.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{mt5Devices.mobile.text}</p>
              <StoreBadges className="mt-6" googleHref="/forex-trading-platforms/android" appleHref="/forex-trading-platforms/ios" />
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 overflow-hidden rounded-[2rem] bg-white p-6 ring-1 ring-brand-300/40 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:p-14">
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow={mt5Vps.eyebrow}
                title={
                  <>
                    MT5 VPS Hosting <span>Powered by Pipze</span>
                  </>
                }
              />
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
                <span aria-hidden className="size-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
                {mt5Vps.badge}
              </p>
              <p className="mt-4 leading-relaxed text-muted">{mt5Vps.text}</p>
              <ul className="mt-6 grid gap-3">
                {mt5Vps.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 font-semibold text-ink">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-700 text-white">
                      <Check />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <ButtonLink href={links.register} size="lg" className="mt-8">
                Apply for VPS Access
              </ButtonLink>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-sm">
              <ArtPanel id="mt5-vps" glyph="server" className="px-8 pt-10 pb-8">
                <div role="img" aria-label="VPS Hosting" className="relative">
                  <PhoneMock className="mx-auto w-48">
                    <AppScreen kind="positions" />
                  </PhoneMock>
                  <FloatChip glyph="server" label="VPS online" sub="24/7 uptime" className="absolute top-10 -left-6" />
                </div>
              </ArtPanel>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Switch to Pipze"
            title={
              <>
                How to Transfer Your MT5 Account to <span>Pipze</span>
              </>
            }
            text={mt5Transfer.text}
          />
          <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <span aria-hidden className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-[linear-gradient(90deg,transparent,rgb(95_37_158/0.35),transparent)] lg:block" />
            {mt5Transfer.steps.map((step, i) => (
              <li key={step.title} className="relative flex flex-col items-start rounded-[1.75rem] bg-white p-5 ring-1 ring-brand-300/40 lg:items-center lg:text-center">
                <span className="grid size-10 place-items-center rounded-full bg-gold-400 font-display font-bold text-brand-950 ring-4 ring-white">{i + 1}</span>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <PlatformFaq
          items={mt5BrokerFaq}
          title={
            <>
              MetaTrader 5 <span>FAQs</span>
            </>
          }
        />
        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
