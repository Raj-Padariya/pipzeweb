import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { Ribbons } from "@/components/home5/Platforms";
import { ContactForm } from "@/components/company/ContactForm";
import { OfferTabs, type OfferTab } from "@/components/company/OfferTabs";
import { StrokeIcon } from "@/components/company/CompanyArt";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links, nav } from "@/content/site";
import { company, tradeBetter, whyFigures, whyHero, whyProducts, whyTrust } from "@/content/company";

export const metadata: Metadata = {
  title: "Why Pipze | Pipze",
  description: "A leading CFD provider with 15+ years of market experience and 1,000+ CFD products across forex, indices, commodities, shares, ETFs and bonds.",
};

const navItems = (group: string, column?: string) =>
  (nav.find((g) => g.label === group)?.columns ?? [])
    .filter((c) => !column || c.title === column)
    .flatMap((c) => c.items)
    .map((i) => ({ title: i.label, text: i.desc, href: i.href }));

const tabs: OfferTab[] = [
  { label: "Products", glyph: "layers", items: whyProducts },
  { label: "Trading Platforms", glyph: "desktop", items: navItems("Platform") },
  { label: "Accounts", glyph: "user", items: navItems("About Trading", "Accounts") },
  { label: "Analysis", glyph: "chart", items: navItems("Market Analysis") },
];

const figuresPanel = (
  <div className={`animate-pass-in p-6 sm:p-7 ${lightCard}`}>
    <div className={`relative isolate overflow-hidden rounded-[1.25rem] p-5 text-white ${purpleFill}`}>
      <Ribbons id="why-hero" tone="dark" className="inset-0 h-full w-full" />
      <p className="text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Trusted community of traders</p>
      <p className="mt-2 font-display text-xl leading-snug font-bold">A leading CFD provider, regulated in various jurisdictions.</p>
    </div>
    <dl className="mt-4 grid grid-cols-3 gap-2">
      {whyFigures.map((f) => (
        <div key={f.label} className="flex flex-col-reverse rounded-2xl bg-surface-muted p-3 text-center ring-1 ring-brand-300/40">
          <dt className="mt-1 text-[11px] leading-tight text-muted sm:text-xs">{f.label}</dt>
          <dd className="font-display text-2xl font-bold text-ink tabular-nums sm:text-3xl">{f.value}</dd>
        </div>
      ))}
    </dl>
    <ul className="mt-4 grid gap-2">
      {whyTrust.map((t, i) => (
        <li
          key={t.title}
          style={{ animationDelay: `${300 + i * 120}ms` }}
          className="animate-pass-in flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-brand-300/40"
        >
          <Tile glyph={t.glyph} size="sm" />
          <span className="text-sm font-semibold text-ink">{t.title}</span>
          <Glyph name="check" className="ml-auto size-4 text-brand-700" strokeWidth={2.4} />
        </li>
      ))}
    </ul>
  </div>
);

export default function WhyPipzePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about-us" }, { label: "Why Pipze?" }]}
          eyebrow="Why Pipze"
          title={
            <>
              Why <span>Pipze?</span>
            </>
          }
          text={whyHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open an Account
              </ButtonLink>
              <ButtonLink href="#get-in-touch" variant="outline" size="lg">
                Get in Touch
              </ButtonLink>
            </>
          }
          aside={figuresPanel}
        />

        <Section tone="dark" glow="top">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <SectionHeading
              eyebrow="1,000+ CFD products"
              title={
                <>
                  Trade Better <span>With Pipze</span>
                </>
              }
            />
            <Reveal className="space-y-4 text-base leading-relaxed text-muted">
              {tradeBetter.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
          <div className="mt-12">
            <OfferTabs tabs={tabs} />
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Peace of mind"
            title={
              <>
                Built on <span>Trust</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {whyTrust.map((t, i) => (
              <Reveal key={t.title} delay={i * 90} className={`group relative isolate flex flex-col overflow-hidden p-7 transition hover:-translate-y-1 sm:p-8 ${lightCard}`}>
                <span aria-hidden className="absolute -right-8 -bottom-8 -z-10 text-brand-700/5">
                  <Glyph name={t.glyph} className="size-48" strokeWidth={1} />
                </span>
                <Tile glyph={t.glyph} size="lg" />
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="muted" id="get-in-touch">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Have a Question?"
                title={
                  <>
                    Get in <span>Touch</span>
                  </>
                }
                text="Send us a message and our team will get back to you."
              />
              <ul className="mt-8 grid gap-3">
                {[
                  { icon: "call" as const, label: "Phone Support", value: company.phone, href: links.phone },
                  { icon: "mail" as const, label: "Email", value: company.email, href: company.emailHref },
                  { icon: "chat" as const, label: "WhatsApp", value: "Chat With Us", href: links.whatsapp },
                ].map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 ${lightCard}`}
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                        <StrokeIcon name={c.icon} className="size-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold text-muted">{c.label}</span>
                        <span className="font-display font-bold text-ink">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Reveal variant="right">
              <ContactForm variant="short" />
            </Reveal>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
