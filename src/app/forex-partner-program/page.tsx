import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconCard } from "@/components/ui/IconCard";
import { PartnerIncomeSection, PartnerStatsBand } from "@/components/partner/PartnerSections";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, icons, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { partnerInstruments } from "@/content/partner";
import { dashboardFeatures, earningFeatures, partnerDirectory, partnerFaqs, partnerLanding, partnerPaths } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Partner Program | Pipze",
  description: partnerLanding.heroText,
};

const earningIcons: IconName[] = ["coins", "dashboard", "wallet", "banners", "award", "users"];
const dashboardIcons: IconName[] = ["dashboard", "signals", "target", "globe"];
// Matches partnerDirectory order.
const directoryIcons: IconName[] = ["userPlus", "users", "link", "megaphone", "check", "ebooks", "news", "headset"];
const instrumentIcons: IconName[] = ["gold", "bitcoin", "building", "oil", "currency"];

/** Hero aside: partner-count ticket over quick links into the four earning programmes. */
function PartnerHubCard() {
  return (
    <ScenePanel id="partner-hub" decorative={false}>
      <div className="relative flex items-center gap-4 rounded-[1.4rem] bg-gold-400 p-5 text-brand-950 shadow-[0_24px_40px_-20px_rgb(201_143_0/0.8)]">
        <span aria-hidden className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-brand-900" />
        <span aria-hidden className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-brand-900" />
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-950 text-gold-400">
          <Line name="users" />
        </span>
        <div className="flex-1 border-l border-dashed border-brand-950/30 pl-4">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase opacity-70">Affiliates & IBs</p>
          <p className="font-display text-3xl leading-none font-bold">{partnerLanding.partners}</p>
        </div>
      </div>
      <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Choose how you earn</p>
      <ul className="mt-4 space-y-2.5">
        {partnerDirectory.slice(0, 4).map((item, i) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="group flex items-center gap-4 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10 transition hover:bg-white/[0.12] hover:ring-gold-400/40 focus-visible:outline-2 focus-visible:outline-gold-400"
            >
              <IconTile name={directoryIcons[i]} size="sm" tone="dark" />
              <span className="flex-1 text-sm font-semibold text-white">{item.title}</span>
              <span aria-hidden className="text-gold-400 transition group-hover:translate-x-1">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </ScenePanel>
  );
}

export default function PartnerProgramPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program" }]}
          eyebrow="Welcome to Pipze Partner Program"
          title={
            <>
              Pipze <span>Partner Program</span>
            </>
          }
          text={
            <>
              {partnerLanding.heroText} {partnerLanding.join}
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Join Now
              </ButtonLink>
              <ButtonLink href={partnerPaths.overview} variant="outline" size="lg">
                Program overview
              </ButtonLink>
            </>
          }
          aside={<PartnerHubCard />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="How to start earning"
            title={
              <>
                Earn from every <span>trade</span>
              </>
            }
            text={partnerLanding.earnIntro}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {earningFeatures.map((title, i) => (
              <li key={title}>
                <Reveal delay={(i % 3) * 70} className={`group flex h-full items-center gap-5 p-6 ${lightCard}`}>
                  <IconTile name={earningIcons[i]} />
                  <h3 className="font-display text-lg leading-snug font-bold text-ink">{title}</h3>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <PartnerStatsBand />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Partner hub"
            title={
              <>
                Everything for your <span>partner business</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerDirectory.map((item, i) => (
              <li key={item.href}>
                <Reveal delay={(i % 4) * 60} className="h-full">
                  <a
                    href={item.href}
                    className={`group flex h-full flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${lightCard}`}
                  >
                    <IconTile name={directoryIcons[i]} size="sm" />
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.text}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:gap-2.5">
                      Explore <span aria-hidden>→</span>
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="Who is Pipze"
              title={
                <>
                  A global, multi-asset <span>CFD broker</span>
                </>
              }
              text={partnerLanding.whoIs}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {dashboardFeatures.map((feature, i) => (
                <Reveal key={feature.title} delay={i * 70} className={`group p-6 ${darkCard}`}>
                  <Ribbons id={`partner-landing-dash-${i}`} tone="dark" className="inset-0 h-full w-full" />
                  <div className="flex items-center justify-between gap-3">
                    <IconTile name={dashboardIcons[i]} tone="dark" />
                    <span aria-hidden className={`size-8 text-sm ${goldBadge}`}>
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{feature.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="What We Offer"
            title={
              <>
                Clients trade a wide range of <span>instruments</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {partnerInstruments.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 60} className="h-full">
                  <IconCard icon={icons[instrumentIcons[i]]} title={item.title} text={item.text} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <PartnerIncomeSection />

        <Section tone="muted" id="faq">
          <SectionHeading
            eyebrow="FAQ"
            align="center"
            title={
              <>
                Frequently Asked <span>Questions</span>
              </>
            }
          />
          <Faq items={partnerFaqs} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
