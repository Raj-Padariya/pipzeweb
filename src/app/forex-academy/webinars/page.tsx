import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AcademyIcon } from "@/components/academy/AcademyIcon";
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
          <Reveal className="mt-10 flex flex-col items-center rounded-[28px] border border-dashed border-line bg-white px-6 py-14 text-center">
            <span className="grid size-16 place-items-center rounded-2xl bg-brand-700/10 text-brand-700">
              <AcademyIcon name="webinars" className="size-8" />
            </span>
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
              <Reveal key={area.key} delay={i * 80} className="band-card group flex flex-col rounded-[28px] p-7 transition hover:-translate-y-1">
                <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-700 transition group-hover:bg-gold-300">
                  <AcademyIcon name={area.key} className="size-7" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{area.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{area.text}</p>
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
