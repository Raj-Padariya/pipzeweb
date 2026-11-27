import type { ReactNode } from "react";
import Image from "next/image";
import { footerColumns, legalLinks, links, socials } from "@/content/site";
import { StoreBadges } from "@/components/platform/StoreBadges";

// Official brand marks in their brand colours (paths from Simple Icons, CC0), shown on white circles.
const socialLogos: Record<(typeof socials)[number]["label"], ReactNode> = {
  Facebook: (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="#0866FF">
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  ),
  Instagram: (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5.5">
      <defs>
        <radialGradient id="footer-instagram" cx="0.3" cy="1.05" r="1.25">
          <stop offset="0" stopColor="#FFD600" />
          <stop offset="0.25" stopColor="#FF7A00" />
          <stop offset="0.5" stopColor="#FF0069" />
          <stop offset="0.75" stopColor="#D300C5" />
          <stop offset="1" stopColor="#7638FA" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="url(#footer-instagram)" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="url(#footer-instagram)" strokeWidth="2.2" />
      <circle cx="17.4" cy="6.6" r="1.35" fill="url(#footer-instagram)" />
    </svg>
  ),
  YouTube: (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="#FF0000">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  LinkedIn: (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="#0A66C2">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Pinterest: (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="#E60023">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
    </svg>
  ),
  X: (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4.5" fill="#000000">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  ),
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
    <footer className="theme-dark relative isolate overflow-hidden bg-brand-900 text-ink">
      {/* The shared .dark-wash only glows at the corners; on a footer this tall the middle went near-black, so it gets a lighter base and a mid glow. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_36rem_at_0%_0%,rgb(133_71_194/0.4),transparent_65%),radial-gradient(70rem_40rem_at_50%_50%,rgb(110_51_176/0.22),transparent_70%),radial-gradient(52rem_32rem_at_100%_100%,rgb(133_71_194/0.32),transparent_65%),linear-gradient(180deg,#2b1450,#241142)]"
      />
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        {/* Brand on the left; socials and app badges stacked on the right */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <Image src="/images/logo.svg" alt="Pipze" width={183} height={44} className="h-10 w-auto" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Move forward confidently and trade like a pro. Pipze brings you a modern trading platform that simplifies forex trading.
            </p>
          </div>
          <div className="flex flex-col gap-6 lg:items-end">
            <div className="flex flex-col gap-3 lg:items-end">
              <p className={`${eyebrow} text-gold-400`}>Follow us</p>
              <ul className="flex flex-wrap gap-2.5" aria-label="Follow Pipze">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid size-11 place-items-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgb(0_0_0/0.6)] transition hover:-translate-y-1 hover:shadow-[0_14px_26px_-10px_rgb(253_206_42/0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                    >
                      {socialLogos[s.label]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <p className={`${eyebrow} text-gold-400`}>Get the app</p>
              <StoreBadges />
            </div>
          </div>
        </div>

        {/* Support panel in the footer's own dark palette: heading + chat on the left, contact channels in a 2x2 grid on the right */}
        <section
          aria-labelledby="footer-support"
          className="relative isolate mt-12 overflow-clip rounded-[1.75rem] border border-white/10 bg-[linear-gradient(135deg,rgb(255_255_255/0.07),rgb(255_255_255/0.02))] p-6 sm:p-8 lg:p-10"
        >
          <div aria-hidden className="absolute -top-24 -left-16 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(133_71_194/0.45),transparent)]" />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:items-center lg:gap-12">
            <div>
              <p className={`${eyebrow} text-gold-400`}>Support</p>
              <h2 id="footer-support" className="mt-3 font-display text-3xl leading-tight font-bold text-ink">
                Get in touch with <span className="text-gold-400">Pipze</span>.
              </h2>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-brand-950 shadow-[0_10px_24px_-12px_rgb(253_206_42/0.9)] transition hover:-translate-y-0.5 hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              >
                Chat With Us
                <StrokeIcon d={ARROW_UP_RIGHT} className="size-4" />
              </a>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {contacts.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition hover:border-white/20 hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-400/12 text-gold-400 transition group-hover:bg-gold-400 group-hover:text-brand-950">
                      <StrokeIcon d={c.icon} className="size-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 font-display font-semibold text-ink">
                        {c.title}
                        <StrokeIcon d={ARROW_UP_RIGHT} className="size-4 shrink-0 text-white/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-400" />
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-muted">{c.text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sitemap: every menu visible at once from md up, accordions on phones */}
        <nav aria-label="Footer" className="mt-16">
          <div className="hidden gap-x-8 gap-y-12 md:grid md:grid-cols-3 lg:grid-cols-5">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <span aria-hidden className="h-3.5 w-1 rounded-full bg-gold-400" />
                  {col.href ? (
                    <a href={col.href} className="transition-colors hover:text-gold-400">
                      {col.title}
                    </a>
                  ) : (
                    col.title
                  )}
                </h3>
                <ul className="mt-4 space-y-2.5 border-l border-white/10 pl-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="block text-sm leading-snug text-muted transition hover:translate-x-0.5 hover:text-white">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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

        {/* Addresses */}
        <div className="mt-14 grid gap-3 md:grid-cols-2">
          {addresses.map((a) => (
            <div key={a.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-400">
                <StrokeIcon d={PIN} className="size-4.5" />
              </span>
              <p className="text-sm leading-relaxed text-muted">
                <span className="block font-display font-semibold text-ink">{a.title}</span>
                {a.text}
              </p>
            </div>
          ))}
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
