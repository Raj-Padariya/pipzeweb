import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { DepositMethodPanel } from "@/components/inner/DepositMethodPanel";
import { FundingMethodsSection } from "@/components/inner/FundingMethodsSection";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { depositHero, fundingMethods, fundingTestimonials, secureFunding, tradingHoursInfo, withdrawalInfo } from "@/content/funding-overview";

export const metadata: Metadata = { title: "Deposit and Withdraw | Pipze", description: depositHero.text };

const img = (file: string) => `/images/funding/overview/${file}`;

function InfoBlock({ info, href, image, imageAlt, reverse = false }: { info: typeof withdrawalInfo; href: string; image: string; imageAlt: string; reverse?: boolean }) {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className={reverse ? "lg:order-2" : undefined}>
        <SectionHeading align="left" eyebrow={info.eyebrow} title={info.title} />
        <Reveal className="mt-6 text-base leading-relaxed text-muted">
          <p>{info.text}</p>
          <hr className="my-5 border-line" />
          <p className="text-sm">{info.note}</p>
        </Reveal>
        <div className="mt-8">
          <ButtonLink href={href} variant="outline" size="lg">
            {info.cta}
          </ButtonLink>
        </div>
      </div>
      <Reveal variant={reverse ? "left" : "right"} className="relative mx-auto w-full max-w-md">
        <div aria-hidden className="absolute inset-8 -z-10 rounded-[32px] bg-gradient-to-br from-brand-700/15 to-gold-400/25 blur-2xl" />
        <Image src={img(image)} alt={imageAlt} width={464} height={449} className="h-auto w-full" />
      </Reveal>
    </div>
  );
}

export default function DepositOverviewPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }, { label: "Deposit and Withdraw" }]}
          eyebrow={depositHero.eyebrow}
          title={
            <>
              How to Deposit Funds to Your <span>Trading Account</span>
            </>
          }
          text={depositHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="#payment-methods" variant="outline" size="lg">
                Payment methods
              </ButtonLink>
            </>
          }
          aside={<DepositMethodPanel />}
          banner={img("banner.webp")}
        />

        <FundingMethodsSection methods={fundingMethods} imageDir="/images/funding/overview" withdrawalsHref="#withdrawals" />

        <Section tone="light" id="withdrawals">
          <InfoBlock info={withdrawalInfo} href={links.faq} image="how-to-make-withdrawal.webp" imageAlt="How To Make Withdrawal" />
        </Section>

        <Section tone="muted">
          <InfoBlock info={tradingHoursInfo} href="/forex-trading/instruments" image="what-are-pipze-trading-hours.webp" imageAlt="What Are Pipze Trading Hours" reverse />
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal variant="left" className="order-2 overflow-hidden rounded-[28px] lg:order-1">
              <Image src={img("secure.webp")} alt="Secure Deposits & Withdrawals" width={1635} height={1080} className="h-auto w-full" />
            </Reveal>
            <div className="order-1 lg:order-2">
              <SectionHeading
                align="left"
                eyebrow={secureFunding.eyebrow}
                title={
                  <>
                    Secure Deposits & Withdrawals <span>with Pipze</span>
                  </>
                }
              />
              <p className="mt-4 font-display text-lg font-semibold text-accent">{secureFunding.subtitle}</p>
              <Reveal className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                {secureFunding.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
            </div>
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeading
            eyebrow="Hear what our users have to say."
            title={<span>Testimonials</span>}
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {fundingTestimonials.map((t, i) => (
              <li key={t.name}>
                <Reveal delay={i * 100} className="flex h-full flex-col rounded-[24px] border border-line bg-white p-6">
                  <p role="img" aria-label="5 out of 5 stars" className="text-gold-500">★★★★★</p>
                  <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">“{t.quote}”</blockquote>
                  <p className="mt-6 font-semibold text-ink">– {t.name}</p>
                  <p className="text-sm text-muted">{t.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
