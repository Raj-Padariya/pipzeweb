import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconCard } from "@/components/ui/IconCard";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, icons, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { inviteEarn, partnerPaths } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Invite & Earn | Pipze",
  description: inviteEarn.heroText,
};

const stepIcons: IconName[] = ["userPlus", "link", "coins"];

/** Hero aside: a referral-link card fanning out to friends, with the per-lot reward. */
function ReferralCard() {
  return (
    <ScenePanel id="invite-earn">
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3 text-brand-950 shadow-[0_24px_40px_-24px_rgb(20_6_40/0.8)]">
        <IconTile name="link" size="sm" />
        <span className="flex-1 truncate font-mono text-sm">my.pipze.com/ref/••••••</span>
        <span className="rounded-full bg-gold-400 px-3 py-1.5 text-xs font-bold">Copy</span>
      </div>
      <svg aria-hidden viewBox="0 0 300 70" className="mt-2 h-16 w-full text-gold-400/70">
        <path d="M150 0 V20 M150 20 C150 45 50 30 50 70 M150 20 V70 M150 20 C150 45 250 30 250 70" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
      </svg>
      <ul className="grid grid-cols-3 gap-3">
        {inviteEarn.shareChannels.map((channel) => (
          <li key={channel} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[0.07] p-3 text-center ring-1 ring-white/10">
            <span className="grid size-10 place-items-center rounded-full bg-[linear-gradient(150deg,#9a5fd6_0%,#7c3fbd_50%,#6e33b0_100%)] ring-1 ring-white/30">
              <Line name="users" className="size-5" />
            </span>
            <span className="text-xs font-semibold">{channel}</span>
            <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-brand-950">+{inviteEarn.perLot} / lot</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center gap-4 rounded-[1.4rem] bg-gold-400 p-4 text-brand-950">
        <span className="grid size-11 place-items-center rounded-xl bg-brand-950 text-gold-400">
          <Line name="coins" />
        </span>
        <p className="font-display text-lg leading-tight font-bold">
          {inviteEarn.perLot} USD per standard lot
          <span className="block text-xs font-semibold opacity-70">traded by each friend you refer</span>
        </p>
      </div>
    </ScenePanel>
  );
}

export default function InviteEarnPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "Invite & Earn" }]}
          eyebrow="Invite & Earn with Pipze"
          title={
            <>
              Earn more by simply <span>sharing Pipze</span>
            </>
          }
          text={inviteEarn.heroText}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Get your referral link
              </ButtonLink>
              <ButtonLink href="#how" variant="outline" size="lg">
                How it works
              </ButtonLink>
            </>
          }
          aside={<ReferralCard />}
        />

        <Section tone="light" id="how" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="How it works"
            title={
              <>
                Three steps to <span>real rewards</span>
              </>
            }
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {inviteEarn.steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 80} className="h-full">
                  <IconCard icon={icons[stepIcons[i]]} badge={`Step ${i + 1}`} title={step.title} text={step.text} />
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="Empowering Traders Worldwide"
              title={
                <>
                  Bonus for your <span>friends too!</span>
                </>
              }
              text={inviteEarn.friendBonus}
            />
            <Reveal variant="right" className="relative isolate overflow-hidden rounded-[2rem] bg-gold-400 p-8 text-brand-950 shadow-[0_30px_50px_-30px_rgb(201_143_0/0.8)]">
              <PipzeMark className="pointer-events-none absolute -right-8 -bottom-10 -z-10 size-48 text-brand-950/[0.07]" />
              <p className="text-xs font-bold tracking-[0.16em] uppercase opacity-70">One-time deposit bonus</p>
              <p className="mt-2 font-display text-7xl leading-none font-bold">100%</p>
              <div className="mt-6 flex items-end gap-3">
                <div className="flex-1">
                  <p className="text-xs font-semibold opacity-70">Deposit</p>
                  <span className="mt-1 block h-10 rounded-xl bg-brand-950/15" />
                </div>
                <span className="pb-2 font-display text-2xl font-bold">+</span>
                <div className="flex-1">
                  <p className="text-xs font-semibold opacity-70">Bonus</p>
                  <span className="mt-1 block h-10 rounded-xl bg-brand-950" />
                </div>
              </div>
              <p className="mt-5 text-sm font-semibold">Double the power to kickstart their trading journey.</p>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Program Terms at a Glance"
            title={
              <>
                Clear, simple <span>rules</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal className={`p-7 ${lightCard}`}>
              <IconTile name="document" />
              <ul className="mt-6 space-y-3.5">
                {inviteEarn.terms.map((term) => (
                  <li key={term} className="flex gap-3 text-sm leading-relaxed text-ink">
                    <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                      <Line name="check" strokeWidth={3} className="size-3" />
                    </span>
                    {term}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={90} className={`p-7 ${darkCard}`}>
              <Ribbons id="invite-terms" tone="dark" className="inset-0 h-full w-full" />
              <IconTile name="coins" tone="dark" />
              <h3 className="mt-6 font-display text-lg font-bold text-white">You earn commission only when a referred friend:</h3>
              <ol className="mt-5 space-y-3">
                {inviteEarn.commissionWhen.map((rule, i) => (
                  <li key={rule} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3 text-sm text-white ring-1 ring-white/10">
                    <span className={`size-7 text-xs ${goldBadge}`}>{String.fromCharCode(97 + i)}</span>
                    {rule}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <SectionHeading
              align="left"
              eyebrow="Already Shared with Friends?"
              title={
                <>
                  Become a Pipze <span>Introducing Broker</span>
                </>
              }
              text={inviteEarn.alreadyShared}
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={partnerPaths.ib} size="lg">
                Learn More About Becoming an IB
              </ButtonLink>
            </div>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
