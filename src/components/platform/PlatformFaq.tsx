import type { ReactNode } from "react";
import { Faq, type FaqItem } from "@/components/inner/Faq";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const defaultTitle = (
  <>
    Frequently Asked <span>Questions</span>
  </>
);

export function PlatformFaq({ items, title = defaultTitle }: { items: FaqItem[]; title?: ReactNode }) {
  return (
    <Section tone="muted" id="faq">
      <SectionHeading eyebrow="FAQ" title={title} />
      <Faq items={items} />
    </Section>
  );
}
