import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import type { FundingMethod } from "@/content/funding-overview";

type Props = {
  methods: FundingMethod[];
  imageDir: string;
  // The live "Withdrawals" tab repeats the deposit table, so it jumps to the withdrawal guide instead.
  withdrawalsHref: string;
};

export function FundingMethodsSection({ methods, imageDir, withdrawalsHref }: Props) {
  const img = (file: string) => `${imageDir}/${file}`;

  return (
    <section id="payment-methods" className="relative isolate overflow-hidden py-20 sm:py-24">
      <Image src={img("payment-back.webp")} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-surface-muted/90" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading align="left" eyebrow="Empowering Traders Worldwide" title={<>Deposit <span>Methods</span></>} />
          <nav aria-label="Deposits and withdrawals" className="flex rounded-full border border-line bg-white p-1">
            <span aria-current="page" className="grid min-h-10 place-items-center rounded-full bg-brand-700 px-5 text-sm font-semibold text-white">
              Deposits
            </span>
            <a href={withdrawalsHref} className="grid min-h-10 place-items-center rounded-full px-5 text-sm font-semibold text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-brand-700">
              Withdrawals
            </a>
          </nav>
        </div>

        <Reveal className="mt-10 overflow-x-auto rounded-[24px] border border-line bg-white">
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
                    {m.logo ? (
                      <Image src={img(m.logo.file)} alt={m.name} width={m.logo.width} height={m.logo.height} className="h-7 w-auto max-w-[120px] object-contain object-left" />
                    ) : (
                      <span className="font-display text-base font-bold text-ink">{m.name}</span>
                    )}
                  </th>
                  <td className="px-6 py-4 font-mono font-semibold text-ink">{m.minimum}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">{m.commission}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-ink">
                      <Image src="/images/funding/overview/lightning.svg" alt="" width={16} height={16} />
                      {m.execution}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a
                      href={links.register}
                      className="inline-flex min-h-10 items-center rounded-xl border border-brand-700/20 px-4 text-xs font-bold tracking-wide whitespace-nowrap text-brand-700 uppercase transition hover:bg-brand-700 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-700"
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
    </section>
  );
}
