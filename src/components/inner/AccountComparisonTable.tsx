import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";

type AccountComparisonTableProps = {
  accounts: readonly string[];
  recommended?: string;
  rows: { label: string; values: string[] }[];
};

export function AccountComparisonTable({ accounts, recommended, rows }: AccountComparisonTableProps) {
  return (
    <Reveal className="mt-12 overflow-x-auto rounded-[28px] border border-line bg-white shadow-sm">
      <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
        <caption className="sr-only">Trading Account Comparison</caption>
        <thead>
          <tr>
            <th scope="col" className="sticky left-0 z-10 w-52 bg-white p-5 align-bottom text-xs font-semibold tracking-wide text-muted uppercase">
              Account type
            </th>
            {accounts.map((name) => {
              const isRecommended = name === recommended;
              return (
                <th key={name} scope="col" className={`p-5 align-bottom ${isRecommended ? "bg-brand-700/[0.06]" : ""}`}>
                  {isRecommended && (
                    <span className="mb-2 inline-block rounded-full bg-gold-400 px-2.5 py-0.5 text-[11px] font-bold text-brand-950">Recommended</span>
                  )}
                  <span className="block font-display text-lg font-bold text-ink">{name}</span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-line">
              <th scope="row" className="sticky left-0 z-10 bg-white px-5 py-3.5 font-medium text-ink">
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td
                  key={accounts[i]}
                  className={`px-5 py-3.5 text-muted ${accounts[i] === recommended ? "bg-brand-700/[0.06] font-medium text-brand-800" : ""}`}
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-line">
            <th scope="row" className="sticky left-0 z-10 bg-white p-5">
              <span className="sr-only">Open account</span>
            </th>
            {accounts.map((name) => (
              <td key={name} className={`p-5 ${name === recommended ? "bg-brand-700/[0.06]" : ""}`}>
                <ButtonLink href={links.register} size="sm" variant={name === recommended ? "primary" : "outline"}>
                  Trade Now
                </ButtonLink>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </Reveal>
  );
}
