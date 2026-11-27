import Image from "next/image";
import { footerColumns, legalLinks, links, socials } from "@/content/site";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { FooterExplorer } from "./FooterExplorer";

const socialIcons: Record<(typeof socials)[number]["label"], string> = {
  Facebook: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z",
  Instagram:
    "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 3c-2.4 0-2.7 0-3.7.1C5.2 3.2 3.2 5.2 3.1 8.3 3 9.3 3 9.6 3 12s0 2.7.1 3.7c.1 3.1 2.1 5.1 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.1-.1 5.1-2.1 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.1-3.1-2.1-5.1-5.2-5.2C14.7 3 14.4 3 12 3Z",
  YouTube: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z",
  LinkedIn: "M6.9 8.8H3.6V20h3.3V8.8ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.8c0-3-1.6-5.2-4.6-5.2-1.4 0-2.4.8-2.8 1.5V8.8H9.8V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9s1.9 1.7 1.9 3V20h3.3v-6.2Z",
  Pinterest:
    "M12 2.5a9.5 9.5 0 0 0-3.5 18.3c-.1-.8-.2-2 0-2.8l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.7 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.3-4.4-4.3-3 0-4.8 2.3-4.8 4.6 0 .9.4 1.9.8 2.4l.1.4-.3 1.2c0 .2-.2.3-.4.2-1.3-.6-2.2-2.6-2.2-4.2 0-3.4 2.5-6.6 7.2-6.6 3.8 0 6.7 2.7 6.7 6.3 0 3.7-2.4 6.8-5.6 6.8-1.1 0-2.2-.6-2.5-1.3l-.7 2.6c-.2 1-.9 2.2-1.4 2.9A9.5 9.5 0 1 0 12 2.5Z",
  X: "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.2 4.7H5.4l11.3 14.5Z",
};

const contacts = [
  {
    title: "Phone Support",
    text: "+1 7195639171",
    href: links.phone,
    icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  },
  { title: "Email", text: "support@pipze.com", href: links.email, icon: "M4 6h16v12H4z M4 7l8 6 8-6" },
  {
    title: "Help Center",
    text: "Explore step-by-step guides, FAQs, and tutorials",
    href: links.helpCenter,
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6 M12 17h.01",
  },
  {
    title: "Submit a Ticket",
    text: "Raise a support request — we'll get back within 24 hours.",
    href: links.helpCenter,
    icon: "M3 9V7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a3 3 0 0 0 0 6v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a3 3 0 0 0 0-6Z M14 6v2 M14 11v2 M14 16v2",
  },
];

const addresses = [
  { title: "Physical address", text: "1st Floor, Place Creole Building, Rodney Village, Rodney Bay, Gros Islet." },
  { title: "Office Address", text: "Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia" },
];

const ARROW_UP_RIGHT = "M7 17 17 7 M8 7h9v9";
const PIN = "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z";

