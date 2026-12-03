import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Glyph } from "@/components/art/Art";
import { links } from "@/content/site";
import { promoCrumb, promoTermsLinks } from "@/content/promotions";
import type { TermsBlock, TermsDoc } from "@/content/promotions-terms";
import { PromoStage } from "./PromoArt";
import { TermsToc } from "./TermsToc";

function Block({ block }: { block: TermsBlock }) {
  switch (block.kind) {
    case "p":
      return <p>{block.text}</p>;
    case "subhead":
      return <h3 className="pt-2 font-display text-lg font-bold text-ink">{block.text}</h3>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
              <span>{item}</span>
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl ring-1 ring-brand-300/40">
          <table className="w-full min-w-[28rem] text-left text-sm">
            {block.head && (
              <thead className="bg-brand-950 text-xs tracking-wider text-white/80 uppercase">
                <tr>
                  {block.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-line first:border-t-0 odd:bg-surface-muted/60">
                  {row.map((cell, ci) =>
                    ci === 0 ? (
                      <th key={ci} scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                        {cell}
                      </th>
                    ) : (
                      <td key={ci} className="px-4 py-3 align-top">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note": {
      const warn = block.tone === "warn";
      return (
        <div className={`flex gap-3 rounded-2xl p-4 sm:p-5 ${warn ? "bg-gold-400/15 ring-1 ring-gold-500/40" : "bg-brand-700/[0.06] ring-1 ring-brand-300/50"}`}>
          <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full ${warn ? "bg-gold-400 text-brand-950" : "bg-brand-700 text-white"}`}>
            <Glyph name="info" className="size-4" strokeWidth={2.4} />
          </span>
          <div>
            <p className="font-semibold text-ink">{block.title}</p>
            <p className="mt-1">{block.text}</p>
          </div>
        </div>
      );
    }
    case "facts":
      return (
        <dl className="grid gap-3 sm:grid-cols-2">
          {block.items.map((f) => (
            <div key={f.label} className="rounded-2xl bg-surface-muted p-4 ring-1 ring-brand-300/30">
              <dt className="text-xs font-bold tracking-[0.14em] text-brand-700 uppercase">{f.label}</dt>
              <dd className="mt-1.5 text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "steps":
      return (
        <ol className="grid gap-3 sm:grid-cols-2">
          {block.items.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-2xl bg-surface-muted p-4 ring-1 ring-brand-300/30">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-400 font-display text-sm font-bold text-brand-950">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-ink">{s.title}</p>
                <p className="mt-1">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );
  }
}

function SummaryCard({ doc }: { doc: TermsDoc }) {
  return (
    <PromoStage id={`terms-${doc.slug}`}>
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-gold-400 text-brand-950">
          <Glyph name="document" className="size-6" />
        </span>
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">At a glance</p>
          <p className="font-display text-lg font-bold">{doc.title}</p>
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3">
        {doc.summary.map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-4 text-brand-950 shadow-[0_18px_30px_-20px_rgb(10_2_25/0.8)]">
            <dt className="text-[11px] font-bold tracking-[0.14em] text-brand-700 uppercase">{s.label}</dt>
            <dd className="mt-1 font-display text-lg leading-tight font-bold">{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 flex items-center gap-2 text-xs text-white/60">
        <Glyph name="clock" className="size-4 text-gold-400" />
        {doc.sections.length} clauses · read in full before taking part
      </p>
    </PromoStage>
  );
}

/** Long-form promotion terms: hero summary, sticky clause navigation and numbered clauses. */
export function TermsPage({ doc }: { doc: TermsDoc }) {
  const toc = doc.sections.map((s) => ({ id: s.id, title: s.title }));
  // The hero marker never wraps, so only the last word gets it.
  const split = doc.title.lastIndexOf(" ");
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, promoCrumb, { label: doc.crumb }]}
          eyebrow={doc.eyebrow}
          title={
            <>
              {doc.title.slice(0, split)} <span>{doc.title.slice(split + 1)}</span>
            </>
          }
          text={doc.intro}
          actions={
            <>
              <ButtonLink href={`#${doc.sections[0].id}`} size="lg">
                Read the terms
              </ButtonLink>
              <ButtonLink href={doc.back.href} variant="outline" size="lg">
                {doc.back.label}
              </ButtonLink>
            </>
          }
          aside={<SummaryCard doc={doc} />}
        />

        <Section tone="muted">
          <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <TermsToc items={toc} />
              <div className="mt-4 hidden rounded-[1.5rem] bg-brand-950 p-5 text-white lg:block">
                <p className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">Other promotion terms</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {promoTermsLinks
                    .filter((l) => !l.href.endsWith(doc.slug))
                    .map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="text-white/75 hover:text-gold-300">
                          {l.label}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>

            <article className="min-w-0 rounded-[2rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_24px_60px_-40px_rgb(61_23_102/0.45)] sm:p-10">
              {doc.issuer && (
                <div className="mb-10 rounded-[1.5rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] p-6 text-white">
                  <p className="font-display text-xl font-bold">{doc.issuer.title}</p>
                  <p className="mt-1 text-sm text-white/70">{doc.issuer.subtitle}</p>
                  <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    {doc.issuer.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="text-[11px] font-bold tracking-[0.16em] text-gold-400 uppercase">{f.label}</dt>
                        <dd className="mt-1 text-sm text-white/90">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {doc.preface && (
                <div className="mb-10 text-[0.95rem] leading-relaxed text-muted">
                  <Block block={doc.preface} />
                </div>
              )}

              <ol className="space-y-12">
                {doc.sections.map((s, i) => (
                  <li key={s.id} id={s.id} className="scroll-mt-28">
                    <h2 className="flex items-baseline gap-3 border-b border-line pb-3 font-display text-xl font-bold text-ink sm:text-2xl">
                      <span className="text-gold-500 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </h2>
                    <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-muted">
                      {s.blocks.map((b, bi) => (
                        <Block key={bi} block={b} />
                      ))}
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">{doc.footer}</p>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink href={doc.back.href} variant="outline-light" size="sm">
                    {doc.back.label}
                  </ButtonLink>
                  <ButtonLink href={links.email} size="sm">
                    Contact Support
                  </ButtonLink>
                </div>
              </div>
            </article>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
