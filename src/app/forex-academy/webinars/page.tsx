import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconTile, Line, WebinarScene, darkCard, lightCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { academyAreas } from "@/content/academy";

export const metadata: Metadata = {
  title: "Forex Webinars | Pipze Academy",
  description: "Join Pipze experts for live market analysis and trading education webinars.",
};

const otherAreas = academyAreas.filter((area) => area.key !== "webinars");

export default function WebinarsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Academy", href: "/forex-academy" }, { label: "Webinars" }]}
          eyebrow="Forex Webinars"
          title={
            <>
              Live sessions with <span>market experts</span>
            </>
          }
          text="Join our experts for live market analysis and trading education."
          actions={
            <>
              <ButtonLink href="#upcoming" size="lg">
                Upcoming Webinars
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<WebinarScene />}
        />

        <Section tone="light" id="upcoming" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="Upcoming Webinars"
            title={
              <>
                Webinar <span>schedule</span>
              </>
            }
          />
          <Reveal className={`relative isolate mt-10 flex flex-col items-center overflow-hidden px-6 py-14 text-center ${lightCard}`}>
            <Line name="calendar" strokeWidth={1.4} className="pointer-events-none absolute -top-6 -right-6 -z-10 size-44 text-brand-500/[0.07]" />
            <IconTile name="webinars" />
            <h3 className="mt-6 font-display text-2xl font-bold text-ink">No webinars scheduled right now</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              New live sessions are announced here. Meanwhile, keep learning with our free courses, e-books and trading glossary.
            </p>
            <ButtonLink href="/forex-academy/courses" size="lg" className="mt-8">
              Explore Courses
            </ButtonLink>
          </Reveal>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="Keep learning"
            title={
              <>
                More from the <span>Pipze Academy</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {otherAreas.map((area, i) => (
              <Reveal key={area.key} delay={i * 80} className={`group flex flex-col p-7 ${darkCard}`}>
                <Ribbons id={`webinar-area-${area.key}`} tone="dark" className="inset-0 h-full w-full" />
                <IconTile name={area.key} tone="dark" />
                <h3 className="mt-6 font-display text-xl font-bold text-white">{area.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{area.text}</p>
                <ButtonLink href={area.href} variant="outline" size="lg" className="mt-6 self-start">
                  Learn more
                </ButtonLink>
              </Reveal>
            ))}
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