function StrokeIcon({ d, className }: { d: string; className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}

const eyebrow = "text-[11px] font-bold tracking-[0.16em] uppercase";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="theme-dark relative isolate overflow-hidden bg-brand-950 text-ink">
      <div aria-hidden className="dark-wash absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        {/* Logo + tagline row */}
        <div className="mb-12 flex flex-col gap-6 border-b border-line pb-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Image src="/images/logo.svg" alt="Pipze" width={183} height={44} className="h-10 w-auto self-start" />
            <p className="max-w-md text-sm leading-relaxed text-muted sm:border-l sm:border-line sm:pl-8">
              Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading.
            </p>
          </div>
          <StoreBadges />
        </div>

        <section aria-labelledby="footer-support" className="relative isolate overflow-hidden rounded-[2rem] p-6 text-white sm:p-10">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="brand-panel h-full" />
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:items-center lg:gap-12">
            <div>
              <p className={`${eyebrow} text-gold-300`}>Support</p>
              <h2 id="footer-support" className="mt-3 font-display text-3xl leading-tight font-bold sm:text-4xl">
                Get in touch with <span className="text-gold-400">Pipze</span>.
              </h2>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-3 text-sm font-semibold text-brand-950 transition hover:-translate-y-0.5 hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Chat With Us
                <StrokeIcon d={ARROW_UP_RIGHT} className="size-4" />
              </a>
            </div>

            <ul className="grid gap-2 sm:grid-cols-2">
              {contacts.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex h-full items-start gap-4 rounded-2xl p-4 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-gold-300 ring-1 ring-white/15 transition group-hover:bg-gold-400 group-hover:text-brand-950">
                      <StrokeIcon d={c.icon} className="size-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 font-display font-semibold">
                        {c.title}
                        <StrokeIcon d={ARROW_UP_RIGHT} className="size-3.5 text-white/50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-300" />
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug text-white/70">{c.text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-14">
          <div>
            <p className={`${eyebrow} text-gold-400`}>More follow via</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-ink transition hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-gold-400"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="currentColor">
                      <path d={socialIcons[s.label]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>

            <p className={`${eyebrow} mt-8 text-gold-400`}>Reach Us</p>
            <ul className="mt-3 space-y-4">
              {addresses.map((a) => (
                <li key={a.title} className="flex gap-3 text-sm">
                  <StrokeIcon d={PIN} className="mt-0.5 size-4.5 shrink-0 text-gold-500" />
                  <p className="leading-relaxed text-muted">
                    <span className="block font-semibold text-ink">{a.title}</span>
                    {a.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <div className="hidden md:block">
              <FooterExplorer />
            </div>

            <div className="divide-y divide-line border-y border-line md:hidden">
              {footerColumns.map((col) => (
                <details key={col.title} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-sm font-bold text-ink [&::-webkit-details-marker]:hidden">
                    {col.title}
                    <StrokeIcon d="m6 9 6 6 6-6" className="size-4 text-gold-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 pb-5">
                    {col.href && (
                      <li className="col-span-2">
                        <a href={col.href} className="text-sm font-semibold text-gold-400">
                          {col.title} &rarr;
                        </a>
                      </li>
                    )}
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} className="text-sm text-muted hover:text-gold-400">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </nav>
        </div>

        <section aria-labelledby="footer-risk" className="mt-14 border-t border-line pt-8">
          <p id="footer-risk" className={`${eyebrow} flex items-center gap-2 text-gold-400`}>
            <StrokeIcon d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z M12 8v4 M12 15.5h.01" className="size-4 text-gold-500" />
            Risk warning &amp; legal
          </p>
          <div className="mt-4 gap-10 space-y-4 text-xs leading-relaxed text-muted lg:columns-2 [&>p]:break-inside-avoid">
            <p>
              Pipze Market limited, Company registration Number : 2025-00182 with registered address Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia.
            </p>
            <p>
              Trading Leveraged Products such as Forex and Derivatives carries a high level of risk, which may not be suitable to all investors. The high level of leverage might lead to substantial losses on your initial investments. Before investing in foreign exchange, carefully consider your investment objectives, experience, &amp; risk tolerance. You should be aware of the risks associated with forex trading. For any doubts, Pipze Market limited recommends that you to seek advice from an independent financial advisor. Pipze is committed to deliver high standard of services &amp; professionalism with utmost trust &amp; confidence, which are the core pillars of Pipze Market limited&apos;s corporate culture. For more information or business inquiries, please contact us at support@pipze.com
            </p>
            <p>
              Regional restrictions: Pipze Market Limited does not provide services to residents of Afghanistan, Cote d&apos;Ivoire, Cuba, Iran, Libya, Myanmar, North Korea, Sudan, Puerto Rico, USA, Syria, and Yemen. Please check Restricted Countries.
            </p>
            <p>
              Pipze, a top and best Forex trading platform, invites both experienced and beginner traders from Thailand, the Philippines, China, India, Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, the United Arab Emirates, as well as Latin American, North and Central American countries—including Belize, Costa Rica, El Salvador, Guatemala, Honduras, Mexico, Nicaragua, and Panama—to open a Forex and CFD trading account today in 2026-2027. Start currency exchange trading in just 5 minutes, and explore opportunities in South American countries such as Argentina, Bolivia, Brazil, Chile, Colombia, Ecuador, Guyana, Paraguay, Peru, Suriname, Uruguay, and Venezuela, as well as the Caribbean nations of Cuba, the Dominican Republic, and Haiti.
            </p>
          </div>
        </section>

        <div className="mt-10 flex flex-col gap-5 border-t border-line py-7 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-xs text-muted transition-colors hover:text-gold-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="shrink-0 text-xs text-muted lg:text-right">
            <p>
              Charts are powered by{" "}
              <a href="https://www.tradingview.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-400 underline-offset-2 hover:underline">
                TradingView
              </a>
            </p>
            <p className="mt-1">
              Copyright &copy; <CopyrightYear />, Pipze Market Limited. All Rights Reserved
            </p>
          </div>
        </div>
      </div>

      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pipze on WhatsApp"
        className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition hover:scale-110"
      >
        <span aria-hidden className="absolute inset-0 animate-ping-slow rounded-full bg-[#25d366]/50" />
        <Image src="/images/whatsapp.svg" alt="" width={30} height={30} className="relative size-7.5 brightness-0 invert" />
      </a>
    </footer>
  );
}
