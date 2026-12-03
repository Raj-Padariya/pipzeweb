import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { dataProtectionNotice } from "@/content/legal/data-protection-notice";

export const metadata: Metadata = { title: "Data Protection Notice | Pipze", description: dataProtectionNotice.summary };

export default function DataProtectionNoticePage() {
  return <LegalDocument doc={dataProtectionNotice} />;
}
