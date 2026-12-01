import Image from "next/image";
import type { ReactNode } from "react";
import { AccountComparisonTable } from "@/components/inner/AccountComparisonTable";
import { Faq, type FaqItem } from "@/components/inner/Faq";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { forexAccountsText, forexAwards, forexMt5Stats, forexSteps, forexWhyTrade } from "@/content/forex-market";

// The live Forex / Indices / Commodities / Shares pages share these lower sections word for word;
// only the "why trade" heading and illustrations, the account figures and the FAQs differ.

type MarketDetailSectionsProps = {
  /** Folder under /images/markets holding this page's live why-trade illustrations. */
  imageDir: string;
  whyTitle: ReactNode;
  /** Live wording of the five getting-started steps differs slightly per market page. */
  steps?: readonly string[];
  accounts: readonly string[];
  recommended?: string;
  accountRows: { label: string; values: string[] }[];
  faqs: FaqItem[];
  /** Page-specific section the live page places between "why trade" and the getting-started steps. */
  beforeSteps?: ReactNode;
  /** Live Shares page shows its own illustration beside the steps instead of the phone mockup. */
  stepsImage?: { src: string; width: number; height: number; alt: string };
};

export function MarketDetailSections({
  imageDir,
  whyTitle,
  steps = forexSteps,
  accounts,
  recommended,
  accountRows,
  faqs,
  beforeSteps,
  stepsImage,
}: MarketDetailSectionsProps) {
  return (
    <>
      <Section tone="light">
        <SectionHeading eyebrow="Empowering Traders Worldwide" title={whyTitle} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {forexWhyTrade.map((p, i) => (
            <li key={p.title}>
              <Reveal
                delay={(i % 4) * 80}
                className="group h-full rounded-[24px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-[0_24px_40px_-24px_rgb(95_37_158/0.45)]"
              >
                <span className="grid size-20 place-items-center rounded-2xl bg-surface-muted transition-colors group-hover:bg-brand-700/10">
                  <Image
                    src={`/images/markets/${imageDir}/${p.image}.webp`}
                    alt=""
                    width={56}
                    height={56}
                    className="size-14 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <ButtonLink href={links.register} size="lg">
            Open Live Account
          </ButtonLink>
        </div>
      </Section>

      {beforeSteps}

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Getting Started"
              title={
                <>
                  How Does Forex Trading <span>Work with Pipze?</span>
                </>
              }
            />
            <ol className="relative mt-10 space-y-4">
              <span aria-hidden className="absolute top-6 bottom-6 left-6 border-l-2 border-dashed border-gold-400/70" />
              {steps.map((step, i) => (
                <li key={step} className="relative">
                  <Reveal delay={i * 90} className="flex items-center gap-4">
                    <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-base font-bold text-gold-400 ring-8 ring-surface-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="flex-1 rounded-2xl border border-line bg-white px-5 py-4 text-sm leading-relaxed font-medium text-ink transition hover:border-brand-500/30">
                      {step}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {stepsImage ? (
            <Reveal variant="right" className="relative mx-auto w-full max-w-md">
              <div aria-hidden className="absolute inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-brand-700/15 to-gold-400/25" />
              <Image src={stepsImage.src} alt={stepsImage.alt} width={stepsImage.width} height={stepsImage.height} className="h-auto w-full" />
            </Reveal>
          ) : (
          <Reveal variant="right" className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute inset-x-6 top-16 bottom-0 rounded-[32px] bg-brand-700" />
            <div aria-hidden className="absolute inset-x-6 top-16 bottom-0 rounded-[32px] bg-[radial-gradient(circle_at_30%_20%,rgb(253_206_42/0.35),transparent_55%)]" />
            <Image
              src="/images/markets/shared/trade-steps-phone.png"
              alt="Pipze mobile app showing live prices"
              width={617}
              height={1300}
              className="relative mx-auto h-auto w-56 drop-shadow-2xl sm:w-64"
            />
            <span className="absolute top-24 -left-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-800 shadow-lg sm:left-0">
              Trade on the go
            </span>
          </Reveal>
          )}
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading
          eyebrow="Recognition"
          title={
            <>
              Our <span>Awards</span>
            </>
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {forexAwards.map((award, i) => (
            <li key={award.title}>
              <Reveal delay={i * 70} className="group flex h-full flex-col items-center rounded-[24px] border border-line bg-white p-6 text-center transition hover:border-gold-400">
                <span className="relative grid h-24 w-28 place-items-center">
                  <Image
                    src="/images/markets/shared/awards.webp"
                    alt=""
                    width={240}
                    height={203}
                    className="absolute inset-0 size-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="relative font-display text-lg font-bold text-brand-700">{award.title.slice(-4)}</span>
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{award.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{award.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" glow="center">
        <Reveal className="grid gap-10 overflow-hidden rounded-[32px] bg-brand-700 p-8 text-white sm:p-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <div>
            <div className="flex items-center gap-4">
              <Image src="/images/markets/shared/mt5-card.webp" alt="" width={64} height={64} className="size-14 rounded-2xl" />
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] text-gold-400 uppercase">Forex Trading Platforms</p>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">MT5</h2>
              </div>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-3">
              {forexMt5Stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:bg-white/10">
                  <dt className="mt-1 text-sm text-white/75">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold text-gold-400">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-gold-400">
                <Image src="/images/markets/shared/google-play.png" alt="Get it on Google Play" width={378} height={112} className="h-11 w-auto" />
              </a>
              <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-gold-400">
                <Image src="/images/markets/shared/app-store.png" alt="Download on the App Store" width={378} height={112} className="h-11 w-auto" />
              </a>
            </div>
          </div>
          <Image
            src="/images/markets/shared/mt5-platform.webp"
            alt="Pipze MT5 platform on desktop, laptop, tablet and phone"
            width={2220}
            height={1198}
            className="h-auto w-full transition-transform duration-500 hover:scale-[1.02]"
          />
        </Reveal>
      </Section>

      <Section tone="light" id="account-comparison" className="bg-[url(/images/markets/shared/plans-bg.webp)] bg-cover bg-center">
        <SectionHeading
          eyebrow="Empowering Traders Worldwide"
          title={
            <>
              We understand your <span>trading requirements</span>
            </>
          }
          text={forexAccountsText}
        />
        <AccountComparisonTable accounts={accounts} recommended={recommended} rows={accountRows} />
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Frequently Asked <span>Questions</span>
            </>
          }
        />
        <Faq items={faqs} />
        <div className="mt-10 flex justify-center">
          <ButtonLink href={links.faq} variant="outline">
            View More
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
