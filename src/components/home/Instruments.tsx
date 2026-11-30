import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HomeMarketTabs } from "./HomeMarketTabs";

export function Instruments() {
  return (
    <Section tone="muted">
      <SectionHeading
        align="center"
        label="Market Instruments"
        eyebrow="True STP Trading with Full Transparency"
        title={
          <>
            Globally <span>STP Broker</span>.
          </>
        }
        text="Move forward confidently and trade likes a pro. Pipze, best forex trading platform, brings you a modern trading platform that simplifies forex trading with powerful features, swift execution, currency exchange trading, and excellent customer support. Get started in less than 5 minutes!"
      />

      <HomeMarketTabs />
    </Section>
  );
}
