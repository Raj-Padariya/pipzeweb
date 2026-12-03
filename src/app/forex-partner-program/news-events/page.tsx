import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerArticleGrid } from "@/components/partner/PartnerExtras";
import { IconTile, NewsDeskScene, darkCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { partnerArticles, partnerPaths } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Partner News & Events | Pipze",
  description: "Daily trading articles and partner updates for Pipze affiliates and IBs.",
};

export default function PartnerNewsEventsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "News & Events" }]}
          eyebrow="News & Event"
          title={
            <>
              Partner news & <span>insights</span>
            </>
          }
          text="Trading articles, IB growth guides and partner updates from the Pipze team."
          actions={
            <>
              <ButtonLink href="#daily" size="lg">
                Latest Articles
              </ButtonLink>
              <ButtonLink href={partnerPaths.newsMore} variant="outline" size="lg">
                View More
              </ButtonLink>
            </>
          }
          aside={<NewsDeskScene id="partner-news" label="Daily Trading" headline={partnerArticles[3].title} />}
        />

        <Section tone="light" id="daily" className="scroll-mt-20">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Daily Trading"
              title={
                <>
                  Latest <span>articles</span>
                </>
              }
            />
            <ButtonLink href={partnerPaths.newsMore} variant="outline" size="lg">
              View More
            </ButtonLink>
          </div>
          <PartnerArticleGrid articles={partnerArticles.slice(0, 4)} />
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="Weekly Trading"
            title={
              <>
                Weekly <span>analysis</span>
              </>
            }
          />
          <Reveal className={`mt-10 flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between ${darkCard}`}>
            <Ribbons id="partner-weekly" tone="dark" className="inset-0 h-full w-full" />
            <div className="flex items-center gap-5">
              <IconTile name="calendar" tone="dark" />
              <p className="text-base text-white/70">No weekly trading analysis is available right now. Check back soon, or browse the daily articles.</p>
            </div>
            <ButtonLink href={partnerPaths.overview} variant="outline" size="lg">
              Back to Partner Program
            </ButtonLink>
          </Reveal>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
