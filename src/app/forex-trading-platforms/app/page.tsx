import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { AppPhoneQuotesPanel } from "@/components/platform/AppPhoneQuotesPanel";
import { JourneySteps } from "@/components/platform/JourneySteps";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { appApk, appFaq, appHero, appJourney, appModern, appPremium, appWhy } from "@/content/platform-app";

export const metadata: Metadata = {
  title: "Pipze Trading App — The Power of Pipze, Now in Your Pocket | Pipze",
  description: appHero.text,
};

const premiumIcons = [
  "M3 3v18h18M7 15l4-4 3 3 5-6",
  "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4",
  "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
];

const modernIcons = [
  "M4 5h16v14H4zM8 9h8M8 13h5",
  "M3 7h18v12H3zM3 11h18M7 15h3",
  "M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0",
];

function LineIcon({ d, className = "size-6" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default function PipzeAppPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "Pipze App" }]}
          eyebrow={appHero.eyebrow}
          title={
            <>
              The Power of Pipze, <span className="text-brand-700">Now in Your Pocket.</span>
            </>
          }
          text={appHero.text}
          actions={<StoreBadges />}
          aside={
            <MarketDataProvider>
              <AppPhoneQuotesPanel />
            </MarketDataProvider>
          }
        />

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Pipze App"
            title={
              <>
                Why Trade on <span>Pipze App</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            {appWhy.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 80}
                className="flex flex-col overflow-hidden rounded-[32px] border border-line bg-surface-muted"
              >
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {item.title} <span className="text-brand-700">{item.accent}</span>
                  </h3>
                  {item.text.map((p) => (
                    <p key={p} className="mt-3 leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                </div>
                <div className={`mt-auto flex justify-center px-6 ${i === 0 ? "max-h-80 overflow-hidden" : "pb-6 sm:pb-8"}`}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className={i === 0 ? "h-auto w-48 sm:w-56" : "h-auto w-full max-w-xl"}
                  />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-5 rounded-[28px] bg-brand-700 p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-white/75">
                {appApk.size} <span aria-hidden className="mx-2 text-white/40">|</span> {appApk.downloads}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {appApk.chips.map((chip) => (
                  <li key={chip} className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
            <ButtonLink href={links.pipproApp} size="lg" className="shrink-0">
              {appApk.cta}
            </ButtonLink>
          </div>
        </Section>

        <Section tone="muted">
          <div className="flex flex-col items-center gap-6 text-center">
            <SectionHeading
              align="center"
              eyebrow="Get Started"
              title={
                <>
                  Pipze App <span>User Guide</span>
                </>
              }
            />
            <StoreBadges />
          </div>
          <JourneySteps steps={appJourney} />
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Premium Features"
            title={
              <>
                Everything You Need to <span>Trade Successfully</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {appPremium.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className="band-card group rounded-[24px] p-6 transition hover:-translate-y-1 sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-700 transition group-hover:bg-gold-300">
                  <LineIcon d={premiumIcons[i]} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow="Seamless Interface"
                title={
                  <>
                    Designed for the <span>Modern Trader</span>
                  </>
                }
              />
              <div className="mt-8 grid w-full gap-3">
                {appModern.map((item, i) => (
                  <div key={item.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-700 text-white">
                      <LineIcon d={modernIcons[i]} className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-ink">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <ButtonLink href="/forex-trading-platforms/demo-account" variant="outline" size="lg" className="mt-8">
                Try Demo Account
              </ButtonLink>
            </div>
            <Reveal variant="right" className="relative mx-auto w-full max-w-md">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-brand-700/10 blur-2xl" />
              <Image src="/images/platform/app/other.png" alt="Pipze App UI" width={678} height={694} className="h-auto w-full" />
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <div className="flex flex-col items-center gap-6 rounded-[32px] border border-line bg-surface-muted px-6 py-12 text-center sm:px-12">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Ready to Start <span className="text-brand-700">Trading?</span>
            </h2>
            <p className="max-w-xl text-muted">Join thousands of traders who trust Pipze for their mobile trading.</p>
            <StoreBadges />
          </div>
        </Section>

        <PlatformFaq items={appFaq} />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
