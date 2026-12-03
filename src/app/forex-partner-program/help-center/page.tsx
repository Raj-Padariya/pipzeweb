import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerContactBand } from "@/components/partner/PartnerExtras";
import { IconTile, Line, ScenePanel, darkCard, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { helpCenter, partnerPaths } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Partner Help Center | Pipze",
  description: helpCenter.intro,
};

// Matches helpCenter.categories order.
const categoryIcons: IconName[] = ["target", "users", "wallet", "courses", "dashboard", "award", "brand", "percent"];
const groupIcons: IconName[] = ["globe", "shield", "headset"];

/** Hero aside: a search field over the help categories. */
function HelpDeskCard() {
  return (
    <ScenePanel id="partner-help">
      <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3.5 text-brand-950 shadow-[0_24px_40px_-24px_rgb(20_6_40/0.8)]">
        <svg aria-hidden viewBox="0 0 24 24" className="size-5 text-brand-700" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="text-sm text-brand-900/50">How can we help you?</span>
        <span className="ml-auto h-5 w-px animate-pulse bg-brand-700 motion-reduce:animate-none" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2.5">
        {helpCenter.categories.map((category, i) => (
          <span
            key={category}
            className={`flex items-center gap-3 rounded-2xl p-2.5 text-sm font-semibold ${i === 0 ? "bg-gold-400 text-brand-950" : "bg-white/[0.07] text-white ring-1 ring-white/10"}`}
          >
            {i === 0 ? (
              <span className="grid size-10 place-items-center rounded-xl bg-brand-950 text-gold-400">
                <Line name={categoryIcons[i]} className="size-5" />
              </span>
            ) : (
              <IconTile name={categoryIcons[i]} size="sm" tone="dark" />
            )}
            {category}
          </span>
        ))}
      </div>
    </ScenePanel>
  );
}

export default function PartnerHelpCenterPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "Help Center" }]}
          eyebrow="Partner Help Center"
          title={
            <>
              How can we <span>help you?</span>
            </>
          }
          text={helpCenter.intro}
          actions={
            <>
              <ButtonLink href="#getting-started" size="lg">
                Getting Started
              </ButtonLink>
              <ButtonLink href={partnerPaths.contact} variant="outline" size="lg">
                Contact us
              </ButtonLink>
            </>
          }
          aside={<HelpDeskCard />}
        />

        <Section tone="light" id="getting-started" className="scroll-mt-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Getting Started"
                title={
                  <>
                    Everything about Pipze, <span>security & support</span>
                  </>
                }
                text={helpCenter.intro}
              />
              <Reveal className={`mt-10 p-7 ${darkCard}`}>
                <Ribbons id="help-featured" tone="dark" className="inset-0 h-full w-full" />
                <IconTile name="globe" tone="dark" />
                <h3 className="mt-6 font-display text-xl font-bold text-white">{helpCenter.featured.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{helpCenter.featured.a}</p>
              </Reveal>
            </div>
            <div className="space-y-5">
              {helpCenter.groups.map((group, gi) => (
                <Reveal key={group.title} delay={gi * 80} className={`p-6 ${lightCard}`}>
                  <div className="flex items-center gap-4">
                    <IconTile name={groupIcons[gi]} size="sm" />
                    <h3 className="font-display text-lg font-bold text-ink">{group.title}</h3>
                  </div>
                  <ul className="mt-4 divide-y divide-line">
                    {group.questions.map((q) => (
                      <li key={q}>
                        <a
                          href={helpCenter.liveHelpCenter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/q flex min-h-12 items-center justify-between gap-4 py-3 text-sm text-ink transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-700"
                        >
                          {q}
                          <span aria-hidden className="text-brand-700 transition group-hover/q:translate-x-1">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="Browse by topic"
            title={
              <>
                Find answers <span>fast</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {helpCenter.categories.map((category, i) => (
              <li key={category}>
                <Reveal delay={(i % 4) * 60} className="h-full">
                  <a
                    href={helpCenter.liveHelpCenter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex h-full items-center gap-4 p-5 focus-visible:outline-2 focus-visible:outline-gold-400 ${darkCard}`}
                  >
                    <Ribbons id={`help-topic-${i}`} tone="dark" className="inset-0 h-full w-full" />
                    <IconTile name={categoryIcons[i]} tone="dark" size="sm" />
                    <span className="flex-1 font-display font-bold text-white">{category}</span>
                    <span aria-hidden className="text-gold-400 transition group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <PartnerContactBand
          eyebrow="Still need help?"
          text="Our Account Managers are readily available to assist you with your queries."
        />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
