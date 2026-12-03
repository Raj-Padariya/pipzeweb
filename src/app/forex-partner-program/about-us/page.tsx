import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { PartnerContactBand } from "@/components/partner/PartnerExtras";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { aboutPartner } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "About Pipze Partners | Pipze",
  description: aboutPartner.heroText,
};

const whoIcons: IconName[] = ["award", "users", "shield"];
const statIcons: IconName[] = ["dollar", "users", "globe", "signals"];

/** Hero aside: a five-year timeline bar under the partner community figures. */
function AboutCard() {
  return (
    <ScenePanel id="partner-about">
      <div className="flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-2xl bg-gold-400 text-brand-950">
          <PipzeMark className="size-9" />
        </span>
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Who we are</p>
          <p className="font-display text-2xl font-bold">5+ years of market experience</p>
        </div>
      </div>
      <div className="mt-6 flex gap-1.5">
        {[0, 1, 2, 3, 4].map((year) => (
          <span key={year} className="h-2 flex-1 rounded-full bg-gold-400" style={{ opacity: 0.4 + year * 0.15 }} />
        ))}
        <span className="h-2 w-6 rounded-full bg-white/20" />
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3">
        {aboutPartner.stats.map((stat, i) => (
          <div key={stat.label} className="rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
            <IconTile name={statIcons[i]} size="sm" tone="dark" />
            <dd className="mt-3 font-display text-xl font-bold text-gold-400">{stat.value}</dd>
            <dt className="mt-0.5 text-xs text-white/70">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </ScenePanel>
  );
}

export default function PartnerAboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "About Us" }]}
          eyebrow="About Us"
          title={
            <>
              Grow your business with <span>Pipze Partners</span>
            </>
          }
          text={aboutPartner.heroText}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="#programs" variant="outline" size="lg">
                Partner programs
              </ButtonLink>
            </>
          }
          aside={<AboutCard />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Who We Are"
            title={
              <>
                5+ years of <span>market experience</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {aboutPartner.whoWeAre.map((text, i) => (
              <Reveal key={text} delay={i * 90} className={`group p-7 ${lightCard}`}>
                <IconTile name={whoIcons[i]} />
                <p className="mt-6 text-base leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="top" id="programs" className="scroll-mt-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="About Pipze Partner Programs"
                title={
                  <>
                    One of the most rewarding <span>partnership programs</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-white/75">
                {aboutPartner.programs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              {aboutPartner.stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={i * 70}
                  className={`group p-6 ${i === 0 ? "rounded-[1.75rem] bg-gold-400 text-brand-950 transition duration-300 hover:-translate-y-1" : darkCard}`}
                >
                  {i > 0 && <Ribbons id={`about-stat-${i}`} tone="dark" className="inset-0 h-full w-full" />}
                  {i === 0 ? (
                    <span className="grid size-10 place-items-center rounded-xl bg-brand-950 text-gold-400">
                      <Line name={statIcons[i]} className="size-5" />
                    </span>
                  ) : (
                    <IconTile name={statIcons[i]} size="sm" tone="dark" />
                  )}
                  <dt className={`mt-5 text-xs ${i === 0 ? "text-brand-950/70" : "text-white/60"}`}>{stat.prefix}</dt>
                  <dd className={`mt-1 font-display text-2xl font-bold sm:text-3xl ${i === 0 ? "text-brand-950" : "text-gold-400"}`}>{stat.value}</dd>
                  <dd className={`mt-2 text-sm ${i === 0 ? "text-brand-950/70" : "text-white/70"}`}>{stat.label}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Section>

        <Section tone="light">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className={`group flex flex-col items-start p-8 ${lightCard}`}>
              <IconTile name="play" />
              <h2 className="mt-6 font-display text-2xl font-bold text-ink">Get the most out of web trading</h2>
              <p className="mt-3 flex-1 text-base leading-relaxed text-muted">{aboutPartner.webTrading}</p>
              <ButtonLink href="/forex-trading-platforms/web-trade-vp" variant="outline" size="lg" className="mt-6">
                Pipze Web Trade
              </ButtonLink>
            </Reveal>
            <Reveal
              delay={90}
              className="relative isolate flex flex-col items-start overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-8 text-white"
            >
              <Ribbons id="about-why" tone="dark" className="inset-0 h-full w-full" />
              <span className={`size-14 ${goldBadge}`}>
                <Line name="userPlus" className="size-7" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-bold">Why become a Pipze partner</h2>
              <p className="mt-3 flex-1 text-base leading-relaxed text-white/75">{aboutPartner.whyBecome}</p>
              <ButtonLink href={links.register} size="lg" className="mt-6">
                Open Live Account
              </ButtonLink>
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase">Ready to Trade?</p>
            <h2 className="section-title mt-5 text-[1.9rem] leading-[1.12] font-bold text-ink sm:text-[2.6rem]">
              Welcome to Pipze. <span>Let&apos;s trade.</span>
            </h2>
            {aboutPartner.ready.map((p) => (
              <p key={p} className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {p}
              </p>
            ))}
            <ButtonLink href={links.register} size="lg" className="mt-8">
              Open Live Account
            </ButtonLink>
          </Reveal>
        </Section>

        <PartnerContactBand text="Questions about our Affiliate or IB programs? Our Account Managers are readily available to assist you." />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
