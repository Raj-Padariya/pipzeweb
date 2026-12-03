import type { Metadata } from "next";
import { TermsPage } from "@/components/promotions/TermsPage";
import { tourTerms } from "@/content/promotions-terms";

export const metadata: Metadata = {
  title: "Trade & Win Tour Terms & Conditions | Pipze",
  description: "Terms & Conditions for Trade & Win tour rewards: eligibility, non-transferability, booking, travel documents, claims and cancellations.",
};

export default function TradeWinTourTermsPage() {
  return <TermsPage doc={tourTerms} />;
}
