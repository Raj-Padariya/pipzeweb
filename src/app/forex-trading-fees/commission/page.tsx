import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { CommissionTicketPanel } from "@/components/inner/CommissionTicketPanel";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { COMMISSION_PER_SIDE, commissionHero, commissionRows, commissionTable, whatIsCommission } from "@/content/fees-commission";

export const metadata: Metadata = { title: "Commission | Pipze", description: commissionHero.text };

const img = (file: string) => `/images/fees/commission/${file}`;

export default function CommissionPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Trading Fees" }, { label: "Commission" }]}
          eyebrow="Trading Fees"
          title={<span>Commission</span>}
          text={commissionHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="#commission-table" variant="outline" size="lg">
                View charges
              </ButtonLink>
            </>
          }
          aside={<CommissionTicketPanel />}
          banner={img("banner.webp")}
        />

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-16">
            <Reveal className="flex flex-col items-start gap-5">
              <span className="grid size-16 shrink-0 place-items-center rounded-3xl bg-brand-700/10">
                <Image src={img("spread-calculate.webp")} alt="Spread Calculate" width={25} height={24} className="size-7" />
              </span>
              <SectionHeading
                align="left"
                eyebrow="Trading costs"
                title={
                  <>
                    What is <span>Commission?</span>
                  </>
                }
              />
            </Reveal>
            <Reveal variant="right" className="space-y-4 text-base leading-relaxed text-muted">
              {whatIsCommission.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top" id="commission-table">
          <SectionHeading
            eyebrow="Zero Spread"
            title={
              <>
                Zero Spread Account Commission <span>Charges</span>
              </>
            }
            text={commissionTable.text}
          />
          <Reveal className="band-card mt-12 overflow-hidden rounded-[28px]">
            <div className="border-b border-line px-6 py-5">
              <h3 className="font-display text-lg font-bold text-ink">{commissionTable.byLotsTitle}</h3>
              <p className="mt-1 text-sm text-muted">{commissionTable.byLotsText}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <thead className="bg-surface-muted text-xs tracking-wider text-muted uppercase">
                  <tr>
                    {commissionTable.columns.map((c) => (
                      <th key={c} scope="col" className="px-6 py-3 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {commissionRows.map((row) => (
                    <tr key={row.code} className="border-t border-line transition-colors hover:bg-brand-700/[0.03]">
                      <th scope="row" className="px-6 py-4 font-normal">
                        <span className="block font-semibold text-ink">{row.code}</span>
                        <span className="text-xs text-muted">{row.name}</span>
                      </th>
                      <td className="px-6 py-4">
                        <span className="block font-mono font-semibold text-accent">AUD ${COMMISSION_PER_SIDE}</span>
                        <span className="text-xs text-muted">(round turn ${COMMISSION_PER_SIDE * 2})</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
