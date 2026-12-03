import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { ibAgreementHybrid } from "@/content/legal/introducing-broker-agreement-hybrid";

export const metadata: Metadata = { title: "IB Agreement (Hybrid) | Pipze", description: ibAgreementHybrid.summary };

export default function IbAgreementHybridPage() {
  return <LegalDocument doc={ibAgreementHybrid} />;
}
