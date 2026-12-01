import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { PaymentPromosPanel } from "@/components/inner/PaymentPromosPanel";
import { FundingMethodsSection } from "@/components/inner/FundingMethodsSection";
import { CryptoArrivalCalculator } from "@/components/inner/CryptoArrivalCalculator";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { paymentOptionMethods } from "@/content/funding-overview";
import { localBanks, paymentOptionsFaqs } from "@/content/funding-payment-options";

export const metadata: Metadata = {
  title: "Payment Options | Pipze",
  description: "Deposit and withdraw with Neteller, Skrill, crypto, MasterCard, UPI and bank transfer — free of commission.",
};

const img = (file: string) => `/images/funding/payment-options/${file}`;

export default function PaymentOptionsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }, { label: "Payment Options" }]}
          eyebrow="Trading Support"
          title={
            <>
              How to Deposit Funds to Your <span>Trading Account</span>
            </>
          }
          actions={
            <>
              <ButtonLink href={links.login} size="lg">
                Make a Deposit
              </ButtonLink>
              <ButtonLink href="#conversion" variant="outline" size="lg">
                Calculate Online
              </ButtonLink>
            </>
          }
          aside={<PaymentPromosPanel />}
          banner={img("hero-banner.jpg")}
        />

        <FundingMethodsSection methods={paymentOptionMethods} imageDir="/images/funding/payment-options" withdrawalsHref="#faq" />

        <Section tone="light" id="conversion">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Perfect rates"
                title={
                  <>
                    Calculate how much will arrive <span>into your trading account</span>
                  </>
                }
              />
              <Reveal variant="right" className="mx-auto mt-8 w-full max-w-sm lg:mx-0">
                <Image src={img("deposit-withdraw-payment-option.webp")} alt="Calculator Illustration" width={434} height={376} className="h-auto w-full" />
              </Reveal>
            </div>
            <Reveal delay={100}>
              <CryptoArrivalCalculator />
            </Reveal>
          </div>
        </Section>

        <section className="theme-dark relative isolate overflow-hidden bg-brand-950 py-20 sm:py-24">
          <Image src={img("info-banner-back.jpg")} alt="" fill sizes="100vw" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-brand-950/90" />
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <SectionHeading
              eyebrow="Payment Options"
              title={
                <>
                  Your favourite local banks—<span>just around the corner</span>
                </>
              }
              text={localBanks.text}
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="/forex-trading-accounts/swap-free" variant="outline" size="lg">
                Swap Free Account
              </ButtonLink>
            </div>
          </div>
        </section>

        <Section tone="light" id="faq">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Frequently Asked <span>Questions</span>
              </>
            }
          />
          <Faq items={paymentOptionsFaqs} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
