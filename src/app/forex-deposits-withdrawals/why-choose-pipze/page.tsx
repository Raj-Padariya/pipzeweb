import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { TrustFiguresPanel } from "@/components/inner/TrustFiguresPanel";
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

const img = (file: string) => `/images/funding/why-choose/${file}`;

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
          banner={img("funds-security-hero.webp")}
        />

        <Section tone="light" id="protecting-funds">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-700/10">
                <Image src={img("spread-calculate.webp")} alt="Spread Calculate" width={25} height={24} />
              </span>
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
                  className="flex gap-4 rounded-[22px] border border-line bg-white p-5 transition hover:border-brand-700/30 hover:shadow-lg hover:shadow-brand-700/5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700/8">
                    <Image src={img("check-list.webp")} alt="Check" width={32} height={28} className="h-5 w-auto" />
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
              className="mx-auto w-full max-w-lg overflow-hidden rounded-[28px] border border-brand-700/10 bg-linear-to-b from-brand-700/5 to-brand-700/15 px-6 pt-10 sm:px-10"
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
              <Image src={img("feature.webp")} alt="Featured In Logos" width={1259} height={1080} className="h-auto w-full" />
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal variant="left" className="mx-auto w-full max-w-xl">
              <Image src={img("devices.webp")} alt="Responsive Devices" width={742} height={376} className="h-auto w-full" />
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
                  <li key={d.name} className="flex min-h-12 items-center gap-2.5 rounded-xl border border-line bg-white px-4">
                    <Image src={img(d.file)} alt={d.name} width={d.width} height={d.height} className="h-6 w-auto" />
                    <span className="text-sm font-semibold text-ink">{d.name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line">
                <Image src={img("dollar.webp")} alt="Icon" width={31} height={31} className="size-6" />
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
