import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HomeAccountTabs } from "./HomeAccountTabs";

export function AccountTypes() {
  return (
    <Section tone="light">
      {/* Intro sits beside the heading instead of under it, so the section does not grow tall and empty on the right. */}
      <div className="grid items-end gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <SectionHeading
          label="Account Types"
          eyebrow="Empowering Traders Worldwide"
          title={
            <>
              We understand your <span>trading requirements</span>.
            </>
          }
        />
        <p className="text-base leading-relaxed text-muted lg:pb-1">
          Pipze is the best forex trading platform for beginners and experienced traders alike. Available in Latin America, Thailand, Philippines, China, India, Bahrain,
          Kuwait, Oman, Qatar, Saudi Arabia, and the UAE, it simplifies forex trading with powerful features and swift execution. Whether you&apos;re new to forex trading
          or a pro, our platform offers excellent customer support to help you trade confidently. Get started in less than 2 minutes!
        </p>
      </div>

      <HomeAccountTabs />
    </Section>
  );
}
