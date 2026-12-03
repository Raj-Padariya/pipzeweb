import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PartnerArticleGrid, PartnerContactBand } from "@/components/partner/PartnerExtras";
import { NewsDeskScene } from "@/components/academy/AcademyArt";
import { partnerArticles, partnerPaths } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "All Partner Articles | Pipze News & Events",
  description: "Every daily trading article and IB guide from the Pipze partner news desk.",
};

export default function PartnerNewsMorePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Partner Program", href: "/forex-partner-program/overview" },
            { label: "News & Events", href: partnerPaths.news },
            { label: "View More" },
          ]}
          eyebrow="Daily Trading"
          title={
            <>
              All partner <span>articles</span>
            </>
          }
          text="IB growth guides, payout explainers and trading insights — the full Pipze partner archive."
          actions={
            <>
              <ButtonLink href="#articles" size="lg">
                Browse articles
              </ButtonLink>
              <ButtonLink href={partnerPaths.news} variant="outline" size="lg">
                Back to News & Events
              </ButtonLink>
            </>
          }
          aside={<NewsDeskScene id="partner-news-more" label="Archive" headline={partnerArticles[5].title} />}
        />

        <Section tone="light" id="articles" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow={`${partnerArticles.length} articles`}
            title={
              <>
                Daily <span>trading</span>
              </>
            }
          />
          <PartnerArticleGrid articles={partnerArticles} />
        </Section>

        <PartnerContactBand eyebrow="Grow with Pipze" text="Ready to put these insights to work? Talk to our partner team about the IB and Affiliate programs." />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
