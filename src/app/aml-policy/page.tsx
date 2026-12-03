import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { amlPolicy } from "@/content/legal/aml-policy";

export const metadata: Metadata = { title: "AML Policy | Pipze", description: amlPolicy.summary };

export default function AmlPolicyPage() {
  return <LegalDocument doc={amlPolicy} />;
}
