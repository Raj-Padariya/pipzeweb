import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { AccountHeroPanel } from "@/components/inner/AccountHeroPanel";
import { AccountSpreadsTabs } from "@/components/inner/AccountSpreadsTabs";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { accountTabs, type AccountPage } from "@/content/account-types";

const spreadsIntro =
  "Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading with powerful features, swift execution and excellent customer support. Get started in less than 5 minutes!";

function accentLastWord(text: string) {
  const cut = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, cut)} <span>{text.slice(cut + 1)}</span>
    </>
  );
}

function AdvantageRow({ page, index }: { page: AccountPage; index: number }) {
  const advantage = page.advantages[index];
  const imageFirst = index % 2 === 1;
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <Reveal variant={imageFirst ? "right" : "left"} className={imageFirst ? "lg:order-2" : ""}>
        <span className="font-display text-5xl font-bold text-gold-400">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">{advantage.title}</h3>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
          {advantage.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
      <Reveal variant={imageFirst ? "left" : "right"} className="relative mx-auto w-full max-w-lg">
        <div aria-hidden className="absolute inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-brand-700/15 to-gold-400/25 blur-2xl" />
        <Image
          src={`/images/accounts/${page.slug}/${advantage.image.file}`}
          alt={advantage.title}
          width={advantage.image.width}
          height={advantage.image.height}
          className="h-auto w-full rounded-[28px]"
        />
      </Reveal>
    </div>
  );
}

export function AccountDetailView({ page }: { page: AccountPage }) {
  const isDemo = page.slug === "demo";
  const sections = [
    { id: "description", label: page.whatIsTitle },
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
                <ButtonLink href={isDemo ? links.register : links.login} size="lg">
                  {isDemo ? "Open Demo Account" : "Trade Now"}
                </ButtonLink>
                <ButtonLink href="/forex-trading-accounts/overview" variant="outline" size="lg">
                  Compare accounts
                </ButtonLink>
              </>
            }
            aside={<AccountHeroPanel slug={page.slug} />}
            banner={`/images/accounts/${page.slug}/banner.webp`}
          />

          <Section tone="light" className="pt-2!">
            <nav aria-label="Account types" className="-mx-4 overflow-x-auto px-4 pb-2">
              <ul className="flex min-w-max gap-2 rounded-2xl border border-line bg-white p-1.5">
                {accountTabs.map((tab) => {
                  const current = tab.slug === page.slug;
                  return (
                    <li key={tab.slug} className="flex-1">
                      <Link
                        href={tab.href}
                        aria-current={current ? "page" : undefined}
                        className={`flex min-h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                          current ? "bg-brand-700 text-white" : "text-muted hover:bg-surface-muted hover:text-ink"
                        }`}
                      >
                        {tab.tab}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {page.stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 80} className="rounded-[24px] border border-line bg-surface-muted p-4 text-center sm:p-6">
                  <dd className="font-display text-3xl font-bold text-brand-700 sm:text-5xl">{stat.value}</dd>
                  <dt className="mt-1 text-xs text-muted capitalize sm:text-sm">{stat.label}</dt>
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
              <Reveal variant="right" className="h-fit rounded-[24px] border border-line bg-white p-6 lg:sticky lg:top-28">
                <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">On this page</p>
                <ol className="mt-4 space-y-1">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm text-ink transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-brand-700"
                      >
                        <span className="font-mono text-xs text-gold-500">{String(i + 1).padStart(2, "0")}</span>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </Section>

          <Section tone="dark" glow="top" id="advantage">
            <SectionHeading eyebrow="Why this account" title={accentLastWord(page.advantagesTitle)} />
            <div className="mt-14 space-y-20">
              <AdvantageRow page={page} index={0} />
              <AdvantageRow page={page} index={1} />
            </div>
          </Section>

          <Section tone="light" id="spreads">
            <SectionHeading eyebrow="Empowering Traders Worldwide" title={accentLastWord(page.spreadsTitle)} text={spreadsIntro} />
            <AccountSpreadsTabs />
          </Section>

          <Section tone="muted">
            <div className="space-y-20">
              <AdvantageRow page={page} index={2} />
              <AdvantageRow page={page} index={3} />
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
