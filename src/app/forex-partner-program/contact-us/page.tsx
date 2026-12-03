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
import { IconTile, Line, ScenePanel, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { contactPage, partnerContact } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Contact Us | Pipze",
  description: contactPage.heroText,
};

const channels: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "document", label: "Partnerships email", value: partnerContact.email, href: partnerContact.emailHref },
  { icon: "headset", label: "Phone", value: partnerContact.phone, href: links.phone },
  { icon: "users", label: "WhatsApp", value: "Chat with us", href: links.whatsapp },
  { icon: "building", label: "Registered Office", value: partnerContact.office },
];

/** Hero aside: an account-manager chat card with the partnerships inbox. */
function ManagerCard() {
  return (
    <ScenePanel id="partner-contact">
      <div className="flex items-center gap-4">
        <span className="relative grid size-14 place-items-center rounded-full bg-gold-400 text-brand-950">
          <PipzeMark className="size-8" />
          <span className="absolute right-0 bottom-0 size-3.5 rounded-full bg-up ring-2 ring-brand-900" />
        </span>
        <div>
          <p className="font-display text-lg font-bold">Account Manager</p>
          <p className="text-xs text-white/60">Online · 24/5</p>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.1] px-4 py-3 text-sm ring-1 ring-white/10">{contactPage.heroText}</p>
        <p className="ml-auto max-w-[75%] rounded-2xl rounded-tr-md bg-gold-400 px-4 py-3 text-sm font-semibold text-brand-950">I&apos;d like to become a partner.</p>
      </div>
      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white p-3 text-brand-950">
        <IconTile name="document" size="sm" />
        <span className="flex-1 truncate text-sm font-semibold">{partnerContact.email}</span>
        <span className="grid size-9 place-items-center rounded-full bg-gold-400">
          <Line name="swap" className="size-4" />
        </span>
      </div>
    </ScenePanel>
  );
}

export default function PartnerContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "Contact Us" }]}
          eyebrow="Contact Pipze"
          title={
            <>
              Talk to our <span>partner team</span>
            </>
          }
          text={contactPage.heroText}
          actions={
            <>
              <ButtonLink href={partnerContact.emailHref} size="lg">
                Email Partnerships
              </ButtonLink>
              <ButtonLink href={links.whatsapp} variant="outline" size="lg">
                WhatsApp
              </ButtonLink>
            </>
          }
          aside={<ManagerCard />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Need Assistance?"
            title={
              <>
                Contact <span>us</span>
              </>
            }
            text={contactPage.assistance}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel, i) => {
              const body = (
                <>
                  <IconTile name={channel.icon} />
                  <p className="mt-6 text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">{channel.label}</p>
                  <p className="mt-2 text-base leading-relaxed font-semibold break-words text-ink">{channel.value}</p>
                </>
              );
              return (
                <li key={channel.label}>
                  <Reveal delay={i * 70} className="h-full">
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className={`group flex h-full flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${lightCard}`}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={`group flex h-full flex-col p-6 ${lightCard}`}>{body}</div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-8 ring-1 ring-white/10 sm:p-12">
            <Ribbons id="contact-question" tone="dark" className="inset-0 h-full w-full" />
            <PipzeMark className="pointer-events-none absolute -right-10 -bottom-12 -z-10 size-60 text-white/[0.06]" />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
              <div>
                <span className={`size-12 ${goldBadge}`}>
                  <Line name="headset" className="size-6" />
                </span>
                <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">
                  Have a question? <span className="text-gold-400">Get in touch</span>
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">{contactPage.question}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <ButtonLink href={partnerContact.emailHref} size="lg">
                  Send an email
                </ButtonLink>
                <ButtonLink href={links.phone} variant="outline" size="lg">
                  Call {partnerContact.phone}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
