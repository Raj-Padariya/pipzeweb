import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Ribbons } from "@/components/home5/Platforms";
import { HelpSearch } from "@/components/company/HelpSearch";
import { StrokeIcon } from "@/components/company/CompanyArt";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { company } from "@/content/company";
import { faqCategories, helpHero, helpTopics } from "@/content/company-help";

export const metadata: Metadata = {
  title: "Help Center | Pipze",
  description: helpHero.text,
};

const answerCount = faqCategories.reduce((n, c) => n + c.items.length, 0);

const support = [
  { icon: "call" as const, title: "Phone Support", text: company.phone, href: links.phone },
  { icon: "mail" as const, title: "Email", text: company.email, href: company.emailHref },
  { icon: "chat" as const, title: "Chat With Us", text: "Live chat on WhatsApp", href: links.whatsapp },
  { icon: "ticket" as const, title: "Submit a Ticket", text: "Raise a support request — we'll get back within 24 hours.", href: "/contact#contact-form" },
];

const heroPanel = (
  <div className={`animate-pass-in p-6 sm:p-7 ${lightCard}`}>
    <div className={`relative isolate overflow-hidden rounded-[1.25rem] p-5 text-white ${purpleFill}`}>
      <Ribbons id="help-hero" tone="dark" className="inset-0 h-full w-full" />
      <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-muted shadow-[0_14px_30px_-14px_rgb(20_6_40/0.6)]">
        <StrokeIcon name="search" className="size-4 text-brand-700" />
        <span>How can we help you?</span>
        <span aria-hidden className="h-4 w-px animate-pulse bg-brand-700" />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2">
        <div className="flex flex-col-reverse rounded-xl bg-white/10 p-3 ring-1 ring-white/15">
          <dt className="text-xs text-white/70">help topics</dt>
          <dd className="font-display text-2xl font-bold text-gold-400">{helpTopics.length}</dd>
        </div>
        <div className="flex flex-col-reverse rounded-xl bg-white/10 p-3 ring-1 ring-white/15">
          <dt className="text-xs text-white/70">answered questions</dt>
          <dd className="font-display text-2xl font-bold text-gold-400">{answerCount}</dd>
        </div>
      </dl>
    </div>
    <ul className="mt-4 grid grid-cols-2 gap-2">
      {support.slice(0, 2).map((s) => (
        <li key={s.title}>
          <a
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex h-full flex-col gap-1 rounded-2xl bg-surface-muted p-4 ring-1 ring-brand-300/40 transition hover:bg-brand-700/10"
          >
            <StrokeIcon name={s.icon} className="size-5 text-brand-700" />
            <span className="mt-1 text-xs font-semibold text-muted">{s.title}</span>
            <span className="text-sm font-bold break-all text-ink">{s.text}</span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default function HelpCenterPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about-us" }, { label: "Help Center" }]}
          eyebrow="Help Center"
          title={
            <>
              How can we <span>help you?</span>
            </>
          }
          text={helpHero.text}
          actions={
            <>
              <ButtonLink href="#search" size="lg">
                Search help topics
              </ButtonLink>
              <ButtonLink href="/faq" variant="outline" size="lg">
                Browse FAQ
              </ButtonLink>
            </>
          }
          aside={heroPanel}
        />

        <Section tone="muted" id="search">
          <SectionHeading
            align="center"
            eyebrow="Search"
            title={
              <>
                Find answers, <span>fast</span>
              </>
            }
          />
          <div className="mt-10">
            <HelpSearch />
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Still need help?"
            title={
              <>
                Get in touch with <span>Pipze</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {support.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 70} className="h-full">
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="band-card group flex h-full flex-col p-6"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-gold-400/15 text-gold-400 transition group-hover:bg-gold-400 group-hover:text-brand-950">
                      <StrokeIcon name={s.icon} className="size-6" />
                    </span>
                    <span className="mt-5 flex items-center justify-between gap-2 font-display text-lg font-bold text-ink">
                      {s.title}
                      <StrokeIcon name="arrow" className="size-4 text-white/40 transition group-hover:text-gold-400" />
                    </span>
                    <span className="mt-2 text-sm leading-relaxed break-words text-muted">{s.text}</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
