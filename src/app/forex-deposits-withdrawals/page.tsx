import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { DepositMethodPanel } from "@/components/inner/DepositMethodPanel";
import { FundingMethodsSection } from "@/components/inner/FundingMethodsSection";
import { Chip, ScenePanel, ShieldScene, Tile, lightCard } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { depositHero, fundingMethods, fundingTestimonials, secureFunding, tradingHoursInfo, withdrawalInfo } from "@/content/funding-overview";

export const metadata: Metadata = { title: "Deposit and Withdraw | Pipze", description: depositHero.text };

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Withdrawal request travelling from the client portal / app to the trader's wallet.
const withdrawalScene = (
  <ScenePanel id="fo-withdraw" glyph="wallet" className="aspect-square w-full">
    <div className="flex w-full max-w-xs flex-col items-center gap-4">
      <div className="flex gap-2">
        <Chip glyph="laptop">Client portal</Chip>
        <Chip glyph="phone">Pipze App</Chip>
      </div>
      <span className="h-8 w-px bg-gradient-to-b from-white/60 to-gold-400" />
      <div className="w-full rounded-[1.25rem] bg-white p-5 text-brand-900 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.7)]">
        <div className="flex items-center gap-3">
          <Tile glyph="wallet" />
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Withdraw</p>
            <p className="font-display text-lg font-semibold">Request sent</p>
          </div>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-muted">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-brand-600 to-gold-400" />
        </div>
      </div>
      <Chip glyph="check" className="self-end">Funds on the way</Chip>
    </div>
  </ScenePanel>
);

// Round-the-clock week strip: every day lit.
const tradingHoursScene = (
  <ScenePanel id="fo-hours" glyph="clock" tone="gold" className="aspect-square w-full">
    <span className="grid size-28 place-items-center rounded-full bg-brand-950 text-gold-400 shadow-[0_24px_40px_-18px_rgb(20_6_40/0.7)] ring-8 ring-white/40">
      <Glyph name="clock" className="size-14" strokeWidth={1.6} />
    </span>
    <p className="mt-5 font-display text-5xl font-semibold tracking-tight">24/7</p>
    <ol className="mt-5 grid w-full max-w-xs grid-cols-7 gap-1.5">
      {week.map((d) => (
        <li key={d} className="flex flex-col items-center gap-1.5 rounded-xl bg-white/70 py-2 text-[11px] font-bold">
          {d}
          <span className="size-2 rounded-full bg-brand-700" />
        </li>
      ))}
    </ol>
  </ScenePanel>
);

function InfoBlock({ info, href, art, reverse = false }: { info: typeof withdrawalInfo; href: string; art: ReactNode; reverse?: boolean }) {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className={reverse ? "lg:order-2" : undefined}>
        <SectionHeading align="left" eyebrow={info.eyebrow} title={info.title} />
        <Reveal className="mt-6 text-base leading-relaxed text-muted">
          <p>{info.text}</p>
          <hr className="my-5 border-brand-300/40" />
          <p className="text-sm">{info.note}</p>
        </Reveal>
        <div className="mt-8">
          <ButtonLink href={href} variant="outline" size="lg">
            {info.cta}
          </ButtonLink>
        </div>
      </div>
      <Reveal variant={reverse ? "left" : "right"} className="relative mx-auto w-full max-w-md">
        {art}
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
        />

        <FundingMethodsSection methods={fundingMethods} withdrawalsHref="#withdrawals" />

        <Section tone="light" id="withdrawals">
          <InfoBlock info={withdrawalInfo} href={links.faq} art={withdrawalScene} />
        </Section>

        <Section tone="muted">
          <InfoBlock info={tradingHoursInfo} href="/forex-trading/instruments" art={tradingHoursScene} reverse />
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal variant="left" className="order-2 lg:order-1">
              <ShieldScene id="fo-secure" items={["Secure deposits", "Secure withdrawals", "Transparent", "Efficient"]} className="min-h-[22rem] ring-1 ring-white/10" />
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
                <Reveal delay={i * 100} className={`flex h-full flex-col p-6 transition hover:-translate-y-1 ${lightCard}`}>
                  <p role="img" aria-label="5 out of 5 stars" className="flex gap-0.5 text-gold-500">
                    {Array.from({ length: 5 }, (_, s) => (
                      <Glyph key={s} name="star" className="size-4 fill-current" />
                    ))}
                  </p>
                  <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">“{t.quote}”</blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-brand-300/40 pt-5">
                    <span aria-hidden className="grid size-10 place-items-center rounded-full bg-gold-400 font-display text-sm font-bold text-brand-950">{t.name.charAt(0)}</span>
                    <div>
                      <p className="font-semibold text-ink">– {t.name}</p>
                      <p className="text-sm text-muted">{t.role}</p>
                    </div>
                  </div>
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
