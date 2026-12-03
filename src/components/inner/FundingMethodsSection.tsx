import { Glyph } from "@/components/art/Art";
import { MethodMark, lightCard } from "@/components/inner/FundingFeesArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import type { FundingMethod } from "@/content/funding-overview";

type Props = {
  methods: FundingMethod[];
  // The live "Withdrawals" tab repeats the deposit table, so it jumps to the withdrawal guide instead.
  withdrawalsHref: string;
};

export function FundingMethodsSection({ methods, withdrawalsHref }: Props) {
  return (
    <Section tone="muted" id="payment-methods">
      <div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading align="left" eyebrow="Empowering Traders Worldwide" title={<>Deposit <span>Methods</span></>} />
          <nav aria-label="Deposits and withdrawals" className="flex rounded-full bg-white p-1 ring-1 ring-brand-300/40">
            <span aria-current="page" className="grid min-h-10 place-items-center rounded-full bg-brand-700 px-5 text-sm font-semibold text-white">
              Deposits
            </span>
            <a href={withdrawalsHref} className="grid min-h-10 place-items-center rounded-full px-5 text-sm font-semibold text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-brand-700">
              Withdrawals
            </a>
          </nav>
        </div>

        <Reveal className={`mt-10 overflow-x-auto ${lightCard}`}>
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-surface-muted text-xs tracking-wider text-muted uppercase">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Payment Method</th>
                <th scope="col" className="px-6 py-4 font-semibold">Minimum Amount</th>
                <th scope="col" className="px-6 py-4 font-semibold">Commission</th>
                <th scope="col" className="px-6 py-4 font-semibold">Execution Time</th>
                <th scope="col" className="px-6 py-4"><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {methods.map((m) => (
                <tr key={m.name} className="border-t border-line transition hover:bg-surface-muted/60">
                  <th scope="row" className="px-6 py-4">
                    <span className="flex items-center gap-3">
                      <MethodMark brand={m.brand} />
                      <span className="font-display text-base font-semibold text-ink">{m.name}</span>
                    </span>
                  </th>
                  <td className="px-6 py-4 font-semibold text-ink tabular-nums">{m.minimum}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-brand-950">{m.commission}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-ink">
                      <Glyph name={m.execution === "Instant" ? "bolt" : "clock"} className="size-4 text-brand-700" />
                      {m.execution}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a
                      href={links.register}
                      className="inline-flex min-h-10 items-center rounded-full border border-brand-700/20 px-4 text-xs font-bold tracking-wide whitespace-nowrap text-brand-700 uppercase transition hover:bg-brand-700 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-700"
                    >
                      {m.requiresVerification ? "Get Verified First" : "Make a Deposit"}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </Section>
  );
}
