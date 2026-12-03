import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CourseStackScene, IconTile, Line, darkCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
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
          aside={<CourseStackScene />}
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
              <Reveal key={course.title} delay={i * 90} className={`group flex flex-col p-7 ${darkCard}`}>
                <Ribbons id={`course-${i}`} tone="dark" className="inset-0 h-full w-full" />
                <div className="flex items-center justify-between gap-4">
                  <IconTile name="courses" tone="dark" />
                  <span className="rounded-full bg-gold-400/15 px-3 py-1 text-xs font-bold tracking-[0.16em] text-gold-400 uppercase ring-1 ring-gold-400/30">{course.market}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">{course.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{course.text}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
                    <Line name="target" className="size-5 text-gold-400" />
                    <div>
                      <dt className="text-xs text-white/60">Level</dt>
                      <dd className="mt-0.5 font-semibold text-white">{course.level}</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
                    <Line name="clock" className="size-5 text-gold-400" />
                    <div>
                      <dt className="text-xs text-white/60">Duration</dt>
                      <dd className="mt-0.5 font-semibold text-white">{course.duration}</dd>
                    </div>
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
