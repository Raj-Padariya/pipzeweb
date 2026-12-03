import type { Metadata } from "next";
import { TermsPage } from "@/components/promotions/TermsPage";
import { goldMissionTerms } from "@/content/promotions-terms";

export const metadata: Metadata = {
  title: "Gold Mission Terms & Conditions | Pipze",
  description: "Gold Mission — $500 cash prize for 30 traders. Deposit $1,000+ and trade 150 lots of XAUUSD between 1 and 30 September 2026. Full terms.",
};

export default function GoldMissionTermsPage() {
  return <TermsPage doc={goldMissionTerms} />;
}
