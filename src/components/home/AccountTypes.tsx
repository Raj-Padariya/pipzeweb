import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HomeAccountTabs } from "./HomeAccountTabs";

export function AccountTypes() {
  return (
    <Section tone="light">
      <SectionHeading
        align="center"
        label="Account Types"
        eyebrow="Empowering Traders Worldwide"
        title={
          <>
            We understand your <span>trading requirements</span>.
          </>
        }
        text="Pipze is the best forex trading platform for beginners and experienced traders alike. Available in Latin America, Thailand, Philippines, China, India, Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, and the UAE, it simplifies forex trading with powerful features and swift execution. Whether you're new to forex trading or a pro, our platform offers excellent customer support to help you trade confidently. Get started in less than 2 minutes!"
      />

      <HomeAccountTabs />
    </Section>
  );
}
