import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { kycPolicy } from "@/content/legal/kyc-policy";

export const metadata: Metadata = { title: "KYC Policy | Pipze", description: kycPolicy.summary };

export default function KycPolicyPage() {
  return <LegalDocument doc={kycPolicy} />;
}
