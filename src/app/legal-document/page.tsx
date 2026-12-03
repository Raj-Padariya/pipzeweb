import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { legalIndex } from "@/content/legal";

export const metadata: Metadata = {
  title: "Legal Documents | Pipze",
  description: "Pipze Market Limited policies, agreements, disclosures and terms.",
};

export default function LegalDocumentsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Legal Documents" }]} eyebrow="Legal" title="Legal Document" />

        <section className="bg-surface py-14 text-ink sm:py-20">
          <ul className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
            {legalIndex.map((doc) => (
              <li key={doc.href}>
                <Link
                  href={doc.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-[#3a1d70] hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a1d70]"
                >
                  <span aria-hidden className="flex size-10 items-center justify-center rounded-xl bg-[#3a1d70] text-white">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" strokeLinejoin="round" />
                      <path d="M14 3v5h5M9 13h6M9 17h6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h2 className="mt-5 text-lg font-bold text-[#2a1260]">{doc.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{doc.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:text-brand-500">
                    Read document
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m6 4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
