import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { refundPolicy } from "@/content/legal/refund-policy";

export const metadata: Metadata = { title: "Refund Policy | Pipze", description: refundPolicy.summary };

export default function RefundPolicyPage() {
  return <LegalDocument doc={refundPolicy} />;
}
