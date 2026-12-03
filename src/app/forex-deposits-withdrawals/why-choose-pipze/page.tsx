import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { TrustFiguresPanel } from "@/components/inner/TrustFiguresPanel";
import { Chip, ScenePanel, Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { featuredIn, powerfulTrading, protectingFunds, responsiveExperience } from "@/content/funding-why-choose";

export const metadata: Metadata = {
  title: "Why Choose Pipze | Pipze",
  description: "CIMA regulated, segregated funds with top-tier banks, 2,100+ assets and a fully responsive trading experience.",
};

// Trophy on a gold panel, ringed by the stars and the recognition named in the copy.
const featuredScene = (
  <ScenePanel id="wc-featured" glyph="award" tone="gold" className="aspect-square w-full">
    <div className="flex gap-1.5 text-brand-950">
      {Array.from({ length: 5 }, (_, i) => (
        <Glyph key={i} name="star" className="size-5 fill-current" />
      ))}
    </div>
    <span className="mt-5 grid size-32 place-items-center rounded-full bg-brand-950 text-gold-400 shadow-[0_30px_50px_-20px_rgb(20_6_40/0.8)] ring-8 ring-white/40">
      <Glyph name="trophy" className="size-16" strokeWidth={1.5} />
    </span>
    <div className="mt-6 flex flex-wrap justify-center gap-2">
      <Chip glyph="users">Industry experts</Chip>
      <Chip glyph="megaphone">Influencers</Chip>
    </div>
  </ScenePanel>
);

// Desktop, laptop, tablet and phone lined up on one stage.
const devicesScene = (
  <ScenePanel id="wc-devices" glyph="desktop" className="aspect-[1.6] w-full">
    <div className="flex items-end justify-center gap-3 sm:gap-4">
      {[
        { glyph: "desktop" as const, box: "size-28 sm:size-32" },
        { glyph: "laptop" as const, box: "size-24 sm:size-28" },
        { glyph: "browser" as const, box: "size-20 sm:size-24" },
        { glyph: "phone" as const, box: "size-14 sm:size-16" },
      ].map((d) => (
        <span key={d.glyph} className={`grid place-items-center rounded-[1.25rem] bg-white text-brand-700 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.8)] ${d.box}`}>
          <Glyph name={d.glyph} className="size-3/5" strokeWidth={1.5} />
        </span>
      ))}
    </div>
    <Chip glyph="globe" className="mt-6">Desktop · Mobile · Tablet</Chip>
  </ScenePanel>
);

export default function WhyChoosePipzePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }, { label: "Why Choose Pipze" }]}
          eyebrow="Trading Support"
          title={
            <>
              Why Choose <span>Pipze</span>
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="#protecting-funds" variant="outline" size="lg">
                Corporate Journey
              </ButtonLink>
            </>
          }
          aside={<TrustFiguresPanel />}
        />

        <Section tone="light" id="protecting-funds">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Tile glyph="shield" size="lg" />
              <div className="mt-6">
                <SectionHeading
                  align="left"
                  eyebrow={protectingFunds.eyebrow}
                  title={
                    <>
                      Protecting your funds is <span>our priority</span>
                    </>
                  }
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {protectingFunds.points.map((point, i) => (
                <Reveal
                  key={point}
                  delay={i * 70}
                  className={`flex gap-4 p-5 transition hover:-translate-y-1 ${lightCard}`}
                >
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                    <Glyph name="check" className="size-5" strokeWidth={2.4} />
                  </span>
                  <p className="text-sm leading-relaxed text-ink">{point}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal
              variant="left"
              className={`mx-auto w-full max-w-lg overflow-hidden rounded-[1.75rem] px-6 pt-10 shadow-[0_30px_60px_-30px_rgb(61_23_102/0.6)] sm:px-10 ${purpleFill}`}
            >
              <Image
                src="/images/markets/shared/footer-cta-mockup.png"
                alt="Pipze app on two phones"
                width={652}
                height={424}
                className="block h-auto w-full drop-shadow-xl"
              />
            </Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="2.100+ assets"
                title={
                  <>
                    Powerful <span>Trading</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {powerfulTrading.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
              <div className="mt-8">
                <ButtonLink href="/forex-trading/instruments" variant="outline" size="lg">
                  Explore instruments
                </ButtonLink>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Recognition"
                title={
                  <>
                    Featured <span>In</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {featuredIn.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-lg">
              {featuredScene}
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal variant="left" className="mx-auto w-full max-w-xl">
              {devicesScene}
            </Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Desktop · Mobile · Tablet"
                title={
                  <>
                    A Fully Responsive <span>Trading Experience</span>
                  </>
                }
                text={responsiveExperience.text}
              />
              <ul className="mt-8 flex flex-wrap gap-3">
                {responsiveExperience.devices.map((d) => (
                  <li key={d.name} className="flex min-h-12 items-center gap-2.5 rounded-full bg-white py-1.5 pr-5 pl-1.5 ring-1 ring-brand-300/40">
                    <Tile glyph={d.glyph} size="sm" />
                    <span className="text-sm font-semibold text-ink">{d.name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-gold-400 py-1.5 pr-4 pl-1.5 text-sm font-semibold text-brand-950">
                <span aria-hidden className="grid size-7 place-items-center rounded-full bg-brand-950 text-gold-400">
                  <Glyph name="coins" className="size-4" />
                </span>
                Powerful Trading
              </div>
            </div>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
