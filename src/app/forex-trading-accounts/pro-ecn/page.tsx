import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { AdvantageArtPanel } from "@/components/inner/AccountArt";
import { AccountSpreadsTabs } from "@/components/inner/AccountSpreadsTabs";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { links } from "@/content/site";
import { accountTabs, type AccountPage } from "@/content/account-types";
import { proEcnPage as page } from "@/content/account-pro-ecn";

export const metadata: Metadata = { title: `${page.title} | Pipze`, description: page.heroText };

const spreadsIntro =
  "Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading with powerful features, swift execution and excellent customer support. Get started in less than 5 minutes!";

// Pro ECN is not an AccountSlug, so it is slotted into the shared account tabs after ECN.
const ecnIndex = accountTabs.findIndex((tab) => tab.slug === "ecn");
const tabs = [
  ...accountTabs.slice(0, ecnIndex + 1).map((tab) => ({ ...tab, current: false })),
  { slug: "pro-ecn", href: page.href, tab: page.tab, current: true },
  ...accountTabs.slice(ecnIndex + 1).map((tab) => ({ ...tab, current: false })),
];

// AdvantageArtPanel only reads `slug` to namespace its SVG ids; "ecn" is never rendered on this page.
const artPage: AccountPage = { ...page, slug: "ecn" };

const heroSpecs = ["Spread", "Commission", "Maximum Leverage", "Order Execution", "Minimum Deposits", "Max Open Positions"];

function accentLastWord(text: string) {
  const cut = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, cut)} <span>{text.slice(cut + 1)}</span>
    </>
  );
}

/** Hero aside: the live Pro account card as a spec ticket. */
function ProSpecCard() {
  const rows = page.specs.filter(([label]) => heroSpecs.includes(label));
  return (
    <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[0_32px_64px_-32px_rgb(61_23_102/0.55)] ring-1 ring-brand-300/40 sm:p-8">
      <PipzeMark className="pointer-events-none absolute -right-8 -bottom-10 -z-10 size-44 text-brand-700/[0.06]" />
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Account specs</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">{page.tab}</p>
        </div>
        <span className="rounded-full bg-gold-400 px-3 py-1 text-xs font-bold tracking-[0.14em] text-brand-950 uppercase">Recommended</span>
      </div>
      <div className="mt-6 flex items-end gap-2 rounded-2xl bg-brand-700 p-5 text-white">
        <p className="font-display text-5xl leading-none font-bold text-gold-400">{page.stats[0].value}</p>
        <p className="pb-1 text-sm text-white/70">pips spreads from</p>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-surface-muted px-3 py-2.5">
            <dt className="text-[11px] text-muted">{label}</dt>
            <dd className="mt-0.5 text-sm font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function AdvantageRow({ index }: { index: number }) {
  const advantage = page.advantages[index];
  const imageFirst = index % 2 === 1;
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <Reveal variant={imageFirst ? "right" : "left"} className={imageFirst ? "lg:order-2" : ""}>
        <span className="grid size-12 place-items-center rounded-full bg-gold-400 font-display text-lg font-bold text-brand-950">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">{advantage.title}</h3>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
          {advantage.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
      <Reveal variant={imageFirst ? "left" : "right"} className="relative mx-auto w-full max-w-lg">
        <AdvantageArtPanel page={artPage} index={index} />
      </Reveal>
    </div>
  );
}

export default function ProEcnAccountPage() {
  const sections = [
    { id: "description", label: page.whatIsTitle },
    { id: "specs", label: "Account specifications" },
    { id: "advantage", label: page.advantagesTitle },
    { id: "spreads", label: page.spreadsTitle },
    { id: "faq", label: "Frequently Asked Questions" },
  ];

  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Trading Account", href: "/forex-trading-accounts/overview" }, { label: page.tab }]}
            eyebrow="Trading Account"
            title={accentLastWord(page.title)}
            text={page.heroText}
            actions={
              <>
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href="/forex-trading-accounts/overview" variant="outline" size="lg">
                  Compare accounts
                </ButtonLink>
              </>
            }
            aside={<ProSpecCard />}
          />

          <Section tone="light" className="pt-2!">
            <nav aria-label="Account types" className="-mx-4 overflow-x-auto px-4 pb-2">
              <ul className="flex min-w-max gap-2 rounded-full bg-white p-1.5 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] ring-1 ring-brand-300/40">
                {tabs.map((tab) => (
                  <li key={tab.slug} className="flex-1">
                    <Link
                      href={tab.href}
                      aria-current={tab.current ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                        tab.current ? "bg-brand-700 text-white shadow-[0_12px_24px_-12px_rgb(95_37_158/0.6)]" : "text-muted hover:bg-surface-muted hover:text-ink"
                      }`}
                    >
                      {tab.tab}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {page.stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={i * 80}
                  className={`rounded-[1.75rem] p-4 text-center transition duration-300 hover:-translate-y-1 sm:p-6 ${
                    i === 0 ? "bg-gold-400 text-brand-950" : "bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]"
                  }`}
                >
                  <dd className={`font-display text-3xl font-bold sm:text-5xl ${i === 0 ? "text-brand-950" : "text-brand-700"}`}>{stat.value}</dd>
                  <dt className={`mt-1 text-xs capitalize sm:text-sm ${i === 0 ? "text-brand-950/70" : "text-muted"}`}>{stat.label}</dt>
                </Reveal>
              ))}
            </dl>
          </Section>

          <Section tone="light" id="description" className="pt-2!">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <SectionHeading align="left" eyebrow="Account basics" title={accentLastWord(page.whatIsTitle)} />
                <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                  {page.whatIs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </Reveal>
              </div>
              <Reveal
                variant="right"
                className="h-fit rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] lg:sticky lg:top-28"
              >
                <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">On this page</p>
                <ol className="mt-4 space-y-1">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="flex min-h-10 items-center gap-3 rounded-full px-3 text-sm text-ink transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-brand-700"
                      >
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-400 text-[10px] font-bold text-brand-950">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </Section>

          <Section tone="muted" id="specs">
            <SectionHeading
              align="left"
              eyebrow="Trading conditions"
              title={
                <>
                  Account <span>specifications</span>
                </>
              }
            />
            <Reveal className="mt-10 overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
              {/* -mb-px tucks the last row's bottom border under the card edge. */}
              <dl className="-mb-px grid sm:grid-cols-2">
                {page.specs.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 border-b border-line px-6 py-4 sm:odd:border-r">
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="text-right text-sm font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </Section>

          <Section tone="dark" glow="top" id="advantage">
            <SectionHeading eyebrow="Why this account" title={accentLastWord(page.advantagesTitle)} />
            <div className="mt-14 space-y-20">
              <AdvantageRow index={0} />
              <AdvantageRow index={1} />
            </div>
          </Section>

          <Section tone="light" id="spreads">
            <SectionHeading eyebrow="Empowering Traders Worldwide" title={accentLastWord(page.spreadsTitle)} text={spreadsIntro} />
            <AccountSpreadsTabs />
          </Section>

          <Section tone="muted">
            <div className="space-y-20">
              <AdvantageRow index={2} />
              <AdvantageRow index={3} />
            </div>
          </Section>

          <Section tone="light" id="faq">
            <SectionHeading
              eyebrow="FAQ"
              align="center"
              title={
                <>
                  Frequently Asked <span>Questions</span>
                </>
              }
            />
            <div className="mt-12">
              <Faq items={page.faqs} />
            </div>
          </Section>

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
