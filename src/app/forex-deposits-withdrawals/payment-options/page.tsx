import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { PaymentPromosPanel } from "@/components/inner/PaymentPromosPanel";
import { FundingMethodsSection } from "@/components/inner/FundingMethodsSection";
import { CryptoArrivalCalculator } from "@/components/inner/CryptoArrivalCalculator";
import { Chip, MethodMark, ScenePanel, Tile } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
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

const cryptoMethods = paymentOptionMethods.filter((m) => m.kind === "crypto").slice(0, 4);

// Crypto coins flowing through the converter into a USD balance.
function ConversionScene() {
  return (
    <ScenePanel id="po-convert" glyph="calculator" tone="gold" className="aspect-[1.15] w-full">
      <div className="flex w-full max-w-xs flex-col items-center gap-4">
        <div className="flex -space-x-2">
          {cryptoMethods.map((m) => (
            <MethodMark key={m.name} brand={m.brand} className="size-12 rounded-full ring-4 ring-gold-400" />
          ))}
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-brand-950 text-gold-400">
          <Glyph name="swap" className="size-5" />
        </span>
        <div className="flex w-full items-center gap-3 rounded-[1.25rem] bg-white p-4 text-brand-900 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.6)]">
          <Tile glyph="wallet" />
          <div className="flex-1">
            <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Trading account</p>
            <p className="font-display text-xl font-semibold">USD</p>
          </div>
          <Glyph name="check" className="size-5 text-brand-700" strokeWidth={2.4} />
        </div>
        <Chip glyph="refresh">Live rates</Chip>
      </div>
    </ScenePanel>
  );
}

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
        />

        <FundingMethodsSection methods={paymentOptionMethods} withdrawalsHref="#faq" />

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
                <ConversionScene />
              </Reveal>
            </div>
            <Reveal delay={100}>
              <CryptoArrivalCalculator />
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="center">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-6 flex w-fit items-center gap-2">
              <Tile glyph="bank" />
              <Tile glyph="globe" />
              <Tile glyph="wallet" />
            </span>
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
        </Section>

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
