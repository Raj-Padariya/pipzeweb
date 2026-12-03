import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { EconomicCalendar } from "@/components/tools/EconomicCalendar";
import { CalendarScene, MoreTools } from "@/components/tools/ToolsArt";
import { IconTile } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { calendarFaqs, calendarPage, impactLevels } from "@/content/analysis-tools";

export const metadata: Metadata = { title: "Economic Calendar | Pipze", description: calendarPage.text };

const impactBars = { high: 3, medium: 2, low: 1 } as const;

export default function EconomicCalendarPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Market Analysis", href: "/forex-market-analysis" }, { label: "Economic Calendar" }]}
          eyebrow="Market Analysis"
          title={
            <>
              Economic <span>Calendar</span>
            </>
          }
          text={calendarPage.text}
          actions={
            <>
              <ButtonLink href="#calendar" size="lg">
                View This Week
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<CalendarScene />}
        />

        <Section tone="muted" id="calendar" className="scroll-mt-20">
          <SectionHeading
            eyebrow="This week"
            title={
              <>
                Market-moving <span>events</span>
              </>
            }
            text="Filter by impact or currency to focus on the releases that matter to your trades."
          />
          <Reveal className="mt-12">
            <EconomicCalendar />
          </Reveal>
        </Section>

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-16">
            <Reveal className="flex flex-col items-start gap-5">
              <IconTile name="calendar" />
              <SectionHeading
                align="left"
                eyebrow="The basics"
                title={
                  <>
                    What is an Economic <span>Calendar?</span>
                  </>
                }
              />
            </Reveal>
            <Reveal variant="right" className="space-y-4 text-base leading-relaxed text-muted">
              {calendarPage.whatIs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Reading the calendar"
            title={
              <>
                Know the <span>impact</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {impactLevels.map((level, i) => (
              <Reveal key={level.id} delay={i * 80} className="band-card relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-7">
                <Ribbons id={`impact-${level.id}`} tone="dark" className="inset-0 h-full w-full opacity-60" />
                <span aria-hidden className="flex h-8 items-end gap-1">
                  {[1, 2, 3].map((n) => (
                    <span key={n} className={`w-2.5 rounded-sm ${n <= impactBars[level.id] ? "bg-gold-400" : "bg-white/15"}`} style={{ height: 8 + n * 8 }} />
                  ))}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{level.label} impact</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{level.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title={
              <>
                Economic calendar <span>questions</span>
              </>
            }
          />
          <Faq items={calendarFaqs} />
        </Section>

        <MoreTools current="calendar" />
        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
