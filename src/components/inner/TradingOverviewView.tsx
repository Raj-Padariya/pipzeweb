import Image from "next/image";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { AccountComparisonTable } from "@/components/inner/AccountComparisonTable";
import { Faq, type FaqItem } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { overviewFeatures, overviewPlatforms, overviewStats, spreadBrokers, spreadRows } from "@/content/trading-overview";

// The live site serves the same "Trading With Pipze" page at /forex-trading/overview and /forex-markets,
// differing only in the account comparison, the Why Choose points and the FAQs — those come in as props.

export type WhyChoosePoint = { title: string; text: string; image: string };

type TradingOverviewViewProps = {
  pageLabel: string;
  heroAside?: ReactNode;
  /** Live page assets: hero banner, the trader illustration beside the intro, and the chart/person CTA under the comparison. */
  banner: string;
  introImage: string;
  comparisonCta?: { background: string; person: string };
  comparison: {
    eyebrow: string;
    text?: string;
    accounts: readonly string[];
    recommended?: string;
    rows: { label: string; values: string[] }[];
  };
  whyChoose: WhyChoosePoint[];
  faqs: FaqItem[];
};

export function StrokeIcon({ d, className }: { d: string; className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}

function HeroPanel() {
  return (
    <div className="glass relative rounded-[28px] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <Image src="/images/logo-dark.svg" alt="Pipze" width={150} height={36} className="h-9 w-auto" />
        <span className="rounded-full bg-gold-400/25 px-3 py-1 text-xs font-semibold text-brand-950">Since 2015</span>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        {overviewStats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-white p-4">
            <dt className="text-xs leading-snug text-muted">{s.label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold text-brand-700">{s.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Trade on</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {overviewPlatforms.map((p) => (
          <li key={p} className="rounded-full border border-brand-500/25 bg-brand-700/5 px-3.5 py-1.5 text-sm font-medium text-brand-800">
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Five points read as 2 wide + 3 narrow; any other count falls back to an even 3-up grid.
function whySpan(count: number, index: number) {
  if (count === 5) return index < 2 ? "lg:col-span-3" : "lg:col-span-2";
  return "lg:col-span-2";
}

export function TradingOverviewView({ pageLabel, heroAside, banner, introImage, comparisonCta, comparison, whyChoose, faqs }: TradingOverviewViewProps): ReactNode {
  const lowestSpread = (values: number[]) => Math.min(...values);
  const { accounts, recommended, rows } = comparison;

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "About Trading", href: "/forex-trading/overview" }, { label: pageLabel }]}
          eyebrow="Trading With Pipze"
          title={
            <>
              Online CFD Trading <span>Broker Platform</span> &amp; Tools
            </>
          }
          text="Trade in top financial markets with Pipze today."
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href={links.demo} variant="outline" size="lg">
                Open Demo Account
              </ButtonLink>
            </>
          }
          aside={heroAside ?? <HeroPanel />}
          banner={banner}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div>
            <SectionHeading
              align="left"
              eyebrow="Your Trusted Trading Partner"
              title={
                <>
                  Trade with a <span>trusted broker</span>
                </>
              }
              text="Established in 2015, Pipze has emerged as one of the world’s leading CFD brokers. With over 10 years of market experience, we are pioneers in the industry, offering you the confidence of trading with a trusted broker. Pipze’s CFD Trading platform offers access to over 1,000 CFD products and a range of advanced trading tools and features."
            />
              <Reveal className="relative mt-8 max-w-md">
                <div aria-hidden className="absolute inset-x-8 top-10 bottom-0 -z-10 rounded-[32px] bg-gradient-to-br from-brand-700/15 to-gold-400/20" />
                <Image
                  src={introImage}
                  alt="Pipze trader holding a phone with the Pipze app"
                  width={1119}
                  height={1062}
                  className="h-auto w-full transition-transform duration-500 hover:-translate-y-1"
                />
              </Reveal>
            </div>
            <Reveal variant="right" className="rounded-[28px] border border-line bg-surface-muted p-6 sm:p-8">
              <p className="text-base leading-relaxed text-muted">
                No matter where you are, you can seamlessly explore the array of markets through the powerful Meta Trader 5 platform, along with Web Trader and our mobile app.
                Make the most of these features:
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {overviewFeatures.map((f) => (
                  <li key={f.label} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700/10 text-brand-700">
                      <StrokeIcon d={f.icon} className="size-5" />
                    </span>
                    <span className="text-sm font-semibold text-ink">{f.label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section tone="muted" id="account-comparison">
          <SectionHeading
            eyebrow={comparison.eyebrow}
            title={
              <>
                Trading Account <span>Comparison</span>
              </>
            }
            text={comparison.text}
          />
          <AccountComparisonTable accounts={accounts} recommended={recommended} rows={rows} />
          {comparisonCta && (
            <Reveal className="relative mt-12 overflow-hidden rounded-[28px] bg-brand-950">
              <Image src={comparisonCta.background} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover opacity-60" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/80 to-transparent" />
              <div className="relative grid items-end gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div className="flex flex-col items-start gap-5 p-8 sm:p-10">
                  <p className="font-display text-2xl leading-tight font-bold text-white sm:text-3xl">
                    Ready to trade with <span className="text-gold-400">Pipze?</span>
                  </p>
                  <ButtonLink href={links.register}>Open Live Account</ButtonLink>
                </div>
                <Image
                  src={comparisonCta.person}
                  alt="Pipze trading expert"
                  width={698}
                  height={968}
                  className="mx-auto hidden h-64 w-auto self-end sm:block"
                />
              </div>
            </Reveal>
          )}
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            eyebrow="Why Pipze"
            title={
              <>
                Why Choose <span>Pipze?</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {whyChoose.map((p, i) => (
              <li key={p.title} className={whySpan(whyChoose.length, i)}>
                <Reveal
                  delay={i * 80}
                  className="band-card group h-full rounded-[24px] p-6 transition hover:-translate-y-1 sm:p-7"
                >
                  <span className="grid size-20 place-items-center rounded-2xl bg-white transition-colors group-hover:bg-gold-300">
                      <Image
                        src={p.image}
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
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start gap-8">
              <SectionHeading
                align="left"
                eyebrow="Spread Comparison"
                title={
                  <>
                    Why Choose Pipze? – <span>Spread Comparison</span>
                  </>
                }
              />
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
            </div>

            <Reveal variant="right" className="overflow-x-auto rounded-[28px] border border-line bg-white shadow-sm">
              <table className="w-full min-w-[32rem] border-collapse text-center text-sm">
                <caption className="sr-only">Spread comparison between Pipze and other brokers</caption>
                <thead>
                  <tr>
                    <th scope="col" className="p-4 text-left text-xs font-semibold tracking-wide text-muted uppercase">
                      Pair
                    </th>
                    {spreadBrokers.map((b) => (
                      <th
                        key={b}
                        scope="col"
                        className={b === "Pipze" ? "bg-brand-700 p-4 font-display font-bold text-white" : "p-4 font-semibold text-ink"}
                      >
                        {b}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {spreadRows.map((row) => {
                    const lowest = lowestSpread(row.values);
                    return (
                      <tr key={row.pair} className="border-t border-line">
                        <th scope="row" className="p-4 text-left font-semibold text-ink">
                          {row.pair}
                        </th>
                        {row.values.map((v, i) => {
                          const isPipze = spreadBrokers[i] === "Pipze";
                          return (
                            <td key={spreadBrokers[i]} className={`p-4 tabular-nums ${isPipze ? "bg-brand-700/[0.07] font-bold text-brand-700" : "text-muted"}`}>
                              {v.toFixed(2)}
                              {isPipze && v === lowest && (
                                <span className="ml-2 rounded-full bg-gold-400/30 px-2 py-0.5 text-[11px] font-semibold text-brand-950">Lowest</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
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

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
