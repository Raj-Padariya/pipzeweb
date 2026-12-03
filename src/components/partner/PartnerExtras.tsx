import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Line, goldBadge, lightCard } from "@/components/academy/AcademyArt";
import { links } from "@/content/site";
import { partnerPaths, type PartnerArticle } from "@/content/partner-extra";

/** Closing light band: heading on the left, contact / register actions on the right. */
export function PartnerContactBand({ eyebrow = "Have a Question?", title, text }: { eyebrow?: string; title?: ReactNode; text: string }) {
  return (
    <Section tone="light">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
        <SectionHeading
          align="left"
          eyebrow={eyebrow}
          title={
            title ?? (
              <>
                Get in <span>touch</span>
              </>
            )
          }
          text={text}
        />
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <ButtonLink href={partnerPaths.contact} size="lg">
            Contact the Partner Team
          </ButtonLink>
          <ButtonLink href={links.register} variant="outline" size="lg">
            Become a partner
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}

/** Numbered article cards linking out to the live blog posts. */
export function PartnerArticleGrid({ articles }: { articles: PartnerArticle[] }) {
  return (
    <ul className="mt-12 grid gap-5 md:grid-cols-2">
      {articles.map((article, i) => (
        <li key={article.href}>
          <Reveal delay={(i % 2) * 80} className={`group flex h-full gap-5 p-6 ${lightCard}`}>
            <span aria-hidden className={`size-12 text-base transition group-hover:-rotate-6 ${goldBadge}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col">
              <h3 className="font-display text-xl leading-snug font-bold text-ink">{article.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-700 transition group-hover:gap-2.5"
              >
                Read more <Line name="link" className="size-4" />
              </a>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
