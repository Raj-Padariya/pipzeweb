import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { Ribbons } from "@/components/home5/Platforms";
import { HQ_PIN, StrokeIcon, WorldMap } from "@/components/company/CompanyArt";
import { JobBoard } from "@/components/company/JobBoard";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  careerBenefits,
  careerHubs,
  careersEmail,
  careersHero,
  growthStory,
  hiringSteps,
  jobs,
  lifeAtPipze,
  perks,
  recognitions,
  teamVoices,
} from "@/content/company-careers";

export const metadata: Metadata = {
  title: "Careers | Pipze",
  description: "Build your career at Pipze. We're hiring across 30+ countries in trading, engineering, marketing, compliance, support and more.",
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

const heroPanel = (
  <div className={`animate-pass-in p-5 sm:p-6 ${lightCard}`}>
    <div className={`relative isolate overflow-hidden rounded-[1.25rem] p-4 ${purpleFill}`}>
      <Ribbons id="careers-hero" tone="dark" className="inset-0 h-full w-full" />
      <WorldMap pins={[HQ_PIN, ...careerHubs]} className="h-auto w-full" />
    </div>
    <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {careersHero.stats.map((s, i) => (
        <div
          key={s.label}
          style={{ animationDelay: `${200 + i * 100}ms` }}
          className="animate-pass-in flex flex-col-reverse rounded-2xl bg-surface-muted p-3 text-center ring-1 ring-brand-300/40"
        >
          <dt className="mt-1 text-[11px] leading-tight text-muted sm:text-xs">{s.label}</dt>
          <dd className="font-display text-2xl font-bold text-ink tabular-nums">{s.value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about-us" }, { label: "Careers" }]}
          eyebrow={careersHero.eyebrow}
          title={
            <>
              Build Your Career at <span>Pipze</span>
            </>
          }
          text={careersHero.text}
          actions={
            <>
              <ButtonLink href="#open-roles" size="lg">
                View Open Positions
              </ButtonLink>
              <ButtonLink href="#why-work" variant="outline" size="lg">
                Why Pipze?
              </ButtonLink>
            </>
          }
          aside={heroPanel}
        />

        <Section tone="light" id="why-work">
          <SectionHeading
            eyebrow="Why Pipze"
            title={
              <>
                A Place Where Careers <span>Take Off</span>
              </>
            }
            text="We empower our people with tools, freedom, and rewards to build something exceptional."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerBenefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 80} className={`flex flex-col gap-4 p-6 transition hover:-translate-y-1 sm:p-7 ${lightCard}`}>
                <Tile glyph={b.glyph} />
                <h3 className="font-display text-lg font-bold text-ink">{b.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{b.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={growthStory.eyebrow}
                title={
                  <>
                    Join a Team That&apos;s Growing <span>10x Every Year</span>
                  </>
                }
                text={growthStory.text}
              />
              <div className="mt-8">
                <ButtonLink href="#open-roles" size="lg">
                  See Open Roles
                </ButtonLink>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {growthStory.figures.map((f, i) => (
                <Reveal key={f.label} delay={i * 70} className="band-card flex flex-col-reverse p-5 sm:p-6">
                  <dt className="mt-2 text-sm leading-snug text-muted">{f.label}</dt>
                  <dd className="font-display text-3xl font-bold text-gold-400 tabular-nums sm:text-4xl">{f.value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="Team Voices"
            title={
              <>
                Hear It From <span>Our People</span>
              </>
            }
            text="Real stories from real Pipze team members across 30+ countries."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {teamVoices.map((v, i) => (
              <li key={v.name}>
                <Reveal delay={(i % 3) * 80} className={`flex h-full flex-col p-6 sm:p-7 ${lightCard}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-gold-500" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }, (_, s) => (
                        <Glyph key={s} name="star" className="size-4 fill-current" />
                      ))}
                    </div>
                    <StrokeIcon name="quote" className="size-7 text-brand-300" />
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">{v.quote}</blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <span aria-hidden className={`grid size-11 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-gold-400 ${purpleFill}`}>
                      {initials(v.name)}
                    </span>
                    <span>
                      <span className="block font-display font-bold text-ink">{v.name}</span>
                      <span className="text-xs text-muted">{v.role}</span>
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light">
          <SectionHeading
            eyebrow="Life at Pipze"
            title={
              <>
                More Than Just a <span>Workplace</span>
              </>
            }
            text="Annual retreats, team offsites, hackathons, and celebrations — we work hard and play harder."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {lifeAtPipze.map((l, i) => {
              const featured = i === 0;
              return (
                <Reveal
                  key={l.title}
                  delay={(i % 4) * 70}
                  className={
                    featured
                      ? `relative isolate flex flex-col justify-end overflow-hidden rounded-[1.75rem] p-7 text-white shadow-[0_30px_60px_-30px_rgb(61_23_102/0.6)] md:col-span-2 md:row-span-2 ${purpleFill}`
                      : `flex flex-col gap-3 p-6 transition hover:-translate-y-1 ${lightCard}`
                  }
                >
                  {featured ? (
                    <>
                      <Ribbons id="careers-retreat" tone="dark" className="inset-0 h-full w-full" />
                      <span aria-hidden className="absolute -top-6 -right-6 -z-10 text-white/10">
                        <Glyph name="globe" className="size-64" strokeWidth={0.8} />
                      </span>
                      <span className="grid size-16 place-items-center rounded-[1.25rem] bg-gold-400 text-brand-950">
                        <Glyph name={l.glyph} className="size-8" />
                      </span>
                      <h3 className="mt-16 font-display text-3xl font-bold">{l.title}</h3>
                      <p className="mt-2 max-w-sm text-base leading-relaxed text-white/75">{l.text}</p>
                    </>
                  ) : (
                    <>
                      <Tile glyph={l.glyph} />
                      <h3 className="font-display text-lg font-bold text-ink">{l.title}</h3>
                      <p className="text-sm leading-relaxed text-muted">{l.text}</p>
                    </>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="The Full Package"
            title={
              <>
                Perks That Actually <span>Make a Difference</span>
              </>
            }
            text="We don't just offer benefits — we offer a complete lifestyle upgrade."
          />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={(i % 4) * 60} className={`flex h-full flex-col gap-3 p-5 transition hover:-translate-y-1 ${lightCard}`}>
                  <Tile glyph={p.glyph} size="sm" />
                  <h3 className="font-display text-base font-bold text-ink">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="center">
          <SectionHeading
            align="center"
            eyebrow="Our Hiring Process"
            title={
              <>
                From Apply to Offer <span>in 2 Weeks</span>
              </>
            }
            text="A transparent, respectful, and fast hiring journey. No ghosting, no endless rounds."
          />
          <ol className="relative mt-14 grid gap-4 lg:grid-cols-5">
            <span aria-hidden className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-gold-400/0 via-gold-400/60 to-gold-400/0 lg:block" />
            {hiringSteps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 90} className="flex h-full flex-col items-center text-center">
                  <span className="relative grid size-14 place-items-center rounded-full bg-gold-400 font-display text-xl font-bold text-brand-950 ring-8 ring-brand-950">{i + 1}</span>
                  <div className="band-card mt-5 flex w-full flex-1 flex-col items-center p-5">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold-400">{s.time}</span>
                    <h3 className="mt-3 font-display text-base font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-16 border-t border-line pt-10">
            <p className="text-center text-sm font-semibold tracking-[0.2em] text-muted uppercase">Recognized For Excellence</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {recognitions.map((r) => (
                <li key={r} className="inline-flex items-center gap-2.5 rounded-full bg-white/5 py-1.5 pr-4 pl-1.5 text-sm font-semibold text-ink ring-1 ring-white/15">
                  <span aria-hidden className="grid size-8 place-items-center rounded-full bg-gold-400 text-brand-950">
                    <Glyph name="trophy" className="size-4" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section tone="light" id="open-roles">
          <SectionHeading
            eyebrow="Open Roles"
            title={
              <>
                Find Your <span>Perfect Fit</span>
              </>
            }
            text="Filter by department and location to find roles that match your skills and lifestyle."
          />
          <div className="mt-10">
            <JobBoard jobs={jobs} />
          </div>

          <Reveal className={`relative isolate mt-12 flex flex-col items-start gap-6 overflow-hidden rounded-[1.75rem] p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10 ${purpleFill}`}>
            <Ribbons id="careers-cta" tone="dark" className="inset-0 h-full w-full" />
            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Don&apos;t See the Right Role?</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
                We&apos;re always on the lookout for exceptional talent. Send us your resume — we&apos;ll keep you in mind.
              </p>
            </div>
            <ButtonLink href={`mailto:${careersEmail}`} size="lg" className="shrink-0">
              Email Us at {careersEmail}
            </ButtonLink>
          </Reveal>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
