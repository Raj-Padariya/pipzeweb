import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { generalDisclaimer } from "@/content/legal/general-disclaimer";

export const metadata: Metadata = { title: "General Disclaimer | Pipze", description: generalDisclaimer.summary };

export default function GeneralDisclaimerPage() {
  return <LegalDocument doc={generalDisclaimer} />;
}
