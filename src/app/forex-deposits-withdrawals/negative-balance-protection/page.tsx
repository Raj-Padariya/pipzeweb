import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { NegativeBalancePanel } from "@/components/inner/NegativeBalancePanel";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import {
  negativeBalanceBenefits,
  negativeBalanceFaqs,
  negativeBalanceGuarantee,
  negativeBalanceIntro,
  tradeAnytime,
} from "@/content/funding-negative-balance";

export const metadata: Metadata = { title: "Negative Balance Protection | Pipze", description: negativeBalanceIntro.text };

const img = (file: string) => `/images/funding/negative-balance/${file}`;

const storeBadgeClass = "rounded-xl transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700";

export default function NegativeBalanceProtectionPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }, { label: "Negative Balance Protection" }]}
          eyebrow="Trading Support"
          title={
            <>
              Don&apos;t lose using Negative <span>Balance Protection</span>
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Account
              </ButtonLink>
              <ButtonLink href="#why-protection" variant="outline" size="lg">
                Why it matters
              </ButtonLink>
            </>
          }
          aside={<NegativeBalancePanel />}
          banner={img("negative-balance-banner.webp")}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="relative mx-auto w-full max-w-sm">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-gradient-to-br from-brand-700/15 to-gold-400/25 blur-2xl" />
              <Image src={img("negative-balance-protaction.webp")} alt="Negative Balance Protaction" width={468} height={468} className="h-auto w-full" />
            </Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Risk management"
                title={
                  <>
                    Negative balance <span>protection</span>
                  </>
                }
                text={negativeBalanceIntro.text}
              />
              <p className="mt-8 text-sm font-bold text-ink">Download Today!</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className={storeBadgeClass}>
                  <Image src={img("google-play.webp")} alt="Google Play" width={378} height={112} className="h-11 w-auto" />
                </a>
                <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className={storeBadgeClass}>
                  <Image src={img("new-store.webp")} alt="App Store" width={378} height={112} className="h-11 w-auto" />
                </a>
              </div>
            </div>
          </div>
        </Section>

        <section id="why-protection" className="relative isolate overflow-hidden py-20 sm:py-24">
          <Image src={img("transparant-back.webp")} alt="" fill sizes="100vw" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-surface-muted/90" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Empowering Traders Worldwide"
              title={
                <>
                  Why Trade with Pipze Using <span>Negative Balance Protection?</span>
                </>
              }
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {negativeBalanceBenefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 100} className="group rounded-[28px] border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-brand-700/30">
                  <span className="grid size-20 place-items-center rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 shadow-lg shadow-brand-700/20 transition group-hover:scale-105">
                    <Image src={img(b.image.file)} alt="Icon" width={b.image.width} height={b.image.height} className="h-12 w-auto" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-ink">{b.title}</h3>
                </Reveal>
              ))}
            </div>
            <Reveal className="mx-auto mt-10 max-w-3xl space-y-2 rounded-[24px] border border-line bg-white/90 p-6 text-center text-base leading-relaxed text-muted">
              {negativeBalanceGuarantee.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </Reveal>
          </div>
        </section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Volatility & price gaps"
                title={
                  <>
                    Trade Anytime, <span>Anywhere</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {tradeAnytime.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
              <div className="mt-8">
                <ButtonLink href={links.register} size="lg">
                  Open Account
                </ButtonLink>
              </div>
            </div>
            <Reveal variant="right" className="w-full">
              <Image src={img("negative-balance-image.webp")} alt="Negative Balance Image" width={1965} height={1213} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
            </Reveal>
          </div>
        </Section>

        <Section tone="muted" id="faq">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Frequently Asked <span>Questions</span>
              </>
            }
          />
          <Faq items={negativeBalanceFaqs} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
