import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { DemoBalanceSimulator } from "@/components/platform/DemoBalanceSimulator";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { demoFaq, demoHero, demoInstruments, demoWhatIs, demoWhy } from "@/content/platform-demo-account";

export const metadata: Metadata = {
  title: "Demo Account — Practise with $100,000 Virtual Funds | Pipze",
  description: demoHero.text,
};

export default function DemoAccountPlatformPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "Demo Account" }]}
          eyebrow="Risk-free practice"
          title={
            <>
              Demo <span className="text-brand-700">Account</span>
            </>
          }
          text={demoHero.text}
          actions={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={links.register} size="lg">
                Trade Now
              </ButtonLink>
              <ButtonLink href="/forex-trading-platforms/overview" variant="outline" size="lg">
                Explore Platforms
              </ButtonLink>
            </div>
          }
          aside={
            <MarketDataProvider>
              <DemoBalanceSimulator />
            </MarketDataProvider>
          }
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="relative mx-auto w-full max-w-lg">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-brand-700/10 blur-2xl" />
              <Image src={demoWhatIs.image.src} alt={demoWhatIs.image.alt} width={demoWhatIs.image.width} height={demoWhatIs.image.height} className="h-auto w-full" />
            </Reveal>
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow="Demo trading"
                title={
                  <>
                    What is <span>Demo Trading?</span>
                  </>
                }
              />
              <div className="mt-6 space-y-4 text-muted">
                {demoWhatIs.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ButtonLink href={links.register} size="lg" className="mt-8">
                Trade Now
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            eyebrow="Why demo"
            title={
              <>
                Why Trade <span>Demo?</span>
              </>
            }
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <Reveal variant="left" className="lg:sticky lg:top-28">
              <Image src={demoWhy.image.src} alt={demoWhy.image.alt} width={demoWhy.image.width} height={demoWhy.image.height} className="h-auto w-full rounded-[28px]" />
            </Reveal>
            <div className="grid gap-4">
              {demoWhy.points.map((point, i) => (
                <Reveal key={point.title} delay={i * 80} className="band-card rounded-[24px] p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-700 font-display text-sm font-bold text-white">{i + 1}</span>
                    <h3 className="font-display text-lg font-bold text-ink">{point.title}</h3>
                  </div>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                    {point.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="light">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Demo Trade With <span className="text-brand-700">These Instruments</span>
            </h2>
            <p className="mt-4 text-muted">{demoInstruments.text}</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {demoInstruments.items.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 60}
                className="group flex flex-col items-center gap-3 rounded-[24px] border border-line bg-white p-5 text-center transition hover:-translate-y-1 hover:border-brand-700/30 hover:shadow-lg hover:shadow-brand-700/5"
              >
                <span className="grid size-24 place-items-center rounded-2xl bg-surface-muted transition group-hover:bg-gold-400/20">
                  <Image src={item.src} alt="" width={item.width} height={item.height} className="h-16 w-auto" />
                </span>
                <span className="font-display text-sm font-bold text-ink">{item.label}</span>
              </Reveal>
            ))}
          </div>
        </Section>

        <PlatformFaq items={demoFaq} />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
