import Image from "next/image";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import type { DesktopMt5Content } from "@/content/platform-desktop-mt5";

type DesktopTerminalViewProps = {
  content: DesktopMt5Content;
  heroPanel: ReactNode;
};

export function DesktopTerminalView({ content, heroPanel }: DesktopTerminalViewProps) {
  const { why, analysis, journey, downloads } = content;

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: content.crumb }]}
          eyebrow={content.crumb}
          title={
            <>
              {content.heroTitle} <span className="text-brand-700">{content.heroAccent}</span>
            </>
          }
          text={content.heroText}
          actions={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={why.cta.href} size="lg">
                {why.cta.label}
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </div>
          }
          aside={heroPanel}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="relative mx-auto w-full max-w-lg">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-brand-700/10 blur-2xl" />
              <Image src={why.image.src} alt={why.image.alt} width={why.image.width} height={why.image.height} className="h-auto w-full" />
            </Reveal>
            <div className="flex flex-col items-start">
              <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{why.title}</h2>
              {why.intro.map((p) => (
                <p key={p} className="mt-4 text-muted">
                  {p}
                </p>
              ))}
              <ul className="mt-6 grid w-full gap-3 sm:grid-cols-2">
                {why.points.map((point) => (
                  <li key={point.text} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
                    <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-brand-700/8 text-brand-700">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <p className="text-sm leading-relaxed text-muted">
                      {point.title && <strong className="block font-display font-bold text-ink">{point.title}</strong>}
                      {point.text}
                    </p>
                  </li>
                ))}
              </ul>
              <ButtonLink href={why.cta.href} size="lg" className="mt-8">
                {why.cta.label}
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            eyebrow="Technical analysis"
            title={
              <>
                Discover next-level <span>technical analysis</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {analysis.map((card, i) => (
              <Reveal key={card.title} delay={i * 70} className="band-card group flex flex-col rounded-[24px] p-5 transition hover:-translate-y-1">
                <div className="grid h-36 place-items-center rounded-2xl bg-white">
                  <Image src={card.image.src} alt={card.image.alt} width={card.image.width} height={card.image.height} className="h-28 w-auto transition duration-500 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-ink">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{card.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <div className="overflow-hidden rounded-[32px] bg-brand-700 text-white">
            <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:p-14">
              <div className="flex flex-col items-start">
                <h2 className="font-display text-3xl font-bold sm:text-4xl">{journey.title}</h2>
                <p className="mt-4 text-white/80">{journey.text}</p>
                <ButtonLink href={links.register} size="lg" className="mt-8">
                  Open Live Account
                </ButtonLink>
              </div>
              <Reveal variant="right">
                <Image src={journey.image.src} alt={journey.image.alt} width={journey.image.width} height={journey.image.height} className="h-auto w-full rounded-2xl" />
              </Reveal>
            </div>
          </div>
        </Section>

        <Section tone="light" className="pt-2!">
          <h2 className="text-center font-display text-2xl font-bold text-ink sm:text-3xl">Download Pipze Trading Terminal Trading Platform</h2>
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {downloads.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-28 flex-col items-center justify-center gap-3 rounded-[22px] border border-line bg-white p-4 transition hover:-translate-y-1 hover:border-brand-700/30 hover:shadow-lg hover:shadow-brand-700/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-brand-700/8 transition group-hover:bg-gold-400/30">
                  {/* The live Android icon is white; darken it to match the other OS icons. */}
                  <Image src={d.icon.src} alt="" width={d.icon.width} height={d.icon.height} className={`h-6 w-auto ${d.label === "Android" ? "brightness-0" : ""}`} />
                </span>
                <span className="font-display text-sm font-bold text-ink">{d.label}</span>
              </a>
            ))}
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
