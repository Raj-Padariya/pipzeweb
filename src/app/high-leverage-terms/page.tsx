import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { highLeverageTerms } from "@/content/legal/high-leverage-terms";

export const metadata: Metadata = { title: "High Leverage Terms | Pipze", description: highLeverageTerms.summary };

export default function HighLeverageTermsPage() {
  return <LegalDocument doc={highLeverageTerms} />;
}
