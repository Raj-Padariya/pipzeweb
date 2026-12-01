import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { SecurityScanPanel } from "@/components/inner/SecurityScanPanel";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { accountLayers, fundsSecurityIntro, secureTransfers, transactionLayers, type SecurityLayer } from "@/content/funding-funds-security";

export const metadata: Metadata = {
  title: "Funds Security | Pipze",
  description: "Segregated accounts, SSL encryption, account verification, secure withdrawal rules, 3D Secure and 24/7 monitoring.",
};

const img = (file: string) => `/images/funding/funds-security/${file}`;

function LayerRows({ layers, startIndex }: { layers: SecurityLayer[]; startIndex: number }) {
  return (
    <div className="space-y-20 lg:space-y-24">
      {layers.map((layer, i) => {
        const imageFirst = i % 2 === 1;
        return (
          <article key={layer.id} id={layer.id} className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal variant={imageFirst ? "left" : "right"} className={`relative mx-auto w-full max-w-md ${imageFirst ? "" : "lg:order-2"}`}>
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-gradient-to-br from-brand-700/15 to-gold-400/20 blur-3xl" />
              <Image src={img(layer.image.file)} alt={layer.image.alt} width={layer.image.width} height={layer.image.height} className="h-auto w-full" />
            </Reveal>
            <Reveal>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-700 uppercase">
                Layer {String(startIndex + i + 1).padStart(2, "0")} / 06
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">{layer.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted">{layer.text}</p>
              <div className="mt-8">
                <ButtonLink href={links.register} size="lg">
                  Deposit Funds
                </ButtonLink>
              </div>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}

export default function FundsSecurityPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }, { label: "Funds Security" }]}
          eyebrow="Trading Support"
          title={
            <>
              Funds <span>security</span>
            </>
          }
          text={fundsSecurityIntro}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Deposit Funds
              </ButtonLink>
              <ButtonLink href="#segregated-accounts" variant="outline" size="lg">
                How we protect you
              </ButtonLink>
            </>
          }
          aside={<SecurityScanPanel />}
          banner={img("funds-security-hero.png")}
        />

        <Section tone="light">
          <LayerRows layers={accountLayers} startIndex={0} />
        </Section>

        <section className="theme-dark relative isolate overflow-hidden bg-brand-950 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:px-8">
            <div>
              <SectionHeading
                align="left"
                eyebrow={secureTransfers.eyebrow}
                title={
                  <>
                    Secure Deposits & Withdrawals <span>with Pipze</span>
                  </>
                }
              />
              <p className="mt-6 font-display text-xl font-bold text-accent">{secureTransfers.tagline}</p>
              <Reveal className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                {secureTransfers.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
            </div>
            <Reveal variant="right">
              <Image src={img("secure.webp")} alt="Secure Deposits & Withdrawals" width={1635} height={1080} className="h-auto w-full rounded-[28px]" />
            </Reveal>
          </div>
        </section>

        <Section tone="light">
          <LayerRows layers={transactionLayers} startIndex={accountLayers.length} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
