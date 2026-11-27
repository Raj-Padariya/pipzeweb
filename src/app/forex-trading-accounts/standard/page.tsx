import type { Metadata } from "next";
import { AccountDetailView } from "@/components/inner/AccountDetailView";
import { accountPages } from "@/content/account-types";

const page = accountPages.standard;

export const metadata: Metadata = { title: `${page.title} | Pipze`, description: page.heroText };

export default function StandardAccountPage() {
  return <AccountDetailView page={page} />;
}
