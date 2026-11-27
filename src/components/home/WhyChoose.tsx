import { links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhyChooseGrid } from "./WhyChooseGrid";

export function WhyChoose() {
  return (
    <Section tone="dark" glow="top">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          label="Why Pipze"
          title={
            <>
              Why Choose <span>Pipze</span>?
            </>
          }
          text="Trade the world with a true STP broker."
        />
        <ButtonLink href={links.register} className="rounded-full">
          Open Live Account
        </ButtonLink>
      </div>

      <Reveal delay={120} className="mt-12">
        <WhyChooseGrid />
      </Reveal>
    </Section>
  );
}
