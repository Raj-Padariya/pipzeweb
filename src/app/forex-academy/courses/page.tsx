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
import { courses } from "@/content/academy";

export const metadata: Metadata = {
  title: "Free Forex Trading Courses | Pipze Academy",
  description: "Free beginner courses on forex, indices and stocks from the Pipze Trading Academy.",
};

export default function CoursesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Academy", href: "/forex-academy" }, { label: "Courses" }]}
          eyebrow="Pipze Academy"
          title={
            <>
              Free trading courses for <span>every beginner</span>
            </>
          }
          text="Explore trading tips, guides and technical analysis on Pipze — structured beginner courses on forex, indices and stocks."
          actions={
            <>
              <ButtonLink href="#courses" size="lg">
                View Courses
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
        />

        <Section tone="dark" glow="top" id="courses" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="Courses"
            title={
              <>
                Start with the <span>basics</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {courses.map((course, i) => (
              <Reveal key={course.title} delay={i * 90} className="band-card group flex flex-col rounded-[28px] p-7 transition hover:-translate-y-1">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-700 transition group-hover:bg-gold-300">
                    <AcademyIcon name="courses" className="size-7" />
                  </span>
                  <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">{course.market}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{course.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{course.text}</p>
                <dl className="mt-6 flex gap-6 border-t border-line pt-5 text-sm">
                  <div>
                    <dt className="text-xs text-muted">Level</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{course.level}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Duration</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{course.duration}</dd>
                  </div>
                </dl>
                <ButtonLink href={links.register} size="lg" className="mt-6 self-start">
                  Enroll Now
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
