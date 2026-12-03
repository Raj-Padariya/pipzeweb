import type { Metadata } from "next";
import { TermsPage } from "@/components/promotions/TermsPage";
import { scratchWinTerms } from "@/content/promotions-terms";

export const metadata: Metadata = {
  title: "Scratch & Win Terms & Conditions | Pipze",
  description: "Official Terms & Conditions of the Pipze Scratch & Win promotion: eligibility, card distribution, lot requirement, eligible instruments and conversion rules.",
};

export default function ScratchWinTermsPage() {
  return <TermsPage doc={scratchWinTerms} />;
}
