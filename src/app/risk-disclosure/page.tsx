import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { riskDisclosure } from "@/content/legal/risk-disclosure";

export const metadata: Metadata = { title: "Risk Disclosure | Pipze", description: riskDisclosure.summary };

export default function RiskDisclosurePage() {
  return <LegalDocument doc={riskDisclosure} />;
}
