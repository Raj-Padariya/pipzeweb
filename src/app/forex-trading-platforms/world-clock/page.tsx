import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { LiveSessionsPanel, SessionTimeline, WorldClockCards } from "@/components/tools/WorldClock";
import { MoreTools } from "@/components/tools/ToolsArt";
import { IconTile, lightCard } from "@/components/academy/AcademyArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { sessionOverlaps, worldClockFaqs, worldClockPage } from "@/content/analysis-tools";

export const metadata: Metadata = { title: "Forex World Clock | Pipze", description: worldClockPage.text };

export default function WorldClockPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Trading Tools" }, { label: "World Clock" }]}
          eyebrow="Trading Tools"
          title={
            <>
              Forex <span>World Clock</span>
            </>
          }
          text={worldClockPage.text}
          actions={
            <>
              <ButtonLink href="#sessions" size="lg">
                Session Times
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<LiveSessionsPanel />}
        />

        <Section tone="dark" glow="top">
          <SectionHeading
            eyebrow="Financial centres"
            title={
              <>
                Local time in the <span>world&apos;s markets</span>
              </>
            }
            text="Each card ticks live in your browser and shows whether the centre is within local business hours."
          />
          <div className="mt-12">
            <WorldClockCards />
          </div>
        </Section>

        <Section tone="muted" id="sessions" className="scroll-mt-20">
          <SectionHeading
            eyebrow="Session Overlap"
            title={
              <>
                When the market is <span>busiest</span>
              </>
            }
            text={worldClockPage.overlapText}
          />
          <Reveal className="mt-12">
            <SessionTimeline />
          </Reveal>
          <p className="mt-4 text-xs text-muted">{worldClockPage.sessionNote}</p>

          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {sessionOverlaps.map((o, i) => (
              <li key={o.pair}>
                <Reveal delay={i * 70} className={`group flex h-full flex-col p-6 ${lightCard}`}>
                  <div className="flex items-center justify-between gap-3">
                    <IconTile name="clock" size="sm" />
                    <span className="rounded-full bg-brand-700/10 px-3 py-1 font-mono text-xs font-bold text-brand-700">{o.window}</span>
                  </div>
                  <p className="mt-5 font-display text-lg font-bold text-ink">{o.pair}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title={
              <>
                Trading hours <span>questions</span>
              </>
            }
          />
          <Faq items={worldClockFaqs} />
        </Section>

        <MoreTools current="clock" />
        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
