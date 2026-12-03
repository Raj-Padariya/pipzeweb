import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import type { LegalBlock, LegalDoc } from "@/content/legal/types";

const LIVE_ORIGIN = "https://www.pipze.com";

function BackLink() {
  return (
    <Link href="/legal-document" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-500">
      <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 4 6 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      All legal documents
    </Link>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p className="leading-relaxed text-muted">{block}</p>;

  if ("h" in block) return <h3 className="pt-2 text-lg font-semibold text-ink">{block.h}</h3>;

  if ("list" in block) {
    const ListTag = block.ordered ? "ol" : "ul";
    return (
      <ListTag className={`space-y-2 pl-5 leading-relaxed text-muted marker:text-brand-600 ${block.ordered ? "list-decimal" : "list-disc"}`}>
        {block.list.map((item) => (
          <li key={item} className="pl-1">
            {item}
          </li>
        ))}
      </ListTag>
    );
  }

  if ("terms" in block) {
    return (
      <dl className="divide-y divide-line overflow-hidden rounded-xl border border-line">
        {block.terms.map(([term, text]) => (
          <div key={term} className="grid gap-1 px-5 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
            <dt className="font-semibold text-ink">{term}</dt>
            <dd className="leading-relaxed text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <div className="rounded-xl border-l-4 border-[#3a1d70] bg-surface-muted px-5 py-4">
      {block.title && <p className="font-semibold text-ink">{block.title}</p>}
      <p className={`leading-relaxed text-muted ${block.title ? "mt-1" : ""}`}>{block.note}</p>
    </div>
  );
}

export function LegalDocument({ doc }: { doc: LegalDoc }) {
  const liveUrl = `${LIVE_ORIGIN}/${doc.slug}`;

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Legal Documents", href: "/legal-document" }, { label: doc.title }]}
          eyebrow="Legal"
          title={doc.title}
          text={doc.summary}
        />

        <section className="bg-surface py-14 text-ink sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:px-8">
            <aside className="hidden lg:block">
              <nav aria-label="On this page" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
                <p className="text-xs font-semibold tracking-wider text-muted uppercase">On this page</p>
                <ol className="mt-4 space-y-1 border-l border-line">
                  {doc.sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-muted hover:border-[#3a1d70] hover:text-ink"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 border-t border-line pt-5">
                  <BackLink />
                </div>
              </nav>
            </aside>

            <article className="max-w-3xl min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                {doc.lastUpdated ? (
                  <p className="text-sm text-muted">
                    Last updated: <time className="font-semibold text-ink">{doc.lastUpdated}</time>
                  </p>
                ) : (
                  <span />
                )}
                <span className="lg:hidden">
                  <BackLink />
                </span>
              </div>

              {doc.partial && (
                <div className="mt-8 rounded-xl border border-gold-500/60 bg-gold-300/20 px-5 py-4 text-sm leading-relaxed text-ink">
                  This page reproduces part of the {doc.title}. Read the complete, authoritative text on{" "}
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-2">
                    pipze.com/{doc.slug}
                  </a>
                  .
                </div>
              )}

              {doc.intro && (
                <div className="mt-8 space-y-5">
                  {doc.intro.map((b, i) => (
                    <Block key={i} block={b} />
                  ))}
                </div>
              )}

              {doc.sections.map((s) => (
                <section key={s.id} id={s.id} className="mt-12 scroll-mt-32">
                  <h2 className="text-2xl font-bold text-[#2a1260] sm:text-[1.75rem]">{s.heading}</h2>
                  <div className="mt-5 space-y-5">
                    {s.blocks.map((b, i) => (
                      <Block key={i} block={b} />
                    ))}
                  </div>
                </section>
              ))}

              <div className="mt-14 border-t border-line pt-6">
                <BackLink />
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
