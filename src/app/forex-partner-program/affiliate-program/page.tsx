import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CpaIncomeCalculator } from "@/components/partner/CpaIncomeCalculator";
import { PartnerContactBand } from "@/components/partner/PartnerExtras";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { affiliate } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "CPA Affiliate Program | Pipze",
  description: affiliate.heroText,
};

const audienceIcons: IconName[] = ["target", "megaphone", "landing", "signals", "courses"];
const benefitIcons: IconName[] = ["dollar", "dashboard", "layers", "wallet", "banners", "headset"];

/** Hero aside: the headline CPA ticket over the three monthly qualified-account tiers. */
function CpaTicketCard() {
  const top = affiliate.levels[0];
  return (
    <ScenePanel id="cpa-ticket" decorative={false}>
      <div className="relative flex items-center gap-4 rounded-[1.4rem] bg-gold-400 p-5 text-brand-950 shadow-[0_24px_40px_-20px_rgb(201_143_0/0.8)]">
        <span aria-hidden className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-brand-900" />
        <span aria-hidden className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-brand-900" />
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-950 text-gold-400">
          <Line name="dollar" />
        </span>
        <div className="flex-1 border-l border-dashed border-brand-950/30 pl-4">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase opacity-70">Up to</p>
          <p className="font-display text-3xl leading-none font-bold">$800* CPA</p>
        </div>
      </div>
      <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Monthly qualified accounts</p>
      <ol className="mt-4 space-y-2.5">
        {affiliate.tiers.map((tier, i) => (
          <li key={tier} className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
            <span className={`h-9 min-w-16 px-2 text-xs ${goldBadge}`}>{tier}</span>
            <span className="flex-1 text-sm font-semibold text-white">{top.payouts[i]}</span>
          </li>
        ))}
      </ol>
    </ScenePanel>
  );
}

export default function AffiliateProgramPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "CPA Affiliate Program" }]}
          eyebrow="CPA Affiliate Program"
          title={
            <>
              Earn up to <span>$800* CPA</span>
            </>
          }
          text={affiliate.heroText}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open an Account
              </ButtonLink>
              <ButtonLink href="#rewards" variant="outline" size="lg">
                CPA reward structure
              </ButtonLink>
            </>
          }
          aside={<CpaTicketCard />}
        />

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="How It Works"
              title={
                <>
                  How does the CPA <span>Affiliate Program</span> work?
                </>
              }
              text={affiliate.howItWorks}
            />
            <div>
              <p className="text-sm font-semibold text-ink">{affiliate.audienceIntro}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {affiliate.audience.map((who, i) => (
                  <li key={who}>
                    <Reveal delay={i * 60} className={`group flex h-full items-center gap-4 p-4 ${lightCard}`}>
                      <IconTile name={audienceIcons[i]} size="sm" />
                      <span className="text-sm font-semibold text-ink">{who}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="Key Benefits"
            title={
              <>
                Key benefits of the Pipze <span>CPA Affiliate Program</span>
              </>
            }
          />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {affiliate.benefits.map((benefit, i) => (
              <Reveal
                key={benefit.label}
                delay={(i % 3) * 70}
                className={`group p-6 ${i === 0 ? "rounded-[1.75rem] bg-gold-400 text-brand-950 transition duration-300 hover:-translate-y-1" : darkCard}`}
              >
                {i > 0 && <Ribbons id={`cpa-benefit-${i}`} tone="dark" className="inset-0 h-full w-full" />}
                {i === 0 ? (
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-950 text-gold-400">
                    <Line name={benefitIcons[i]} className="size-5" />
                  </span>
                ) : (
                  <IconTile name={benefitIcons[i]} size="sm" tone="dark" />
                )}
                <dt className={`mt-5 text-xs ${i === 0 ? "text-brand-950/70" : "text-white/60"}`}>{benefit.prefix}</dt>
                <dd className={`mt-1 font-display text-3xl font-bold ${i === 0 ? "text-brand-950" : "text-gold-400"}`}>{benefit.value}</dd>
                <dd className={`mt-2 text-sm ${i === 0 ? "text-brand-950/70" : "text-white/70"}`}>{benefit.label}</dd>
              </Reveal>
            ))}
          </dl>
        </Section>

        <Section tone="light" id="rewards" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="CPA Reward Structure"
            title={
              <>
                Up to <span>$800* CPA</span>
              </>
            }
            text={`CPA conditions: ${affiliate.condition}.`}
          />
          <Reveal className="mt-10 overflow-x-auto rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <caption className="sr-only">CPA commission by monthly qualified accounts and CPA level</caption>
              <thead>
                <tr className="bg-brand-700 text-white">
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Monthly qualified accounts
                  </th>
                  {affiliate.levels.map((level, i) => (
                    <th key={level.cpa} scope="col" className={`px-5 py-4 font-display text-lg font-bold ${i === 0 ? "bg-gold-400 text-brand-950" : ""}`}>
                      {level.cpa} CPA
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {affiliate.tiers.map((tier, row) => (
                  <tr key={tier} className="border-t border-line odd:bg-surface-muted/60">
                    <th scope="row" className="px-5 py-4 font-display font-bold whitespace-nowrap text-ink">
                      {tier}
                    </th>
                    {affiliate.levels.map((level) => (
                      <td key={level.cpa} className="px-5 py-4 text-muted">
                        {level.payouts[row]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <div className="mt-6 space-y-3 text-xs leading-relaxed text-muted">
            {affiliate.footnotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
          <Reveal className="mt-8 flex gap-4 rounded-[1.5rem] bg-surface-muted p-6 ring-1 ring-brand-300/40">
            <IconTile name="shield" size="sm" />
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Banned countries</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">Unable to accept clients from: {affiliate.bannedCountries}</p>
            </div>
          </Reveal>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="left"
            eyebrow="Calculate Your CPA Income"
            title={
              <>
                The more clients you refer, <span>the greater your income</span>
              </>
            }
            text={affiliate.calculatorText}
          />
          <div className="mt-12">
            <CpaIncomeCalculator />
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="Leaderboard"
              title={
                <>
                  Top earning CPA <span>affiliate partners</span>
                </>
              }
            />
            <Reveal className={`p-3 sm:p-4 ${darkCard}`}>
              <Ribbons id="cpa-leaderboard" tone="dark" className="inset-0 h-full w-full" />
              <ol className="space-y-2">
                {affiliate.topEarners.map((earner, i) => (
                  <li
                    key={earner.id}
                    className={`flex items-center gap-4 rounded-2xl px-4 py-3 ${i === 0 ? "bg-gold-400 text-brand-950" : "bg-white/[0.06] text-white ring-1 ring-white/10"}`}
                  >
                    <span className={`size-9 text-sm ${i === 0 ? "grid shrink-0 place-items-center rounded-full bg-brand-950 font-display font-bold text-gold-400" : goldBadge}`}>
                      #{i + 1}
                    </span>
                    <span className="flex-1 font-mono text-sm">{earner.id}</span>
                    <span className={`font-display text-lg font-bold tabular-nums ${i === 0 ? "" : "text-gold-400"}`}>{earner.amount}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>

        <PartnerContactBand
          eyebrow="Get Started"
          title={
            <>
              Start earning <span>CPA today</span>
            </>
          }
          text="Register as a Pipze CPA affiliate, share your tracking link and get paid for every qualified client you refer."
        />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
