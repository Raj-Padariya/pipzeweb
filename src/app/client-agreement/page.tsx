import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { clientAgreement } from "@/content/legal/client-agreement";

export const metadata: Metadata = { title: "Client Agreement | Pipze", description: clientAgreement.summary };

export default function ClientAgreementPage() {
  return <LegalDocument doc={clientAgreement} />;
}
