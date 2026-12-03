import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { Ribbons } from "@/components/home5/Platforms";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { ContactForm } from "@/components/company/ContactForm";
import { HQ_PIN, ICONS, StrokeIcon, WorldMap } from "@/components/company/CompanyArt";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { addresses, company, contactForm, contactHero, supportChannels, supportHours } from "@/content/company";
import { contactFaqs } from "@/content/company-help";

export const metadata: Metadata = {
  title: "Contact Us | Pipze",
  description: contactHero.text,
};

type Channel = { icon: keyof typeof ICONS; title: string; value: string; note: string; href: string };

const channels: Channel[] = [
  { icon: "call", title: "Phone Support", value: company.phone, note: "Available during business hours", href: links.phone },
  { icon: "mail", title: "Email Support", value: company.email, note: "24/7 email support", href: company.emailHref },
  { icon: "chat", title: "Live Chat", value: "Chat With Us", note: "24/7 on WhatsApp", href: links.whatsapp },
  { icon: "ticket", title: "Submit a Ticket", value: "Raise a support request", note: "We'll get back within 24 hours.", href: "#contact-form" },
];

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

const heroPanel = (
  <div className={`animate-pass-in p-6 sm:p-7 ${lightCard}`}>
    <ul className="grid gap-2">
      {channels.slice(0, 2).map((c) => (
        <li key={c.title}>
          <a href={c.href} {...external(c.href)} className="group flex items-center gap-4 rounded-2xl bg-surface-muted p-4 ring-1 ring-brand-300/40 transition hover:bg-brand-700/10">
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-gold-400 ${purpleFill}`}>
              <StrokeIcon name={c.icon} className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-muted">{c.title}</span>
              <span className="block truncate font-display text-lg font-bold text-ink">{c.value}</span>
            </span>
            <StrokeIcon name="arrow" className="ml-auto size-4 shrink-0 text-brand-400 transition group-hover:text-brand-700" />
          </a>
        </li>
      ))}
      <li className="flex items-start gap-4 rounded-2xl bg-surface-muted p-4 ring-1 ring-brand-300/40">
        <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-gold-400 ${purpleFill}`}>
          <StrokeIcon name="pin" className="size-5" />
        </span>
        <span>
          <span className="block text-xs font-semibold text-muted">{addresses[0].title}</span>
          <span className="block text-sm leading-snug font-semibold text-ink">{addresses[0].text}</span>
        </span>
      </li>
    </ul>
    <div className="mt-5 border-t border-line pt-5">
      <p className="text-xs font-semibold text-muted">Download Today!</p>
      <StoreBadges className="mt-3" />
    </div>
  </div>
);

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about-us" }, { label: "Contact Us" }]}
          eyebrow={contactHero.eyebrow}
          title={
            <>
              We&apos;re Here to Help You <span>Succeed</span>
            </>
          }
          text={contactHero.text}
          actions={
            <>
              <ButtonLink href="#contact-form" size="lg">
                Send Us a Message
              </ButtonLink>
              <ButtonLink href={links.whatsapp} variant="outline" size="lg">
                Chat With Us
              </ButtonLink>
            </>
          }
          aside={heroPanel}
        />

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Contact channels"
            title={
              <>
                Reach Us <span>Your Way</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={i * 70} className="h-full">
                  <a href={c.href} {...external(c.href)} className={`group flex h-full flex-col p-6 transition hover:-translate-y-1 ${lightCard}`}>
                    <span className="flex items-center justify-between">
                      <span className={`grid size-12 place-items-center rounded-2xl text-gold-400 shadow-[0_14px_28px_-12px_rgb(95_37_158/0.7)] ${purpleFill}`}>
                        <StrokeIcon name={c.icon} className="size-6" />
                      </span>
                      <StrokeIcon name="arrow" className="size-5 text-brand-300 transition group-hover:text-brand-700" />
                    </span>
                    <span className="mt-5 text-sm font-semibold text-muted">{c.title}</span>
                    <span className="mt-1 font-display text-lg font-bold break-words text-ink">{c.value}</span>
                    <span className="mt-auto pt-4 text-xs text-muted">{c.note}</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted" id="contact-form">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-12">
            <div>
              <SectionHeading
                eyebrow="Get in Touch"
                title={
                  <>
                    Send Us a <span>Message</span>
                  </>
                }
                text={contactForm.text}
              />
              <Reveal className="mt-8">
                <ContactForm />
              </Reveal>
            </div>

            <Reveal variant="right" className="band-card theme-dark relative isolate self-start overflow-hidden p-6 text-ink sm:p-8 lg:sticky lg:top-28">
              <Ribbons id="contact-hours" tone="dark" className="inset-0 h-full w-full opacity-60" />
              <div className="flex items-center gap-3">
                <Tile glyph="clock" />
                <div>
                  <h3 className="font-display text-xl font-bold">Support Hours</h3>
                  <p className="text-sm text-muted">We&apos;re here when you need us</p>
                </div>
              </div>
              <dl className="mt-6 divide-y divide-line">
                {supportHours.map((h) => (
                  <div key={h.label} className="flex items-center justify-between py-3 text-sm">
                    <dt className="text-muted">{h.label}</dt>
                    <dd className="font-semibold text-gold-400">{h.value}</dd>
                  </div>
                ))}
              </dl>
              <dl className="mt-4 grid gap-2">
                {supportChannels.map((c) => (
                  <div key={c.label} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-sm ring-1 ring-white/10">
                    <dt className="flex items-center gap-2">
                      <Glyph name="headset" className="size-4 text-gold-400" />
                      {c.label}
                    </dt>
                    <dd className="font-semibold">{c.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="band-card relative isolate overflow-hidden p-4 sm:p-6">
              <WorldMap pins={[HQ_PIN]} className="h-auto w-full" />
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Reach Us"
                title={
                  <>
                    Our <span>Offices</span>
                  </>
                }
                text={`${company.name} · Company registration number ${company.registration}`}
              />
              <ul className="mt-8 grid gap-3">
                {addresses.map((a) => (
                  <li key={a.title} className="band-card flex gap-4 p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-400">
                      <StrokeIcon name="pin" className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display font-bold text-ink">{a.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{a.text}</span>
                      <span className="mt-2 block text-xs font-semibold text-gold-400">{a.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title={
              <>
                Frequently Asked <span>Questions</span>
              </>
            }
            text="Find quick answers to common questions"
          />
          <Faq items={contactFaqs} />
          <div className="mt-10 flex justify-center gap-3">
            <ButtonLink href="/faq" variant="outline" size="lg">
              View all FAQs
            </ButtonLink>
            <ButtonLink href="/help-center" variant="outline" size="lg">
              Help Center
            </ButtonLink>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
