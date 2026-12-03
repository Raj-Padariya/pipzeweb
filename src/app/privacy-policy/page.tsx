import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { privacyPolicy } from "@/content/legal/privacy-policy";

export const metadata: Metadata = { title: "Privacy Policy | Pipze", description: privacyPolicy.summary };

export default function PrivacyPolicyPage() {
  return <LegalDocument doc={privacyPolicy} />;
}
